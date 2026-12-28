import {
  intakeConfigured,
  intakeRpc,
  receiptToken,
  tokenHash,
} from "@/lib/lead-intake";
import { after, NextResponse, type NextRequest } from "next/server";

import { outboxEnvFromProcess, runOutbox } from "@/lib/lead-outbox";

import {
  buildRegisterPayload,
  postToRegister,
  registerConfig,
  registerConfigDetail,
} from "@/lib/leadRegister";
import {
  aiAlertoKind,
  cleanAttribution,
  toErpPayload,
  validateLead,
  type Attribution,
  type ValidLead,
} from "@/lib/leads";

/**
 * Server-side relay for the "Find a dealer" form.
 *
 * ── Why this route exists ──
 * The form used to POST straight from the browser to the ERP webhook, carrying
 * `NEXT_PUBLIC_WEBHOOK_SECRET`. Next inlines `NEXT_PUBLIC_*` at build time, so
 * the secret shipped in the public bundle and was readable by anyone viewing
 * source — verified in the deployed chunk on 2026-08-10, after 44 days live.
 * Relaying server-to-server keeps the secret in the server environment, and
 * incidentally removes CORS from the equation entirely (the `www.` CORS
 * blindness that bit this stack once cannot recur on a server-to-server call).
 *
 * ── The one rule everything here answers to ──
 * **A validated lead that reaches this function must never die here.** A lead
 * is worth thousands of rupees. So `notifyOwner()` fires on *every* path where
 * a validated lead did not land in the CRM — not just on exhausted retries.
 * That distinction is the whole point: if the secret rotation is botched, the
 * ERP returns 401 for every lead, and a design that only alerts on 5xx would
 * destroy 100% of leads while reporting nothing at all.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
// Headroom, not the guarantee. The guarantee is DEADLINE_MS below: it ensures
// we always return a JSON body the client can parse, rather than letting the
// platform kill us and serve its own HTML 504.
export const maxDuration = 20;

/** Hard internal budget. Worst case below lands ~6.4s, comfortably inside. */
const DEADLINE_MS = 8_500;
const ERP_ATTEMPT_MS = 3_000;
const ERP_RETRY_GAP_MS = 300;
const NOTIFY_MS = 3_000;
/**
 * Reserved out of the deadline so the shared register (Google Sheet + the two
 * alert emails) always gets a turn, even when the ERP used both its attempts.
 */
const REGISTER_MS = 3_000;
/**
 * Bodies are ~300 bytes; with attribution (page, campaign tags, a whole gclid)
 * they can approach 2 KB. 8 KB is still roomy for a human and fatal to a
 * pasted payload.
 */
const MAX_BODY_BYTES = 8_192;

const ALLOWED_ORIGINS = ["https://pgak.co.in", "https://www.pgak.co.in"];
const PREVIEW_ORIGIN = /^https:\/\/[a-z0-9-]+\.vercel\.app$/;
const LOCAL_ORIGIN = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;

// ─── Rate limiting ────────────────────────────────────────────────────────────
// ⚠️ Best-effort ONLY, and deliberately lenient. This lives in one warm
// instance's memory: it is uncoordinated across instances and resets on every
// cold start. It stops casual repeat submission and nothing more — it is not a
// security control, and the real bound on abuse is the owner-side volume alert.
//
// 30 per 10 minutes rather than something tight, because Jio and Airtel put
// thousands of genuine Ludhiana customers behind one CGNAT address; a low cap
// would silently block real buyers, which is the failure this file exists to
// prevent.
const RATE_LIMIT = 30;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

function clientKey(request: NextRequest): string {
  // `x-forwarded-for`'s first hop is client-settable, so prefer the values the
  // platform sets itself.
  const raw =
    request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";

  // Collapse IPv6 to its /64, so one routed VPS allocation is one bucket
  // instead of 18 quintillion.
  if (raw.includes(":")) return raw.split(":").slice(0, 4).join(":");
  return raw;
}

function rateLimited(key: string): boolean {
  const now = Date.now();
  if (hits.size > 5_000) hits.clear(); // crude unbounded-growth guard
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > RATE_LIMIT;
}

// ─── Config ───────────────────────────────────────────────────────────────────
/**
 * Reads and *validates* config, rather than merely checking presence.
 *
 * A secret pasted into Vercel with a trailing newline makes an invalid HTTP
 * header value, so `fetch` throws `TypeError` before the request ever leaves.
 * That is indistinguishable from an ERP outage from the outside, and would have
 * the owner restarting a perfectly healthy Supabase. Catch it here and name it.
 *
 * The `NEXT_PUBLIC_*` fallbacks exist ONLY for the rollout window, so the deploy
 * and the Vercel env change do not have to be simultaneous. Remove them once
 * the server-only vars are set (see DEPLOY.md §6).
 */
function readConfig() {
  const endpoint = (
    process.env.ERP_LEADS_ENDPOINT ??
    process.env.NEXT_PUBLIC_ERP_ENDPOINT ??
    ""
  ).trim();
  const secret = (
    process.env.ERP_WEBHOOK_SECRET ??
    process.env.NEXT_PUBLIC_WEBHOOK_SECRET ??
    ""
  ).trim();

  if (!endpoint || !secret)
    return { ok: false as const, reason: "LEAD_CONFIG_MISSING" };
  // Printable ASCII only — anything else cannot be a legal header value.
  if (!/^[\x21-\x7e]+$/.test(secret)) {
    return { ok: false as const, reason: "LEAD_CONFIG_MALFORMED" };
  }
  return { ok: true as const, endpoint, secret };
}

// ─── Owner notification ───────────────────────────────────────────────────────
/**
 * Last-resort sink: pushes an undelivered lead to the owner directly.
 *
 * Configured with `LEAD_ALERT_TELEGRAM_TOKEN` + `LEAD_ALERT_TELEGRAM_CHAT_ID`.
 * When it is NOT configured this logs loudly and returns false — it never
 * throws, because a broken alarm must not also break the request.
 *
 * ⚠️ Until those vars are set, the only record of a lead that failed to reach
 * the ERP is a Vercel function log, which is retained about an hour on Hobby.
 * The customer still gets the WhatsApp fallback, so the lead is not silently
 * dropped from *their* side — but the owner learns nothing if they walk away.
 * Setting these two vars is what upgrades that from "probably fine" to "cannot
 * be lost". Note it sends the customer's name and phone to Telegram, which is a
 * real third-party data-processor decision, which is why it is opt-in.
 */
async function notifyOwner(
  lead: ValidLead,
  ref: string,
  why: string,
  budgetMs: number,
): Promise<boolean> {
  const token = (process.env.LEAD_ALERT_TELEGRAM_TOKEN ?? "").trim();
  const chatId = (process.env.LEAD_ALERT_TELEGRAM_CHAT_ID ?? "").trim();

  if (!token || !chatId) {
    console.error("LEAD_NOTIFY_UNCONFIGURED", JSON.stringify({ ref, why }));
    return false;
  }
  if (budgetMs <= 0) {
    console.error("LEAD_NOTIFY_NO_BUDGET", JSON.stringify({ ref, why }));
    return false;
  }

  const text =
    `🔴 PGAK website lead did NOT reach the CRM\n\n` +
    `Name: ${lead.name}\nPhone: ${lead.phone}\nCity: ${lead.location}\n` +
    `Protecting: ${lead.protecting}\n` +
    (lead.project ? `Project: ${lead.project}\n` : "") +
    `\nReason: ${why}\nRef: ${ref}\n\n` +
    `Call them back manually — this lead exists nowhere else.`;

  try {
    const res = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text }),
        signal: AbortSignal.timeout(budgetMs),
      },
    );
    if (!res.ok) {
      console.error("LEAD_NOTIFY_FAILED", res.status, JSON.stringify({ ref }));
      return false;
    }
    return true;
  } catch (err) {
    console.error(
      "LEAD_NOTIFY_THREW",
      String(err),
      JSON.stringify({ ref, why }),
    );
    return false;
  }
}

// ─── New-lead alert (speed to lead) ───────────────────────────────────────────
/**
 * Pushes every DELIVERED lead to the owner's phone the moment it lands.
 *
 * The failure sink above exists so a lead cannot be lost; this one exists so a
 * lead cannot go cold. On 2026-09-02 the CRM held 30 leads that had never left
 * "New", some 55 days old. A lead phoned within the hour converts several
 * times more often than one found in a list days later — and the thank-you
 * screen now promises that hour, so someone has to hear about the lead.
 *
 * Uses the same Telegram bot as the failure alert. On by default whenever that
 * bot is configured; `LEAD_ALERT_NEW_LEADS=0` switches just this alert off.
 * Never throws and never fails the request: a broken alarm must not break the
 * lead it is announcing.
 */
function newLeadAlertsEnabled(): boolean {
  const flag = (process.env.LEAD_ALERT_NEW_LEADS ?? "").trim().toLowerCase();
  if (["0", "false", "off", "no"].includes(flag)) return false;
  return Boolean(
    (process.env.LEAD_ALERT_TELEGRAM_TOKEN ?? "").trim() &&
    (process.env.LEAD_ALERT_TELEGRAM_CHAT_ID ?? "").trim(),
  );
}

async function notifyNewLead(
  lead: ValidLead,
  ref: string,
  attribution: Attribution,
  budgetMs: number,
): Promise<boolean> {
  if (!newLeadAlertsEnabled() || budgetMs <= 0) return false;
  const token = (process.env.LEAD_ALERT_TELEGRAM_TOKEN ?? "").trim();
  const chatId = (process.env.LEAD_ALERT_TELEGRAM_CHAT_ID ?? "").trim();

  const campaign = attribution.utm_source
    ? [attribution.utm_source, attribution.utm_medium, attribution.utm_campaign]
        .filter(Boolean)
        .join(" / ")
    : "";
  const where = [
    attribution.page ? `Page: ${attribution.page}` : "",
    attribution.cta ? `Button: ${attribution.cta}` : "",
    campaign ? `Campaign: ${campaign}` : "",
    attribution.referrer ? `Referrer: ${attribution.referrer}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  // A checklist request is a researcher, not a buyer: send the checklist on
  // WhatsApp and call only if the camera band says it is worth a call.
  const checklist = (attribution.cta ?? "").includes("checklist");
  // Ai Alerto leads are the owner's (28 Dec 2026): the ERP will not forward
  // them to a dealer, so the alert says so and carries the company and brief.
  const kind = aiAlertoKind(lead);
  const header = kind === "enterprise"
    ? `🔵 Ai Alerto enterprise enquiry — owner handles, do not forward to a dealer\n\n`
    : kind === "partner"
      ? `🟣 Ai Alerto partner application — owner handles, do not forward to a dealer\n\n`
      : checklist
        ? `📋 Checklist request — WhatsApp them the checklist; call if 5+ cameras\n\n`
        : `🟢 New website lead — call within the hour\n\n`;
  const text =
    header +
    `Name: ${lead.name || "(not given)"}\n` +
    `Phone: ${lead.phone}\n` +
    (kind && lead.company ? `Company: ${lead.company}\n` : "") +
    (kind && lead.context ? `Brief: ${lead.context.slice(0, 600)}\n` : "") +
    (lead.project ? `Project: ${lead.project}\n` : "") +
    `Cameras: ${lead.cameras || "(not given)"}\n` +
    (lead.timeline ? `Timeline: ${lead.timeline}\n` : "") +
    `Protecting: ${lead.protecting}\n` +
    `City: ${lead.location || "(not given)"}\n` +
    (where ? `\n${where}\n` : "") +
    `\nRef: ${ref}`;

  try {
    const res = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text }),
        signal: AbortSignal.timeout(budgetMs),
      },
    );
    if (!res.ok) {
      console.error("LEAD_NEW_ALERT_FAILED", res.status, ref);
      return false;
    }
    return true;
  } catch (err) {
    console.error("LEAD_NEW_ALERT_THREW", String(err), ref);
    return false;
  }
}

/**
 * Shared sales register: one row in the "PGAK — Master Leads" sheet plus one
 * alert email to each internal recipient, through the signed Apps Script web
 * app (see lib/leadRegister.ts).
 *
 * Never throws. Every destination's outcome is logged separately, so a failed
 * email can never be mistaken for a missing row — or for a missing lead.
 */
async function recordInRegister(
  lead: ValidLead,
  ref: string,
  attribution: Attribution,
  formId: string,
  erpStatus: string,
  budgetMs: number,
) {
  // Two very different reasons to skip, and conflating them is exactly what
  // let a missing Vercel variable go unnoticed. The register shipped on
  // 2026-09-23; LEAD_REGISTER_URL / LEAD_REGISTER_SECRET were never set in
  // Production, so every enquiry took this branch in silence — no sheet row,
  // no alert email — while the ERP relay and the Telegram alert kept working
  // and nothing in the runtime log said why. `GET /api/leads` reported
  // "register": false the whole time, but only if someone thought to look.
  //
  // Misconfiguration is persistent and needs a person to act on it; an
  // exhausted budget is a single slow request. Both now log at error level so
  // either is greppable in the Vercel runtime log as LEAD_REGISTER_SKIPPED,
  // and `error` says which one happened instead of always blaming the config.
  const configured = registerConfig().ok;
  if (!configured || budgetMs < 500) {
    const why = configured
      ? `register skipped: no budget left (${budgetMs}ms)`
      : "register not configured: set LEAD_REGISTER_URL and LEAD_REGISTER_SECRET in Vercel, then redeploy";
    console.error("LEAD_REGISTER_SKIPPED", JSON.stringify({ ref, why, budgetMs }));
    return { ok: false, row: "", emails: { director: "skipped", aditya: "skipped" }, error: why };
  }
  const payload = buildRegisterPayload(lead, ref, attribution, {
    formId,
    erpRef: erpStatus === "delivered" ? ref : "",
    erpStatus,
  });
  const result = await postToRegister(payload, budgetMs);
  console[result.ok ? "log" : "error"](
    result.ok ? "LEAD_REGISTER_OK" : "LEAD_REGISTER_FAILED",
    JSON.stringify({
      ref,
      row: result.row,
      emailDirector: result.emails.director,
      emailAditya: result.emails.aditya,
      error: result.error,
    }),
  );
  return result;
}

/** Form identifier, for the register's "submission form" column. */
function resolveFormId(candidate: unknown): string {
  if (typeof candidate !== "string") return "";
  const trimmed = candidate.trim().slice(0, 60);
  return /^[a-z0-9_-]*$/i.test(trimmed) ? trimmed : "";
}

// ─── Handler ──────────────────────────────────────────────────────────────────
type Outcome = {
  status: number;
  body: Record<string, unknown>;
};

function json({ status, body }: Outcome) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

/**
 * The idempotency ref.
 *
 * Prefers the client's, because that is the whole point: the form mints one per
 * form instance and reuses it when the customer taps "Try again", so the ERP
 * can collapse the repeat instead of assigning a second dealer to phone the
 * same person. Minting a fresh one here would silently defeat that.
 *
 * Client input, so it is shape-checked and capped. An attacker controlling
 * their own ref can only collapse their own submissions, which helps us.
 */
function resolveRef(candidate: unknown): string {
  if (typeof candidate === "string") {
    const trimmed = candidate.trim();
    if (/^[A-Za-z0-9-]{8,64}$/.test(trimmed)) return trimmed;
  }
  return crypto.randomUUID();
}

export async function POST(request: NextRequest) {
  const deadline = Date.now() + DEADLINE_MS;
  const left = () => deadline - Date.now();
  // Provisional until the body is parsed; replaced by the client's ref below so
  // retries stay idempotent.
  let ref = crypto.randomUUID();

  // 1. Cheapest checks first — each one is quota protection, not style.
  if (
    !(request.headers.get("content-type") ?? "").startsWith("application/json")
  ) {
    return json({
      status: 415,
      body: { ok: false, delivered: false, ref, fallback: true },
    });
  }

  const raw = await request.text();
  // Measured on the ACTUAL bytes. `content-length` is absent under chunked
  // encoding and coerces to 0, which would wave through an unbounded body.
  if (Buffer.byteLength(raw, "utf8") > MAX_BODY_BYTES) {
    return json({
      status: 413,
      body: { ok: false, delivered: false, ref, fallback: true },
    });
  }

  const origin = request.headers.get("origin");
  if (origin) {
    const allowed =
      ALLOWED_ORIGINS.includes(origin) ||
      PREVIEW_ORIGIN.test(origin) ||
      // Local origins are accepted OUTSIDE production only. Kept on one line so
      // a developer fixing local dev cannot widen the production list by accident.
      (process.env.VERCEL_ENV !== "production" && LOCAL_ORIGIN.test(origin));
    if (!allowed) {
      return json({
        status: 403,
        body: { ok: false, delivered: false, ref, fallback: true },
      });
    }
  }
  // A MISSING Origin is accepted: old in-app WebViews omit it, and rejecting
  // would lose real leads to defend against nothing (an attacker simply sets it).

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return json({
      status: 400,
      body: { ok: false, delivered: false, ref, fallback: true },
    });
  }

  ref = resolveRef((parsed as { ref?: unknown } | null)?.ref);

  const result = validateLead((parsed ?? {}) as Record<string, unknown>);

  // 2. Honeypot. Returns 200 so a spam operator gets no signal about which
  //    submissions were dropped — but still carries `fallback: true`, never a
  //    success body, so a real human whose password manager tripped the trap is
  //    shown the WhatsApp route instead of a fake "we'll call you".
  if (!result.ok && result.honeypot) {
    if (result.lead) {
      await notifyOwner(
        result.lead,
        ref,
        "honeypot tripped (may be a real customer)",
        Math.min(NOTIFY_MS, left()),
      );
    }
    return json({
      status: 200,
      body: { ok: false, delivered: false, ref, fallback: true },
    });
  }

  if (!result.ok) {
    // Nothing to preserve: without a usable phone number there is no lead to
    // rescue. Tell the user precisely which field to fix.
    return json({
      status: 400,
      body: {
        ok: false,
        delivered: false,
        ref,
        fieldErrors: result.fieldErrors,
      },
    });
  }

  const lead = result.lead;
  const attribution = cleanAttribution(
    (parsed as { attribution?: unknown } | null)?.attribution,
  );
  const formId = resolveFormId((parsed as { form?: unknown } | null)?.form);

  if (rateLimited(clientKey(request))) {
    await notifyOwner(lead, ref, "rate limited", Math.min(NOTIFY_MS, left()));
    return json({
      status: 429,
      body: { ok: false, delivered: false, ref, fallback: true },
    });
  }

  if (intakeConfigured()) {
    try {
      const token = receiptToken(ref, lead.phone);
      const payload = toErpPayload(
        lead,
        "www.pgak.co.in",
        new Date().toISOString(),
        ref,
        attribution,
      );
      const accepted = await intakeRpc("accept_website_lead", {
        p_ref: ref,
        p_token_hash: tokenHash(token),
        p_payload: payload,
      });
      if (accepted.received !== true || accepted.ref !== ref)
        throw new Error("NO_RECEIPT");
      // The receipt is durable now; delivery is a separate step. Attempt it
      // once straight after the response, so a stored enquiry does not wait
      // for the scheduled worker (/api/lead-outbox) to reach the ERP and the
      // owner. Whatever fails here stays queued for that worker to retry.
      if (accepted.state !== "delivered") {
        after(async () => {
          try {
            const out = await runOutbox(intakeRpc, outboxEnvFromProcess(), fetch);
            for (const r of out.results)
              console[r.success ? "log" : "error"](
                r.success ? "LEAD_OUTBOX_DELIVERED" : "LEAD_OUTBOX_QUEUED",
                JSON.stringify({ ref: r.ref, kind: r.kind, reason: r.reason }),
              );
          } catch {
            console.error("LEAD_OUTBOX_INLINE_UNAVAILABLE", ref);
          }
        });
      }
      return json({
        status: 202,
        body: {
          ok: true,
          received: true,
          delivered: accepted.state === "delivered",
          state: accepted.state,
          ref,
          receiptToken: token,
        },
      });
    } catch {
      console.error("LEAD_INTAKE_UNAVAILABLE", ref);
      return json({
        status: 503,
        body: {
          ok: false,
          received: false,
          delivered: false,
          ref,
          retryable: true,
          fallback: true,
        },
      });
    }
  }

  const config = readConfig();
  // Sheet-and-email mode: with the register configured and no ERP endpoint set,
  // the Google Sheet + the two alert emails ARE the lead system. Clearing the
  // ERP variables is therefore a supported setup, not a broken one — and when
  // both are configured, both still receive every lead.
  const registerOnly = !config.ok && registerConfig().ok;
  if (!config.ok && !registerOnly) {
    console.error(config.reason, JSON.stringify({ ref }));
    await notifyOwner(lead, ref, config.reason, Math.min(NOTIFY_MS, left()));
    return json({
      status: 503,
      body: { ok: false, delivered: false, ref, fallback: true },
    });
  }

  // 3. Relay. Two attempts on timeout/5xx only; never on 4xx, which cannot be
  //    fixed by repeating and could duplicate a lead the ERP already took.
  const payload = toErpPayload(
    lead,
    "www.pgak.co.in",
    new Date().toISOString(),
    ref,
    attribution,
  );
  let notified: Promise<boolean> | null = null;
  let lastReason = registerOnly ? "ERP not configured (sheet-and-email mode)" : "unknown";
  let authFailed = false;

  for (let attempt = 1; config.ok && attempt <= 2; attempt += 1) {
    const reserve = registerConfig().ok ? REGISTER_MS : 0;
    const budget = Math.min(ERP_ATTEMPT_MS, left() - 200 - reserve);
    if (budget <= 0) {
      lastReason = "deadline reached before ERP could be contacted";
      break;
    }

    try {
      const res = await fetch(config.endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Webhook-Secret": config.secret,
          // The ERP can use this to collapse a retry into the original row.
          "Idempotency-Key": ref,
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(budget),
        cache: "no-store",
      });

      if (res.status === 401 || res.status === 403) {
        // The rotation's smoke alarm. Retrying cannot help, and this is the
        // failure mode that would otherwise destroy every lead in silence.
        authFailed = true;
        lastReason = `ERP rejected our secret (${res.status})`;
        console.error("LEAD_ERP_AUTH_FAILED", res.status, ref);
        break;
      }

      if (res.ok) {
        // A bare 2xx is NOT proof of persistence: a webhook whose broad
        // try/catch swallowed a database error still answers 200. `delivered`
        // must mean a row exists, so require an id before we say so — and
        // before we report a conversion to Meta.
        let id: unknown = null;
        try {
          const body = (await res.json()) as Record<string, unknown>;
          id = body?.id ?? body?.lead_id ?? (body?.duplicate ? ref : null);
        } catch {
          id = null;
        }

        if (id) {
          // Speed to lead: the owner hears about a delivered lead the moment
          // it lands, not when someone next opens the CRM. Bounded by
          // NOTIFY_MS so it cannot stall the customer's success response.
          await notifyNewLead(
            lead,
            ref,
            attribution,
            Math.min(NOTIFY_MS, left()),
          );
          // The register is a mirror of a delivered lead, not a fallback for
          // one. It stays on the success path so the shared sheet is a
          // complete record rather than a list of the failures only.
          const register = await recordInRegister(
            lead,
            ref,
            attribution,
            formId,
            "delivered",
            Math.min(REGISTER_MS, left()),
          );
          return json({
            status: 200,
            body: { ok: true, delivered: true, ref, erp: true, register: register.ok },
          });
        }

        lastReason = "ERP accepted the request but returned no row id";
        console.error("LEAD_ERP_NO_ID", ref);
        break;
      }

      if (res.status >= 400 && res.status < 500) {
        lastReason = `ERP rejected the lead (${res.status})`;
        break;
      }

      lastReason = `ERP error ${res.status}`;
    } catch (err) {
      lastReason = `ERP unreachable (${String(err)})`;
    }

    // Start the owner push the moment the FIRST attempt fails, so it runs
    // concurrently with attempt 2 rather than queueing behind it. Without this
    // the notify would be the thing the deadline kills — i.e. exactly the sink
    // the design depends on.
    if (attempt === 1 && !notified) {
      notified = notifyOwner(
        lead,
        ref,
        lastReason,
        Math.min(NOTIFY_MS, left()),
      );
      await new Promise((r) => setTimeout(r, ERP_RETRY_GAP_MS));
    }
  }

  // In sheet-and-email mode there is no ERP to fail, so the owner alarm stays
  // silent unless the register itself fails (handled below).
  if (!registerOnly) {
    if (!notified) {
      notified = notifyOwner(lead, ref, lastReason, Math.min(NOTIFY_MS, left()));
    }
    await notified;
    console.error("LEAD_ERP_UNREACHABLE", JSON.stringify({ ref, reason: lastReason }));
  }

  // Two nets, not one. The durable intake above takes the lead when it is
  // configured; this is the other one, and it needs only a Sheets URL and a
  // secret rather than a database. Whichever is set catches the enquiry.
  //
  // The ERP is down, not the enquiry. If the register takes the row and both
  // recipients are alerted, the lead is captured and someone will call — so
  // the customer is told it arrived, and the ERP failure is carried in the
  // row, the log and the owner alert rather than in a second form submission.
  console.error(
    "LEAD_ERP_UNREACHABLE",
    JSON.stringify({ ref, reason: lastReason }),
  );
  const register = await recordInRegister(
    lead,
    ref,
    attribution,
    formId,
    registerOnly ? "not in use (sheet-and-email mode)" : `failed: ${lastReason}`.slice(0, 120),
    Math.min(REGISTER_MS, left()),
  );
  if (register.ok) {
    return json({
      status: 200,
      body: { ok: true, delivered: true, ref, erp: false, register: true },
    });
  }

  // The register was the only destination and it did not take the lead: raise
  // the owner alarm that the ERP path would otherwise have raised.
  if (registerOnly && !notified) {
    await notifyOwner(lead, ref, `register failed: ${register.error}`, Math.min(NOTIFY_MS, left()));
  }

  return json({
    status: 502,
    body: {
      ok: false,
      delivered: false,
      ref,
      fallback: true,
      // 4xx and auth failures will not fix themselves; a retry only makes the
      // customer wait before seeing the same thing.
      retryable: !authFailed,
    },
  });
}

/**
 * Health probe. Booleans only — never values, never lengths.
 *
 * This exists so the rollout can prove against PRODUCTION that the config and
 * the alert sink are actually set, rather than inferring it from a preview
 * deploy. Env vars are scoped per environment, and "it worked on preview" is
 * exactly how a durability guarantee stays false for weeks.
 */
export async function GET() {
  const config = readConfig();
  return NextResponse.json(
    {
      ok: true,
      erp: config.ok,
      mode: config.ok ? (registerConfig().ok ? "erp+register" : "erp only") : registerConfig().ok ? "sheet-and-email" : "not configured",
      durableIntake: intakeConfigured(),
      // The scheduled retry worker can authenticate. Without it, a stored lead
      // whose first delivery attempt failed waits until someone runs it.
      outboxWorker: Boolean((process.env.LEAD_OUTBOX_SECRET ?? "").trim()),
      notify: Boolean(
        (process.env.LEAD_ALERT_TELEGRAM_TOKEN ?? "").trim() &&
        (process.env.LEAD_ALERT_TELEGRAM_CHAT_ID ?? "").trim(),
      ),
      newLeadAlerts: newLeadAlertsEnabled(),
      register: registerConfig().ok,
      // Which piece is missing, when `register` is false. Booleans and a next
      // action only — never the URL or the secret; see registerConfigDetail().
      registerDetail: registerConfigDetail(),
      env: process.env.VERCEL_ENV ?? "development",
      // Two fresh Production builds after the register variables were "set"
      // still answered urlSet:false. Names only — never a value — so a reader
      // can tell absent from misnamed, and which project actually built this.
      // Case-insensitive on purpose: the code reads UPPER_CASE names, so a
      // variable saved as lead_register_url would be both present and useless,
      // and a case-sensitive filter would have hidden exactly that.
      // Three fresh Production builds after the owner saved the register
      // variables still answered urlSet:false, and a prefix match would not
      // see REGISTER_URL, NEXT_PUBLIC_LEAD_REGISTER_URL or LEADREGISTER_URL.
      // Any name containing REGISTER, LEAD or SHEET — still names, never values.
      envNames: Object.keys(process.env)
        .filter((k) => /REGISTER|LEAD|SHEET/i.test(k))
        .sort(),
      builtBy: {
        repo: process.env.VERCEL_GIT_REPO_SLUG ?? "",
        productionUrl: process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "",
        deploymentId: process.env.VERCEL_DEPLOYMENT_ID ?? "",
      },
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}

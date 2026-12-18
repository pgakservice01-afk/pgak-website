/**
 * Browser-side lead submission, shared by every lead form on the site.
 *
 * Two forms post leads — the compact one in the hero and the full one at
 * `#dealer` — and they must behave identically on the things that matter:
 *
 *   - Attribution (page, button, campaign) rides along with every lead.
 *   - Conversions fire ONCE per form session, and only on a server-confirmed
 *     CRM row. Meta optimises ad spend on these events, so counting a failed
 *     or duplicated submit would spend real money chasing nobody.
 *   - A failure never loses what the customer typed: callers keep their form
 *     mounted and offer the WhatsApp / phone fallbacks built here.
 */
import { HONEYPOT_FIELD, type FieldErrors } from "./leads";
import { readAttribution } from "./attribution";
import { fbTrack } from "./fbpixel";
import { trackLead, trackConversion, ADS_ENTERPRISE_ENQUIRY } from "./analytics";
import { waHref } from "./whatsapp";
import { BUSINESS } from "./seo";

export type LeadValues = {
  context?: string;
  phone: string;
  cameras: string;
  employees?: string;
  name?: string;
  location?: string;
  protecting?: string;
  /** PROJECT_OPTIONS value when the form knows the journey. */
  project?: string;
  timeline?: string;
  email?: string;
  /** Homepage assessment form only. See LIMITS in lib/leads.ts. */
  company?: string;
  requirement?: string;
  contactTime?: string;
  honeypot?: string;
  /** "global" on the enterprise and partner forms; see LeadInput.market. */
  market?: "global";
};

export type SubmitOutcome =
  | { kind: "done"; receiptToken?: string }
  | { kind: "fieldErrors"; fieldErrors: FieldErrors }
  | { kind: "fallback"; retryable: boolean };

/** Refs whose conversion has already been reported. */
const converted = new Set<string>();
/** Same dedup rule as `converted`, one step earlier in the funnel. */
const attempted = new Set<string>();
/** So a customer retrying three times reports one failure, not three. */
const failureReported = new Set<string>();

/**
 * One ref per form instance, reused on every retry, so the ERP can collapse a
 * repeat onto the original row instead of assigning two dealers to one person.
 * Matches the server's `resolveRef` shape: 8–64 of [A-Za-z0-9-].
 */
export function mintRef(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return String(Math.random()).slice(2).padEnd(12, "0");
}

/**
 * A submission that reached us and did not land.
 *
 * This is the event nobody thinks to add, and the one that matters most: a
 * silent delivery failure and a visitor who changed their mind look identical
 * in every other report. `reason` stays coarse on purpose — "network" or
 * "not_delivered", never the response body, which could carry what the
 * customer typed.
 */
function reportFailure(opts: SubmitOpts, reason: string): void {
  if (failureReported.has(opts.ref)) return;
  failureReported.add(opts.ref);
  trackConversion("lead_delivery_failed", {
    form_name: opts.formName,
    cta: opts.cta,
    reason,
  });
}

export type SubmitOpts = {
  ref: string;
  cta: string;
  formName: string;
  /** Registry ids for the page or calculator the enquiry came from. */
  featureId?: string;
  calculatorId?: string;
  /** "enterprise" or "partner" on the Ai Alerto forms. Non-PII, sent to GA4. */
  leadType?: "enterprise" | "partner";
  /** Solution slug the enquiry is about (e.g. "dispatch"). Non-PII. */
  interest?: string;
};

export async function submitLead(
  values: LeadValues,
  opts: SubmitOpts,
): Promise<SubmitOutcome> {
  // Non-PII context carried on every event below, so GA4 can say which
  // feature or calculator produced an enquiry without seeing who sent it.
  const ctx: Record<string, string> = {};
  if (opts.featureId) ctx.feature_id = opts.featureId;
  if (opts.calculatorId) ctx.calculator_id = opts.calculatorId;
  if (opts.leadType) ctx.lead_type = opts.leadType;
  if (opts.interest) ctx.product_interest = opts.interest;
  // Counted once per form instance, not per retry: `ref` is minted with the
  // form and reused on every attempt, so a customer who retries twice is one
  // person trying to reach us, not three. Without this the funnel jumps
  // straight from "started typing" to "server accepted it", and a delivery
  // problem looks identical to someone changing their mind.
  if (!attempted.has(opts.ref)) {
    attempted.add(opts.ref);
    trackConversion("form_submit_attempt", { form_name: opts.formName, cta: opts.cta, ...ctx });
  }
  try {
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        context: values.context ?? "",
        name: values.name ?? "",
        phone: values.phone,
        location: values.location ?? "",
        protecting: values.protecting ?? "",
        cameras: values.cameras,
        employees: values.employees ?? "",
        project: values.project ?? "",
        timeline: values.timeline ?? "",
        email: values.email ?? "",
        // The homepage form asks for these three and the server, the ERP
        // message and the register sheet all carry them — but this body never
        // did, so every answer typed into "brief requirement", "company" and
        // "preferred contact time" was discarded on the way out of the browser.
        // Found by reading the production bundle, 2026-10-03.
        company: values.company ?? "",
        requirement: values.requirement ?? "",
        contactTime: values.contactTime ?? "",
        [HONEYPOT_FIELD]: values.honeypot ?? "",
        ...(values.market ? { market: values.market } : {}),
        ref: opts.ref,
        form: opts.formName,
        attribution: readAttribution(opts.cta, {
          featureId: opts.featureId,
          calculatorId: opts.calculatorId,
        }),
      }),
      // Lets the request finish even if the customer navigates away the
      // instant after tapping — a real behaviour on slow mobile connections.
      keepalive: true,
    });

    const body = (await res.json().catch(() => ({}))) as {
      delivered?: boolean;
      received?: boolean;
      state?: string;
      receiptToken?: string;
      fieldErrors?: FieldErrors;
      retryable?: boolean;
    };

    if (body.fieldErrors && Object.keys(body.fieldErrors).length > 0) {
      return { kind: "fieldErrors", fieldErrors: body.fieldErrors };
    }

    if (res.ok && (body.received === true || body.delivered === true)) {
      if (!converted.has(opts.ref)) {
        converted.add(opts.ref);
        // The accepted boundary, made explicit. `delivery_state` separates an
        // enquiry the ERP already holds ("delivered") from one the durable
        // intake stored for the worker to deliver ("queued"). Neither is a
        // qualified lead; that is a CRM stage. generate_lead below stays at the
        // same boundary so existing GA4 key-event reports keep their meaning.
        const deliveryState = body.delivered === true ? "delivered" : "queued";
        trackConversion("lead_accepted", {
          form_name: opts.formName,
          cta: opts.cta,
          delivery_state: deliveryState,
          lead_ref: opts.ref,
          ...ctx,
        });
        const isPartner = opts.formName === "partner_request";
        if (!isPartner)
          fbTrack("Lead", { content_name: opts.formName, currency: "INR" });
        trackConversion("form_submit", {
          form_name: opts.formName,
          cta: opts.cta,
          ...ctx,
        });
        if (isPartner)
          trackConversion("partner_request", { form_name: opts.formName, cta: opts.cta });
        else if (opts.formName === "quick_quote_request")
          trackConversion("pricing_request", { form_name: opts.formName });
        else if (opts.formName === "demo_request")
          trackConversion("demo_request", { form_name: opts.formName });
        else if (opts.formName === "consult_request")
          trackConversion("consult_request", { form_name: opts.formName });
        else
          trackConversion("assessment_request", { form_name: opts.formName });
        // Google Ads counts Ai Alerto enterprise enquiries only: not partner
        // applications, not the older CCTV forms. transaction_id is the form's
        // random ref, so Ads drops a repeat of the same enquiry.
        if (opts.leadType === "enterprise")
          trackConversion("conversion", {
            send_to: ADS_ENTERPRISE_ENQUIRY,
            transaction_id: opts.ref,
          });
        if (!isPartner) trackLead(opts.formName, {
          cta: opts.cta,
          cameras: values.cameras,
          protecting: values.protecting ?? "",
          project_type: values.project ?? "",
          // Random per-form id, not personal data: lets reports count one
          // accepted enquiry once even if an event is ever sent twice.
          lead_ref: opts.ref,
          delivery_state: deliveryState,
          ...ctx,
        });
      }
      return body.receiptToken
        ? { kind: "done", receiptToken: body.receiptToken }
        : { kind: "done" };
    }

    reportFailure(opts, "not_delivered");
    return { kind: "fallback", retryable: body.retryable !== false };
  } catch {
    // Network died before any answer. The lead may or may not have landed;
    // either way the customer keeps their data and a way through.
    reportFailure(opts, "network");
    return { kind: "fallback", retryable: true };
  }
}

/**
 * WhatsApp continuation after a successful submit. The call-back is promised
 * within the hour; this keeps the conversation moving in the meantime, and
 * gives the team the details without asking for them again.
 */
export function waContinueHref(_v: LeadValues, ref: string): string {
  return waHref(
    `Hi PGAK, I submitted a website enquiry. Reference: ${ref.slice(0, 8)}. I would like to discuss the next step.`,
  );
}
/** Do not place contact details or camera credentials in a shareable URL. */
export function waFallbackHref(_v: LeadValues): string {
  return waHref(
    "Hi PGAK, I could not confirm my website enquiry. Please help me arrange a technical conversation.",
  );
}

export const TEL_HREF = `tel:${BUSINESS.phoneE164}`;
export const PHONE_DISPLAY = BUSINESS.phone;

/**
 * Lead payload validation and normalisation, shared by the `/api/leads` route
 * handler and its tests. Pure — no I/O, no Next.js imports — so it can be
 * exercised directly (`npm run test:leads`).
 *
 * ── Why this validates rather than trusts ──
 * The ERP's `leads` table is **entirely unvalidated**: every column is a
 * nullable `text` with no length limit (checked against the live schema
 * 2026-08-10). Nothing downstream rejects a 10 MB `name` or an empty `phone`.
 * And moving the webhook secret server-side necessarily makes `/api/leads` a
 * publicly callable endpoint, so this module is the only thing between the open
 * internet and a CRM that auto-assigns real dealers to phone real people.
 *
 * ── The rule every decision here answers to ──
 * **No control may destroy a real lead.** A lead is worth thousands of rupees;
 * spam costs a dealer one wasted call. So every rule below is biased to admit a
 * doubtful human rather than exclude a possible bot, and anything rejected
 * still reaches the owner through the route's fallback path.
 *
 * ── What a lead is (since 2026-09-03) ──
 * A phone number. That is the only required field. Camera count is asked
 * because it is the one number a quote needs; name, city and segment are
 * welcome but optional — the call collects them. Before this, four fields were
 * required and a pre-selected segment filed most leads as "Home / Apartment":
 * 24 of 33 CRM rows carried that default on 2026-09-02, so factory buyers were
 * being recorded as homeowners.
 */

/** Field caps. Generous for real humans, fatal to anyone pasting a payload. */
export const LIMITS = {
  name: 120,
  phone: 24,
  location: 120,
  protecting: 60,
  cameras: 20,
  employees: 20,
  project: 40,
  timeline: 30,
  /** RFC 5321's practical ceiling for a whole address. */
  email: 254,
  /** One attribution value: a path, a hostname, a campaign tag, a click id. */
  attribution: 160,
  /** Registered company name. Indian company names run long. */
  company: 160,
  /**
   * The customer's own description of what they need. The only free text this
   * site collects, added 2026-09-24 for the homepage assessment form — a form
   * that asks "brief requirement" and then discards the answer is worse than
   * one that never asked. Capped well below the sheet cell limit.
   */
  requirement: 600,
  /** "Morning", "After 6pm", "Weekdays only" — a phrase, not an essay. */
  contactTime: 60,
} as const;

/**
 * The only values the segment chips can legitimately produce. Factory first:
 * attendance for factories and warehouses is the business the site now leads
 * with, and order is the quiet signal of who the product is for.
 */
export const PROTECT_OPTIONS = [
  "Factory / Warehouse",
  "Office",
  "Shop / Retail",
  "Home / Apartment",
  "Multiple sites",
] as const;

/**
 * Which journey the enquiry came from, and how soon. Optional: quick forms
 * and the b2b pages don't ask, and a blank is recorded as blank, never
 * guessed. Kept through the b2b merge because lib/leadRegister.ts, the
 * register columns and two test suites all read these — dropping the
 * constants would have meant deleting a working feature, not simplifying one.
 */
export const PROJECT_EXISTING = "Upgrade existing CCTV";
export const PROJECT_NEW = "New CCTV installation";
export const PROJECT_OPTIONS = [PROJECT_EXISTING, PROJECT_NEW] as const;

/** Optional project timeline, asked only on the new-installation journey. */
export const TIMELINE_OPTIONS = [
  "Within 1 month",
  "1–3 months",
  "3–6 months",
  "Just researching",
] as const;

/** Visible label for a timeline option, in the page's language. */
export function timelineLabel(
  o: (typeof TIMELINE_OPTIONS)[number],
  t: (en: string, hi: string) => string
): string {
  switch (o) {
    case "Within 1 month":
      return t("Within 1 month", "1 महीने के अंदर");
    case "1–3 months":
      return t("1–3 months", "1–3 महीने");
    case "3–6 months":
      return t("3–6 months", "3–6 महीने");
    default:
      return t("Just researching", "अभी सिर्फ़ जानकारी ले रहे हैं");
  }
}

/**
 * Recorded when the visitor made no choice. Deliberately NOT one of the real
 * options, so a blank can never be mistaken for an answer — the old default
 * ("Home / Apartment") was exactly that mistake.
 */
export const PROTECT_UNSPECIFIED = "Not specified";

/**
 * Buyer planning a new site with no cameras yet. Without this a turnkey
 * enquiry had to pick a false camera band; the sales email shows it verbatim
 * so the lead can be routed to a new-installation proposal.
 */
export const NEW_SITE_CAMERAS = "None yet — new site";

/** Camera-count bands. Coarse on purpose: nobody counts before they enquire. */
export const CAMERA_OPTIONS = [
  "1–4",
  "5–15",
  "16–50",
  "50+",
  "Not sure",
  // A buyer planning a new site has no cameras to count. Without this option
  // the shortest list still forces them into a band that is not true, and the
  // band is what the quote is built from.
  NEW_SITE_CAMERAS,
] as const;

/** Headcount bands, asked only by the attendance variant of the form. */
export const EMPLOYEE_OPTIONS = ["1–25", "26–100", "101–300", "300+"] as const;

/**
 * Honeypot field name.
 *
 * ⚠️ Deliberately **not** `company`, `organization`, `address` or anything else
 * a password manager recognises. Chrome, 1Password and Dashlane all autofill
 * organisation fields from the user's Identity record, and `autocomplete="off"`
 * does not stop them — so a `company` trap would fire on exactly the kind of
 * equipped business buyer this site is trying to reach. `website` is not part
 * of any standard Identity schema, so autofill leaves it alone.
 */
export const HONEYPOT_FIELD = "website";

/** Attribution keys the client may send. Anything else is dropped unread. */
export const ATTRIBUTION_KEYS = [
  "first_landing",
  "first_source",
  "first_referrer",
  "page",
  "cta",
  "landing",
  "referrer",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  // Google Ads' privacy-preserving click ids (iOS app and web-to-app paths).
  // A Google Ads click can arrive with one of these and no gclid.
  "gbraid",
  "wbraid",
  "fbclid",
  // Which feature page or calculator the enquiry came from (registry ids such
  // as "anpr" or "C09"). Ids, never values the visitor typed.
  "feature_id",
  "calculator_id",
] as const;

export type Attribution = Partial<
  Record<(typeof ATTRIBUTION_KEYS)[number], string>
>;

export type LeadInput = {
  context?: unknown;
  name?: unknown;
  phone?: unknown;
  location?: unknown;
  protecting?: unknown;
  cameras?: unknown;
  employees?: unknown;
  project?: unknown;
  timeline?: unknown;
  /** Optional — see `normaliseEmail`. Empty string and absent are the same. */
  email?: unknown;
  company?: unknown;
  requirement?: unknown;
  contactTime?: unknown;
  /** See HONEYPOT_FIELD. Hidden + tabindex=-1, so a human never reaches it. */
  website?: unknown;
  /**
   * "global" on the enterprise and partner forms (Ai Alerto, Dec 2026), which
   * serve buyers in the USA, UAE, UK and Germany as well as India. Only those
   * forms accept a number with a non-Indian country code; every other form
   * keeps the Indian-only rule. See `normaliseInternationalPhone`.
   */
  market?: unknown;
};

export type ValidLead = {
  context?: string;
  /** Empty string when not given — the call collects it. */
  name: string;
  phone: string;
  /** Empty string when not given. Still the dealer-routing key when present. */
  location: string;
  /** One of PROTECT_OPTIONS, or PROTECT_UNSPECIFIED. */
  protecting: string;
  /** One of CAMERA_OPTIONS, or "" when not given. */
  cameras: string;
  /** One of EMPLOYEE_OPTIONS, or "" when not given (attendance pages only). */
  employees: string;
  /** One of PROJECT_OPTIONS, or "" when the form did not ask. */
  project: string;
  /** One of TIMELINE_OPTIONS, or "" when not given. */
  timeline: string;
  /** Empty string when the customer chose not to give one. */
  email: string;
  /**
   * Free text and company name, both empty unless the form asked. These three
   * are carried rather than validated against a whitelist, because there is no
   * whitelist a company name or a requirement could belong to — they are
   * length-capped and escaped at the boundary instead.
   */
  company: string;
  requirement: string;
  contactTime: string;
};

export type FieldErrors = Partial<
  Record<"name" | "phone" | "location" | "cameras" | "email", string>
>;

export type ValidationResult =
  | { ok: true; lead: ValidLead }
  | { ok: false; honeypot: true; lead: ValidLead | null }
  | { ok: false; honeypot: false; fieldErrors: FieldErrors };

/** Collapses whitespace and trims. Guards against non-string JSON values. */
function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

/**
 * Normalises an Indian phone number to E.164, accepting the many ways people
 * actually type them: `9876543210`, `+91 98765 43210`, `0161-2345678`,
 * `+919876543210`.
 *
 * ⚠️ **Mobiles AND landlines.** Two earlier drafts got this wrong, both in the
 * expensive direction. `/^[6-9]\d{9}$/` was mobile-only, which rejects the
 * switchboard numbers that factories, warehouses, schools and hospitals
 * actually give. `/^[2-9]\d{9}$/` then rejected every area code beginning with
 * 1 — Delhi (11), Chandigarh (172) and **Ludhiana (161), PGAK's own city.**
 *
 * The real rule: an Indian national significant number is 10 digits and `0` is
 * only ever the trunk prefix, so the leading digit is 1-9 once stripped. That
 * is the whole constraint, and this accepts exactly it.
 *
 * Yes, `[1-9]` admits some strings that are not assigned numbers. That is the
 * correct side to err on: an unassigned number costs a dealer one wasted call,
 * while a rejected real one costs the lead outright.
 *
 * The one refinement on top (owner-reported 2026-08-21, junk was reaching the
 * CRM): a handful of keyboard-mash patterns that pass the shape test but are
 * never real numbers — all ten digits identical (9999999999, 8888888888…) and
 * the two straight runs (1234567890 / 0123456789). Each is unassignable or a
 * placeholder in practice, so rejecting them cannot cost a real lead.
 */
/**
 * Indian-script digits typed on a Hindi, Punjabi or other Indic keyboard —
 * "९८७६५ ४३२१०" in Devanagari, "੯੮੭੬੫ ੪੩੨੧੦" in Gurmukhi — are real phone
 * numbers. `\D` strips them as non-digits, so they were rejected outright.
 * Each run of ten decimal digits is mapped to 0-9 before anything else.
 */
const NATIVE_DIGIT_BASES = [
  0x0660, 0x06f0, // Arabic-Indic, Extended Arabic-Indic (Urdu)
  0x0966, 0x09e6, 0x0a66, 0x0ae6, 0x0b66, // Devanagari, Bengali, Gurmukhi, Gujarati, Odia
  0x0be6, 0x0c66, 0x0ce6, 0x0d66, // Tamil, Telugu, Kannada, Malayalam
  0xff10, // fullwidth
];
function toAsciiDigits(raw: string): string {
  return raw.replace(/\p{Nd}/gu, (ch) => {
    const cp = ch.codePointAt(0)!;
    for (const base of NATIVE_DIGIT_BASES)
      if (cp >= base && cp <= base + 9) return String(cp - base);
    return ch;
  });
}

export function normalisePhone(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const digits = toAsciiDigits(raw).replace(/\D/g, "");

  // Strip country code / trunk prefixes, longest and most specific first.
  let local = digits;
  if (local.length === 14 && local.startsWith("0091")) local = local.slice(4);
  else if (local.length === 13 && local.startsWith("091")) local = local.slice(3);
  else if (local.length === 12 && local.startsWith("91"))
    local = local.slice(2);
  else if (local.length === 11 && local.startsWith("0")) local = local.slice(1);

  if (!/^[1-9]\d{9}$/.test(local)) return null;
  if (/^(\d)\1{9}$/.test(local)) return null; // all ten digits identical
  if (local === "1234567890" || local === "0123456789") return null;
  return `+91${local}`;
}

/**
 * A number written with a non-Indian country code ("+1 416…", "0044 7911…").
 *
 * The forms only accept Indian numbers — the ERP, the only live lead
 * destination, receives `+91…` and its contract for anything else is not
 * known — so this does not make such numbers valid. It lets a form tell an
 * NRI the truth ("this form takes Indian numbers; WhatsApp works from any
 * country") instead of a dead-end "enter a 10-digit Indian number".
 */
export function isInternationalNumber(raw: unknown): boolean {
  if (typeof raw !== "string") return false;
  const s = toAsciiDigits(raw).trim().replace(/^\(?\s*/, "");
  if (!/^(\+|00)/.test(s)) return false;
  const digits = s.replace(/\D/g, "").replace(/^00/, "");
  if (digits.startsWith("91")) return false;
  return digits.length >= 8 && digits.length <= 15;
}

/**
 * A non-Indian number in E.164 form ("+14155550123"), or null.
 *
 * Used only when the form says `market: "global"`. The ERP's phone column is
 * unvalidated text (see the note at the top of this file) and nothing
 * downstream parses it, so an international number is stored as typed, in
 * one canonical shape. Indian numbers never come through here: they keep
 * `normalisePhone` and its +91 form.
 */
export function normaliseInternationalPhone(raw: unknown): string | null {
  if (!isInternationalNumber(raw)) return null;
  const digits = toAsciiDigits(String(raw)).replace(/\D/g, "").replace(/^00/, "");
  if (/^(\d)\1+$/.test(digits.slice(-8))) return null; // a row of one digit
  return `+${digits}`;
}

/**
 * Normalises an optional email address, or reports it as unusable.
 *
 * Returns `""` for absent/blank — **that is a success, not a failure.** Email
 * is deliberately OPTIONAL: the dealer converts a lead by phoning it, and every
 * extra required field on a form this small costs more leads than the data is
 * worth. So a customer who gives only a phone number is a complete, valid lead.
 *
 * But a *malformed* address is worse than none — it looks like a working
 * follow-up channel and silently is not. So anything non-blank must parse, and
 * the customer is told when it doesn't.
 */
export function normaliseEmail(raw: unknown): string | null {
  if (raw === undefined || raw === null) return "";
  if (typeof raw !== "string") return null;
  const value = raw.trim().toLowerCase().slice(0, LIMITS.email);
  if (value === "") return "";
  if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/.test(value)) return null;
  return value;
}

export function validateLead(input: LeadInput): ValidationResult {
  const fieldErrors: FieldErrors = {};

  // Optional. A one-letter name is odd but not a reason to lose a lead.
  const name = clean(input.name, LIMITS.name);

  // Free text and company: cleaned and capped, never rejected. A malformed
  // requirement is still a customer telling us what they want.
  const company = clean(input.company, LIMITS.company);
  const requirement = clean(input.requirement, LIMITS.requirement);
  const contactTime = clean(input.contactTime, LIMITS.contactTime);

  const global = input.market === "global";
  const phone =
    normalisePhone(input.phone) ??
    (global ? normaliseInternationalPhone(input.phone) : null);
  if (!phone) {
    fieldErrors.phone = global
      ? "Please enter a valid phone number. Outside India, start with your country code, for example +1."
      : "Please enter a valid 10-digit Indian phone number.";
  }

  // Optional since 2026-09-03: the compact hero form does not ask, and the
  // call collects it. When present it is still the dealer-routing key.
  const location = clean(input.location, LIMITS.location);

  // Optional: blank is fine, malformed is not.
  const email = normaliseEmail(input.email);
  if (email === null) {
    fieldErrors.email = "That email doesn't look right — or leave it blank.";
  }

  // Blank or unrecognised → "Not specified", never a real option. The field
  // is a set of chips, so anything else is a tampered or stale client, and
  // losing a lead over a chip would be absurd — but so would inventing an
  // answer the customer did not give.
  const rawProtecting = clean(input.protecting, LIMITS.protecting);
  const protecting = (PROTECT_OPTIONS as readonly string[]).includes(
    rawProtecting,
  )
    ? rawProtecting
    : PROTECT_UNSPECIFIED;

  // Same rule for the camera band: unknown means "not given", not an error.
  const rawCameras = clean(input.cameras, LIMITS.cameras);
  const cameras = (CAMERA_OPTIONS as readonly string[]).includes(rawCameras)
    ? rawCameras
    : "";
  const rawEmployees = clean(input.employees, LIMITS.employees);
  const employees = (EMPLOYEE_OPTIONS as readonly string[]).includes(
    rawEmployees,
  )
    ? rawEmployees
    : "";

  // Journey and timeline follow the same rule: whitelisted, or blank.
  const rawProject = clean(input.project, LIMITS.project);
  const project = (PROJECT_OPTIONS as readonly string[]).includes(rawProject)
    ? rawProject
    : "";
  const rawTimeline = clean(input.timeline, LIMITS.timeline);
  const timeline = (TIMELINE_OPTIONS as readonly string[]).includes(rawTimeline)
    ? rawTimeline
    : "";

  const lead: ValidLead | null =
    Object.keys(fieldErrors).length === 0 && phone && email !== null
      ? {
          name,
          phone,
          location,
          protecting,
          cameras,
          employees,
          project,
          timeline,
          email,
          // Homepage assessment form. Always present, empty on every other form.
          company,
          requirement,
          contactTime,
          // Readiness journey. Omitted entirely when absent, so the ERP payload
          // shape for older forms is unchanged.
          ...(clean(input.context, 1200)
            ? { context: clean(input.context, 1200) }
            : {}),
        }
      : null;

  if (clean(input[HONEYPOT_FIELD as "website"], 200) !== "") {
    return { ok: false, honeypot: true, lead };
  }

  if (!lead) return { ok: false, honeypot: false, fieldErrors };
  return { ok: true, lead };
}

/**
 * Whitelists and caps the attribution block the client sends. Unknown keys and
 * non-string values are dropped; every kept value is whitespace-collapsed and
 * capped, so nothing here can carry a payload into the CRM message.
 */
export function cleanAttribution(raw: unknown): Attribution {
  const out: Attribution = {};
  if (!raw || typeof raw !== "object") return out;
  const source = raw as Record<string, unknown>;
  for (const key of ATTRIBUTION_KEYS) {
    const value = clean(source[key], LIMITS.attribution);
    if (value) out[key] = value;
  }
  return out;
}

/**
 * The ERP's inbound route maps only name / email / phone / district / message /
 * source / ref, so everything the CRM has no column for — segment, camera band,
 * page, button, campaign — travels in `message`, one `key: value` per segment,
 * eyeball-readable in the CRM. Promote fields to real columns on the ERP side
 * when it is next touched.
 */
/**
 * Ai Alerto leads (Dec 2026) are the owner's to handle, never a dealer's. The
 * enterprise and partner forms start their brief with a fixed phrase (see
 * components/enterprise/EnterpriseLeadForm.tsx), so the server can tell them
 * apart without trusting a client-sent flag. A forged phrase can only send a
 * lead to the owner, never away from them.
 */
export type AiAlertoKind = "enterprise" | "partner";

export function aiAlertoKind(lead: Pick<ValidLead, "context">): AiAlertoKind | null {
  const c = (lead.context ?? "").trimStart();
  if (c.startsWith("Ai Alerto enterprise enquiry")) return "enterprise";
  if (c.startsWith("Ai Alerto partner application")) return "partner";
  return null;
}

export function toErpPayload(
  lead: ValidLead,
  hostname: string,
  nowIso: string,
  ref: string,
  attribution: Attribution = {},
) {
  const campaign = attribution.utm_source
    ? [attribution.utm_source, attribution.utm_medium, attribution.utm_campaign]
        .filter(Boolean)
        .join(" / ")
    : "";

  const kind = aiAlertoKind(lead);
  const parts = [
    // The customer's own sentence leads, ahead of every structured answer.
    // A salesperson opening this reads the top line and nothing else if they
    // are busy, and "what they actually asked for" beats "which chip they tapped".
    lead.requirement ? `Requirement: ${lead.requirement}` : "",
    lead.company ? `Company: ${lead.company}` : "",
    lead.contactTime ? `Best time to call: ${lead.contactTime}` : "",
    lead.project ? `Project: ${lead.project}` : "",
    `Protecting: ${lead.protecting}`,
    lead.context ? `Project brief: ${lead.context}` : "",
    lead.cameras ? `Cameras: ${lead.cameras}` : "",
    lead.employees ? `Employees: ${lead.employees}` : "",
    // Printed alongside the first-touch lines below rather than instead of
    // them: one says what the enquiry is, the other says where it came from.
    lead.timeline ? `Timeline: ${lead.timeline}` : "",
    attribution.first_landing
      ? `First landing: ${attribution.first_landing}`
      : "",
    attribution.first_source ? `First source: ${attribution.first_source}` : "",
    attribution.first_referrer ? `First referrer: ${attribution.first_referrer}` : "",
    attribution.page ? `Page: ${attribution.page}` : "",
    attribution.cta ? `CTA: ${attribution.cta}` : "",
    attribution.feature_id ? `Feature: ${attribution.feature_id}` : "",
    attribution.calculator_id ? `Calculator: ${attribution.calculator_id}` : "",
    attribution.landing ? `Landing: ${attribution.landing}` : "",
    campaign ? `Campaign: ${campaign}` : "",
    attribution.utm_term ? `Term: ${attribution.utm_term}` : "",
    attribution.utm_content ? `Ad: ${attribution.utm_content}` : "",
    attribution.gclid ? `gclid: ${attribution.gclid}` : "",
    attribution.gbraid ? `gbraid: ${attribution.gbraid}` : "",
    attribution.wbraid ? `wbraid: ${attribution.wbraid}` : "",
    attribution.fbclid ? `fbclid: ${attribution.fbclid}` : "",
    attribution.referrer ? `Referrer: ${attribution.referrer}` : "",
    `Submitted: ${nowIso}`,
    `Ref: ${ref}`,
  ].filter(Boolean);

  return {
    name: lead.name,
    phone: lead.phone,
    district: lead.location,
    email: lead.email,
    message: parts.join(" | "),
    // The ERP badges these and will not forward them to a dealer
    // (pgak-erp, 28 Dec 2026). Keep the "Ai Alerto " prefix stable.
    source: kind ? `Ai Alerto ${kind} (${hostname})` : `Website (${hostname})`,
    ref,
  };
}

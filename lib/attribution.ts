/**
 * Visit attribution — which page, button and campaign produced a lead.
 *
 * ── Why this exists ──
 * On 2026-09-02 the CRM held 33 website leads and not one of them said which
 * page, button or ad had produced it; every lead looked identical. With paid
 * search and Meta lead ads starting, an unattributable lead is money spent
 * that can never be judged — so the forms now send this alongside the lead.
 *
 * ── What is stored ──
 * The landing path, the referrer's HOSTNAME (never the full URL), the campaign
 * tags Google Ads and Meta append (`utm_*`, `gclid`, `gbraid`, `wbraid`, `fbclid`) and nothing
 * else. Click IDs can link an ad interaction to a conversion. `gclid` is kept whole because it is
 * the key Google Ads needs to import an offline conversion later.
 *
 * ── Rules ──
 *   - First touch wins for organic and direct visits.
 *   - A later URL carrying campaign tags or a click id OVERWRITES the record,
 *     so a visitor who came back through an ad is credited to the ad.
 *   - `sessionStorage` can be unavailable (private mode, blocked site data) or
 *     throw on access. Every read and write is guarded, and a visit with no
 *     storage still submits a perfectly good lead — attribution is a bonus,
 *     never a precondition.
 */
import type { Attribution } from "./leads";
import { aiReferrerName } from "./aiReferrers";
import { trackConversion } from "./analytics";

const KEY = "pgak-touch";
const FIRST_KEY = "pgak-first-touch";

const TAG_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  // Google Ads sends these instead of gclid on some iOS and app paths.
  "gbraid",
  "wbraid",
  "fbclid",
] as const;

type Touch = Partial<Record<(typeof TAG_KEYS)[number], string>> & {
  landing?: string;
  referrer?: string;
};

/** In-memory copy, used when storage is unavailable or throws. */
let memory: Touch | null = null;
let firstMemory: Touch | null = null;

/** First touch in this browser-tab session, independent of later campaign tags. */
function readFirst(): Touch | null {
  if (firstMemory) return firstMemory;
  try {
    const raw = sessionStorage.getItem(FIRST_KEY);
    if (raw) firstMemory = JSON.parse(raw) as Touch;
  } catch {
    // Storage may be blocked; the in-memory first touch survives client navigation.
  }
  return firstMemory;
}

function rememberFirst(touch: Touch): void {
  if (readFirst()) return;
  firstMemory = touch;
  try {
    sessionStorage.setItem(FIRST_KEY, JSON.stringify(touch));
  } catch {}
}

function cap(value: string | null | undefined, max = 160): string {
  const text = (value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
  return /@|(?:\d[ -]?){10,}|rtsp:|password|token=/i.test(text) ? "" : text;
}

function read(): Touch | null {
  if (memory) return memory;
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Touch) : null;
  } catch {
    return null;
  }
}

function write(touch: Touch): void {
  memory = touch;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(touch));
  } catch {
    // The in-memory copy above is the fallback; nothing else to do.
  }
}

/** The referrer's hostname, or "" when it is this site or unreadable. */
function referrerHost(): string {
  try {
    if (!document.referrer) return "";
    const host = new URL(document.referrer).hostname;
    return host === window.location.hostname ? "" : cap(host, 80);
  } catch {
    return "";
  }
}

/**
 * Record the visit's touch. Call on every page view; it is idempotent for an
 * untagged visit and only rewrites when a campaign tag or click id is present.
 */
export function captureTouch(): void {
  if (typeof window === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const tags: Touch = {};
  for (const key of TAG_KEYS) {
    const value = cap(params.get(key));
    if (value) tags[key] = value;
  }
  const tagged = Object.keys(tags).length > 0;

  const existing = read();
  if (existing && !tagged) {
    rememberFirst(existing);
    return;
  }

  const nextTouch = {
    ...tags,
    landing: cap(window.location.pathname),
    referrer: referrerHost(),
  };
  rememberFirst(existing ?? nextTouch);
  write(nextTouch);

  // A visit sent by an assistant means PGAK was cited in an answer, which is
  // invisible in GA4 otherwise — ChatGPT and Perplexity land in "Referral"
  // beside every other site. Kept alongside the first-touch capture above:
  // the two record different things and neither replaces the other.
  const assistant = aiReferrerName(nextTouch.referrer);
  if (assistant) {
    trackConversion("ai_referral", {
      ai_assistant: assistant,
      ai_referrer_host: nextTouch.referrer,
      landing_page: cap(window.location.pathname),
    });
  }
}

/**
 * What a lead form sends: the current page and button, plus whatever the
 * current campaign touch and the separate first touch in this tab session.
 * Safe to call when nothing was recorded; this is not cross-session identity.
 */
export function readAttribution(
  cta: string,
  context: { featureId?: string; calculatorId?: string } = {},
): Attribution {
  // Registry ids only ("anpr", "C09"): anything else is dropped, so a caller
  // cannot route free text into the CRM message through this field.
  const id = (v?: string) => (v && /^[a-z0-9-]{1,40}$/i.test(v) ? v : "");
  const ids: Attribution = {};
  if (id(context.featureId)) ids.feature_id = id(context.featureId);
  if (id(context.calculatorId)) ids.calculator_id = id(context.calculatorId);
  if (typeof window === "undefined") return { cta: cap(cta, 60), ...ids };

  const touch = read() ?? {};
  const out: Attribution = {
    page: cap(window.location.pathname),
    cta: cap(cta, 60),
    ...ids,
  };
  if (touch.landing && touch.landing !== out.page) out.landing = touch.landing;
  if (touch.referrer) out.referrer = touch.referrer;
  for (const key of TAG_KEYS) {
    if (touch[key]) out[key] = touch[key];
  }
  const first = readFirst();
  if (first?.landing && typeof first.landing === "string") out.first_landing = cap(first.landing);
  if (first?.utm_source && typeof first.utm_source === "string") out.first_source = cap(first.utm_source);
  if (first?.referrer && typeof first.referrer === "string") out.first_referrer = cap(first.referrer, 80);
  return out;
}

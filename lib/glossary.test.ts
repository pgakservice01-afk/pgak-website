import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

import { GLOSSARY, GLOSSARY_PAGES, termHref } from "./glossary.ts";
import { EXPLORER_FEATURES } from "./feature-explorer.ts";
import { CAPABILITIES } from "./capabilities.ts";

/** Run with:  npm run test:glossary */

/** Does a site path resolve to a page that exists in this repo? */
function routeExists(p: string): boolean {
  const g = p.match(/^\/features\/guides\/([^/]+)$/);
  if (g) return EXPLORER_FEATURES.some((f) => f.slug === g[1]);
  const c = p.match(/^\/features\/([^/]+)$/);
  if (c && c[1] !== "guides") return CAPABILITIES.some((x) => x.slug === c[1]);
  const i = p.match(/^\/insights\/([^/]+)$/);
  if (i) return fs.existsSync(`content/insights/${i[1]}.md`);
  const e = p.match(/^\/ai-video-analytics\/([^/]+)$/);
  if (e) return ["dispatch", "safety", "security", "productivity", "quality"].includes(e[1]);
  const gl = p.match(/^\/glossary\/([^/]+)$/);
  if (gl) return GLOSSARY_PAGES.some((t) => t.slug === gl[1]);
  return fs.existsSync(`app${p}/page.tsx`);
}

/** Things the site must not say (owner's rules, Dec 2026). */
const BANNED = [
  /₹|\bRs\.?\s?\d|\bINR\b/i, // prices
  /%/, // accuracy, savings or result percentages
  /\baccura(cy|te)\b/i,
  /\bdetection rate|\bread rate/i,
  /\bguarantee/i,
  /\bsavings?\b|\bsave (you|money|costs?)\b/i,
  /\bcommission|\bmargin\b|referral fee/i,
  /\bworks with any camera\b/i,
];

const allText = (t: (typeof GLOSSARY)[number]) =>
  JSON.stringify(t.page ? { ...t, page: { ...t.page, keywords: [] } } : t);

test("slugs are unique and URL-safe", () => {
  const slugs = GLOSSARY.map((t) => t.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const s of slugs) assert.match(s, /^[a-z0-9]+(-[a-z0-9]+)*$/, s);
});

test("every entry has exactly one destination, and it exists", () => {
  for (const t of GLOSSARY) {
    assert.ok(!!t.page !== !!t.href, `${t.slug}: needs a page or an href, not both`);
    assert.ok(routeExists(termHref(t)), `${t.slug} -> ${termHref(t)}`);
  }
});

test("definitions stand alone as snippets (15 to 65 words)", () => {
  for (const t of GLOSSARY) {
    const n = t.definition.split(/\s+/).length;
    assert.ok(n >= 15 && n <= 65, `${t.slug}: ${n} words`);
  }
});

test("term pages have the parts a reader and Google expect", () => {
  assert.ok(GLOSSARY_PAGES.length >= 9);
  for (const t of GLOSSARY_PAGES) {
    const p = t.page;
    assert.ok(p.metaTitle.length <= 70, `${t.slug} title ${p.metaTitle.length} chars`);
    assert.ok(p.metaTitle.endsWith("| Ai Alerto"), `${t.slug} title brand`);
    assert.ok(p.metaDescription.length >= 110 && p.metaDescription.length <= 165, `${t.slug} description ${p.metaDescription.length} chars`);
    assert.ok(p.sections.length >= 2, `${t.slug} sections`);
    assert.ok(p.faqs.length >= 3, `${t.slug} faqs`);
    assert.ok(routeExists(p.fit.link.href), `${t.slug} fit link ${p.fit.link.href}`);
    for (const r of p.related) assert.ok(GLOSSARY.some((g) => g.slug === r), `${t.slug} related ${r}`);
    assert.ok(!p.related.includes(t.slug), `${t.slug} relates to itself`);
  }
});

test("no prices, rates, savings, results or partner money terms", () => {
  for (const t of GLOSSARY) {
    const text = allText(t);
    for (const re of BANNED) assert.ok(!re.test(text), `${t.slug} matches ${re}`);
  }
});

test("pages that mention Ai Alerto keep its alerts human-reviewed and piloted", () => {
  for (const t of GLOSSARY_PAGES) {
    const fit = t.page.fit.paragraphs.join(" ");
    assert.match(fit, /supervisor|pilot|test|review/i, t.slug);
  }
});

test("the AI video analytics guide follows the same rules", () => {
  const src = fs.readFileSync("app/what-is-ai-video-analytics/page.tsx", "utf8");
  const text = src.replace(/^import .*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "");
  for (const re of BANNED) assert.ok(!re.test(text), `guide matches ${re}`);
  for (const [, href] of text.matchAll(/href="(\/[^"#]*)"/g)) assert.ok(routeExists(href), `guide link ${href}`);
});

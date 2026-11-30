#!/usr/bin/env node
// Research record for today's posts. publish.sh refuses to publish without a passing `check`.
//
//   node ops/seo-pipeline/bin/research.mjs trends
//        fetches Google's "trending in India" feed and records the result in .state/trends.json
//   node ops/seo-pipeline/bin/research.mjs check slug1 [slug2 slug3]
//        checks .state/trends.json and .state/research.json (written by the run, see RUNBOOK step 2)
//
// Limit: this proves the feed was fetched and that the recorded result pages exist. It cannot prove
// a web search was run, so the run must record only results WebSearch really returned.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { STATE_DIR, PIPELINE_DIR, INSIGHTS_DIR, todayIST, fetchText } from "./lib.mjs";

const TRENDS_URL = "https://trends.google.com/trending/rss?geo=IN";
const trendsFile = join(STATE_DIR, "trends.json");
const researchFile = join(STATE_DIR, "research.json");
const [cmd, ...slugs] = process.argv.slice(2);
if (!existsSync(STATE_DIR)) mkdirSync(STATE_DIR, { recursive: true });

if (cmd === "trends") {
  const out = { date: todayIST(), status: "blocked", http: 0, titles: [] };
  try {
    const r = await fetchText(TRENDS_URL, 25000);
    out.http = r.status;
    out.titles = [...r.text.matchAll(/<item>[\s\S]*?<title>([^<]+)<\/title>/g)].map((m) => m[1].trim());
    if (r.status === 200 && out.titles.length) out.status = "checked";
  } catch (e) {
    out.error = String(e.message || e);
  }
  writeFileSync(trendsFile, JSON.stringify(out, null, 2));
  console.log(`TRENDS ${out.status} (HTTP ${out.http}): ${out.titles.length} trending searches`);
  for (const t of out.titles) console.log(`  ${t}`);
  process.exit(0);
}

if (cmd !== "check" || !slugs.length) {
  console.error("usage: research.mjs trends | research.mjs check slug1 [slug2 slug3]");
  process.exit(2);
}

const fails = [];
const load = (f, what) => {
  try {
    return JSON.parse(readFileSync(f, "utf8"));
  } catch (e) {
    fails.push(`${what} missing or not valid JSON (${f})`);
    return null;
  }
};
const today = todayIST();

// Content plan (ops/seo-pipeline/plan/): one primary query per page, and the commodity test.
const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
const toks = (s) => new Set(norm(s).split(" ").filter(Boolean));
let register = [];
try {
  register = JSON.parse(readFileSync(join(PIPELINE_DIR, "plan", "pages.json"), "utf8")).pages.filter((p) => p.primary_query);
} catch {
  fails.push("plan register ops/seo-pipeline/plan/pages.json missing or not valid JSON");
}
let livePaths = new Set();
try {
  livePaths = new Set(JSON.parse(readFileSync(join(STATE_DIR, "inventory.json"), "utf8")).sitemap_paths || []);
} catch {
  /* inventory missing: evidence paths cannot be checked; reported below */
}
const PROOF_TYPES = ["first_party", "original_data", "unique_table", "point_of_view"];
const STATIC_PROOF = new Set(["/elv/sample-model.html"]);

const trends = load(trendsFile, "Trends record (run: research.mjs trends)");
if (trends && trends.date !== today) fails.push(`Trends record is from ${trends.date}, not today (${today})`);

const rec = load(researchFile, "research record");
if (rec) {
  if (rec.date !== today) fails.push(`research record is from ${rec.date}, not today (${today})`);
  if (!Array.isArray(rec.news_searches) || !rec.news_searches.some((q) => typeof q === "string" && q.trim().length > 5))
    fails.push("news_searches: record at least one recent-news WebSearch query");
  for (const slug of slugs) {
    const p = (Array.isArray(rec.posts) ? rec.posts : []).find((x) => x && x.slug === slug);
    if (!p) {
      fails.push(`${slug}: no entry in research record`);
      continue;
    }
    if (!p.keyword || String(p.keyword).trim().length < 4) fails.push(`${slug}: main keyword missing`);
    if (!p.query || String(p.query).trim().length < 4) fails.push(`${slug}: WebSearch query missing`);
    if (!p.intent || String(p.intent).trim().length < 20) fails.push(`${slug}: intent must say what kind of page ranks (20+ characters)`);
    const urls = [];
    for (const u of Array.isArray(p.results) ? p.results : []) {
      try {
        const x = new URL(String(u));
        if (x.protocol === "https:" && !/(^|\.)pgak\.co\.in$/i.test(x.hostname) && !urls.some((y) => y.href === x.href)) urls.push(x);
      } catch {
        fails.push(`${slug}: not a web address: ${u}`);
      }
    }
    // One primary query per page: the post may not take a query the plan gives another page.
    const kw = norm(p.keyword);
    for (const r of register) {
      if (r.page === `/insights/${slug}`) continue;
      const a = toks(kw), b = toks(r.primary_query);
      const inter = [...a].filter((t) => b.has(t)).length;
      const jac = inter / new Set([...a, ...b]).size;
      if (kw === norm(r.primary_query) || jac >= 0.75)
        fails.push(`${slug}: keyword "${p.keyword}" is the primary query of ${r.page} ("${r.primary_query}") in the content plan; pick another query`);
    }
    // Commodity test: at least two kinds of proof, one of them first-party or original data that the post links.
    const proof = Array.isArray(p.commodity) ? p.commodity : [];
    const kinds = new Set(proof.map((x) => x && x.type).filter((t) => PROOF_TYPES.includes(t)));
    if (proof.some((x) => x && x.type === "named_author")) fails.push(`${slug}: named_author is not allowed (the byline is not the writer)`);
    if (kinds.size < 2) fails.push(`${slug}: commodity test needs 2 kinds of proof from ${PROOF_TYPES.join(", ")} (found ${kinds.size})`);
    const firstParty = proof.filter((x) => x && ["first_party", "original_data"].includes(x.type));
    if (!firstParty.length) fails.push(`${slug}: commodity test needs first_party or original_data`);
    let body = "";
    try {
      body = readFileSync(join(INSIGHTS_DIR, `${slug}.md`), "utf8");
    } catch {
      /* post file missing: check_post reports it */
    }
    for (const x of firstParty) {
      const ev = String(x.evidence || "");
      if (!ev.startsWith("/")) {
        fails.push(`${slug}: ${x.type} evidence must be a page of our site (path), got "${ev}"`);
        continue;
      }
      const path = ev.split("#")[0];
      if (!livePaths.has(path) && !STATIC_PROOF.has(path)) fails.push(`${slug}: ${x.type} evidence ${path} is not a live page`);
      if (body && !body.includes(`](${ev}`)) fails.push(`${slug}: the post does not link its ${x.type} evidence ${ev}`);
      if (!x.what || String(x.what).length < 20) fails.push(`${slug}: say what the ${x.type} evidence shows (what, 20+ characters)`);
    }
    if (urls.length < 3) {
      fails.push(`${slug}: ${urls.length} result pages recorded; need 3 or more (https, not our own site)`);
      continue;
    }
    if (new Set(urls.map((u) => u.hostname)).size < 2) fails.push(`${slug}: all result pages are from one site`);
    // A bot-blocked page (401/403/405/429) still exists; a missing page or unknown host does not.
    let real = 0;
    for (const u of urls.slice(0, 5)) {
      try {
        const r = await fetchText(u.href, 15000);
        if (r.status !== 404 && r.status !== 410) real++;
      } catch {
        // unreachable: not counted
      }
    }
    if (real < 2) fails.push(`${slug}: only ${real} of the recorded result pages could be found`);
  }
}

for (const f of fails) console.log(`FAIL: ${f}`);
if (trends) console.log(`Trends feed: ${trends.status}`);
console.log(`RESEARCH: ${fails.length ? `FAIL (${fails.length})` : "PASS"}`);
process.exit(fails.length ? 1 : 0);

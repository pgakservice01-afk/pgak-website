#!/usr/bin/env node
// The SEO content plan, worked every day (owner's request, 30 Nov 2026).
// Plan files live in ops/seo-pipeline/plan/: CONTENT_PLAN.md (the rules), pages.json (every
// page's primary query and status), queue.json (the only changes the pipeline may make),
// changes.json (every change with its checkpoints) and page_state.json (when each live page
// last changed, from the Mac part's daily snapshot).
//
//   node plan.mjs status                       what is due today (both parts)
//   node plan.mjs next                         READY <id> | NONE <reasons>  (next page change)
//   node plan.mjs apply <id>                   make exactly the item's replacements
//   node plan.mjs files <id>                   files the item may touch (for plan_commit.sh)
//   node plan.mjs ship <id> <sha>              log a shipped change with its two checkpoints
//   node plan.mjs record-research <id> --verdict buyer|not_buyer|mixed|report
//                     --finding "..." [--results url1,url2,url3]
//   node plan.mjs due                          checkpoints due today or overdue
//   node plan.mjs record-check <changeId> <checkDate> --verdict keep|revert|wait|report --note "..."
//   node plan.mjs revert <changeId>            git revert a plan-made change (Mac part)
//   node plan.mjs snapshot [--baseline YYYY-MM-DD]   crawl the live site, update page_state.json
//   node plan.mjs owner-ok <id> "<owner's words>"    record the owner's yes for a needs_owner item
import { readFileSync, writeFileSync, existsSync, unlinkSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";
import { PIPELINE_DIR, REPO, CONFIG, todayIST, git, sitemapUrls, pathOf, fetchSite, postSchedule } from "./lib.mjs";

const PLAN = join(PIPELINE_DIR, "plan");
const F = { pages: "pages.json", queue: "queue.json", changes: "changes.json", state: "page_state.json" };
const load = (k) => JSON.parse(readFileSync(join(PLAN, F[k]), "utf8"));
const save = (k, v) => writeFileSync(join(PLAN, F[k]), JSON.stringify(v, null, 1) + "\n");
const today = todayIST();
const addDays = (d, n) => {
  const t = new Date(`${d}T00:00:00Z`);
  t.setUTCDate(t.getUTCDate() + n);
  return t.toISOString().slice(0, 10);
};
const days = (a, b) => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 864e5);
const arg = (name) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : undefined;
};
const [cmd, a1, a2] = process.argv.slice(2);
const die = (m) => {
  console.error(`PLAN_FAIL: ${m}`);
  process.exit(1);
};

function gitLastDate(file) {
  try {
    return git(["log", "-1", "--format=%cs", "--", file]) || null;
  } catch {
    return null;
  }
}

/** Why a change item cannot ship today (empty list = it can). */
function blockers(item, q, st, ch) {
  const r = q.rules, why = [];
  if (item.kind !== "change") return ["not a change"];
  if (item.status !== "ready") why.push(`status ${item.status}`);
  if (item.manual) why.push("needs a working session (manual)");
  if (item.needs_owner && !item.owner_ok) why.push("waiting for the owner's yes");
  if (today < r.freeze_until) why.push(`freeze until ${r.freeze_until}`);
  if (item.earliest && today < item.earliest) why.push(`not before ${item.earliest}`);
  for (const d of item.depends_on || []) {
    const dep = q.items.find((x) => x.id === d);
    if (!dep || !["done", "shipped", "skipped"].includes(dep.status)) why.push(`waits for ${d}`);
  }
  const shippedToday = ch.changes.filter((c) => c.source === "plan" && c.date === today).length;
  if (shippedToday >= (r.max_changes_per_day || 1)) why.push(`${shippedToday} plan changes already shipped today (limit ${r.max_changes_per_day || 1})`);
  const minGap = r.min_days_between_changes_per_page;
  const ps = st.pages[item.page];
  if (!st.snapshot_date || days(st.snapshot_date, today) > r.snapshot_max_age_days)
    why.push(`page snapshot is stale (${st.snapshot_date || "never"}; the Mac part refreshes it)`);
  else if (!ps) why.push("page not in the snapshot");
  else if (days(ps.last_changed, today) < minGap) why.push(`page changed ${ps.last_changed} (< ${minGap} days)`);
  for (const f of item.page_specific_files || []) {
    const d = gitLastDate(f);
    if (d && days(d, today) < minGap) why.push(`${f} committed ${d} (< ${minGap} days)`);
  }
  return why;
}

function next(print = true) {
  const q = load("queue"), st = load("state"), ch = load("changes");
  const lines = [];
  for (const it of q.items.filter((x) => x.kind === "change" && !["done", "shipped", "skipped", "reverted"].includes(x.status))) {
    const why = blockers(it, q, st, ch);
    if (!why.length) {
      if (print) console.log(`READY ${it.id} ${it.page} — ${it.summary}${it.use_only_if ? `\n  Use only if: ${it.use_only_if}` : ""}`);
      return it;
    }
    lines.push(`${it.id} ${it.page}: ${why.join("; ")}`);
  }
  if (print) console.log(`NONE\n  ${lines.join("\n  ")}`);
  return null;
}

function due(print = true) {
  const ch = load("changes");
  const out = [];
  for (const c of ch.changes) for (const k of c.checks || []) if (!k.result && k.date <= today) out.push({ id: c.id, date: k.date, c });
  if (print) {
    if (!out.length) console.log("DUE none");
    for (const d of out) console.log(`DUE ${d.id} check ${d.date} | pages: ${d.c.pages} | metric: ${d.c.metric} | revert rule: ${d.c.revert_rule}`);
  }
  return out;
}

if (cmd === "status") {
  const q = load("queue"), st = load("state");
  const weekday = new Intl.DateTimeFormat("en-GB", { timeZone: CONFIG.timezone, weekday: "long" }).format(new Date());
  const ps = postSchedule(weekday);
  console.log(`Today ${today} (${weekday}) | posts due today: ${ps.posts}${ps.elv ? " (ELV)" : ""} | post cadence: ${ps.cadence} | freeze on existing pages until ${q.rules.freeze_until}${today >= q.rules.freeze_until ? " (over)" : ""}`);
  console.log(`Page snapshot: ${st.snapshot_date || "never"}`);
  const research = q.items.filter((x) => x.kind === "research" && x.status === "ready");
  console.log(`Research ready (cloud): ${research.filter((x) => x.part !== "mac").map((x) => x.id).join(", ") || "none"}`);
  console.log(`Research ready (Mac): ${research.filter((x) => x.part === "mac").map((x) => x.id).join(", ") || "none"}`);
  console.log(`Waiting for the owner: ${q.items.filter((x) => x.needs_owner && !x.owner_ok && !["done", "shipped"].includes(x.status)).map((x) => `${x.id} (${x.summary})`).join(" | ") || "none"}`);
  process.stdout.write("Next page change: ");
  next();
  due();
  process.exit(0);
}

// cadence-check <not_indexed> <sitemap_urls>: the Mac part runs this daily with
// index_state.py summary numbers. Owner, 30 Nov 2026: "Yes, 3 a week" until the
// indexing backlog clears; once not-indexed <= rules.backlog_clear_share of the
// sitemap, switch rules.post_cadence to "normal" (one-way; the owner decides after).
if (cmd === "cadence-check") {
  const q = load("queue");
  const notIdx = Number(a1), total = Number(a2);
  if (!Number.isFinite(notIdx) || !Number.isFinite(total) || total <= 0) {
    console.log("usage: plan.mjs cadence-check <not_indexed> <sitemap_urls>");
    process.exit(2);
  }
  const share = notIdx / total, limit = q.rules.backlog_clear_share ?? 0.1;
  const pct = (x) => `${Math.round(x * 1000) / 10}%`;
  if ((q.rules.post_cadence || "normal") !== "backlog") {
    console.log(`CADENCE_NORMAL already | not indexed ${notIdx}/${total} (${pct(share)})`);
  } else if (share <= limit) {
    q.rules.post_cadence = "normal";
    q.rules.post_cadence_switched = { date: today, not_indexed: notIdx, sitemap_urls: total };
    save("queue", q);
    console.log(`CADENCE_SWITCHED normal | not indexed ${notIdx}/${total} (${pct(share)}) <= ${pct(limit)}: daily posts (Mon-Sat) resume from tomorrow's cloud run`);
  } else {
    console.log(`CADENCE_BACKLOG kept | not indexed ${notIdx}/${total} (${pct(share)}) > ${pct(limit)}: posts stay Mon, Wed, Fri`);
  }
  process.exit(0);
}

if (cmd === "next") {
  next();
  process.exit(0);
}

if (cmd === "files") {
  const it = load("queue").items.find((x) => x.id === a1) || die(`no item ${a1}`);
  const files = [...new Set([...(it.replace || []).map((r) => r.file), ...(it.delete || [])])];
  console.log([...files, ...Object.values(F).map((f) => `ops/seo-pipeline/plan/${f}`)].join("\n"));
  process.exit(0);
}

if (cmd === "apply") {
  const q = load("queue"), st = load("state"), ch = load("changes");
  const it = q.items.find((x) => x.id === a1) || die(`no item ${a1}`);
  const why = blockers(it, q, st, ch);
  if (why.length) die(`${a1} cannot ship today: ${why.join("; ")}`);
  if (!it.replace?.length && !it.delete?.length) die(`${a1} has no exact replacements (manual item)`);
  for (const d of it.delete || []) if (!existsSync(join(REPO, d))) die(`${d} is already gone — the page changed; mark the item blocked and report it`);
  for (const r of it.replace || []) {
    const p = join(REPO, r.file);
    const s = readFileSync(p, "utf8");
    const n = s.split(r.find).length - 1;
    if (n !== 1) die(`${r.file}: expected the text exactly once, found ${n} — the page changed; mark the item blocked and report it`);
    const title = r.to.match(/title: "([^"]+)"/)?.[1] || (/\| PGAK"/.test(r.to) ? r.to.match(/"([^"]+\| PGAK)"/)?.[1] : null);
    if (title && (title.length < 50 || title.length > 60)) die(`title "${title}" is ${title.length} characters (50-60 allowed)`);
    // {{today}} lets an item set a visible "updated" date to the day it ships.
    writeFileSync(p, s.replace(r.find, () => r.to.replaceAll("{{today}}", today)));
    console.log(`changed ${r.file}`);
  }
  for (const d of it.delete || []) {
    unlinkSync(join(REPO, d));
    console.log(`deleted ${d}`);
  }
  console.log(`APPLIED ${a1}`);
  process.exit(0);
}

if (cmd === "ship") {
  if (!a1 || !a2) die("usage: ship <id> <sha>");
  const q = load("queue"), ch = load("changes"), st = load("state");
  const it = q.items.find((x) => x.id === a1) || die(`no item ${a1}`);
  it.status = "shipped";
  it.shipped_on = today;
  it.sha = a2;
  ch.changes.push({
    id: `P-${today}-${it.id}`, source: "plan", item: it.id, date: today, sha: a2, pages: it.page,
    change: it.summary, metric: it.metric, revert_rule: it.revert_rule,
    checks: [{ date: addDays(today, 14), result: null }, { date: addDays(today, 30), result: null }],
  });
  if (st.pages[it.page]) st.pages[it.page].last_changed = today;
  // A merged article leaves the register: its query now belongs to the receiving page.
  const pages = load("pages");
  for (const d of it.delete || []) {
    const m = d.match(/^content\/insights\/([a-z0-9-]+)\.md$/);
    const pg = m && pages.pages.find((p) => p.page === `/insights/${m[1]}`);
    if (pg) {
      pg.primary_query = null;
      pg.primary_label = `Merged into ${it.merge_into || it.page}`;
      pg.status = `Shipped ${today}`;
      pg.note = `${it.id}: 301 to ${it.merge_into || it.page}`;
    }
  }
  const recv = pages.pages.find((p) => p.page === it.page);
  if (recv && !(it.delete || []).some((d) => d.includes(it.page.replace(/^\/insights\//, "")))) recv.status = `Shipped ${today}`;
  pages.updated = today;
  save("pages", pages);
  save("queue", q);
  save("changes", ch);
  save("state", st);
  console.log(`SHIPPED ${a1} checks ${addDays(today, 14)} and ${addDays(today, 30)}`);
  process.exit(0);
}

if (cmd === "record-research") {
  const q = load("queue"), pages = load("pages");
  const it = q.items.find((x) => x.id === a1 && x.kind === "research") || die(`no research item ${a1}`);
  const verdict = arg("verdict"), finding = arg("finding");
  if (!["buyer", "not_buyer", "mixed", "report"].includes(verdict || "")) die("--verdict buyer|not_buyer|mixed|report");
  if (!finding || finding.length < 20) die("--finding must say what was seen (20+ characters)");
  const results = (arg("results") || "").split(",").map((s) => s.trim()).filter(Boolean);
  if (it.query && results.length < 3) die("record at least 3 result pages WebSearch really returned (--results)");
  it.status = "done";
  it.result = { date: today, verdict, finding, results };
  if (verdict === "not_buyer" && it.if_not_buyer && it.page) {
    const pg = pages.pages.find((p) => p.page === it.page);
    if (pg) {
      pg.primary_query = it.if_not_buyer.set_primary;
      pg.primary_label = it.if_not_buyer.set_primary || "None yet";
      pg.note = `${it.if_not_buyer.note} (research ${it.id}, ${today})`;
      pages.updated = today;
      save("pages", pages);
      console.log(`primary query for ${it.page} -> ${it.if_not_buyer.set_primary || "None yet"}`);
    }
  }
  save("queue", q);
  console.log(`RECORDED ${a1} ${verdict}`);
  process.exit(0);
}

if (cmd === "due") {
  due();
  process.exit(0);
}

if (cmd === "record-check") {
  const ch = load("changes"), q = load("queue");
  const c = ch.changes.find((x) => x.id === a1) || die(`no change ${a1}`);
  const k = (c.checks || []).find((x) => x.date === a2) || die(`no check ${a2} on ${a1}`);
  const verdict = arg("verdict"), note = arg("note");
  if (!["keep", "revert", "wait", "report"].includes(verdict || "")) die("--verdict keep|revert|wait|report");
  if (!note || note.length < 20) die("--note must give the numbers compared (20+ characters)");
  if (verdict === "wait") {
    k.date = addDays(today, 7);
    k.waited = (k.waited || 0) + 1;
    k.last_note = note;
  } else k.result = { recorded: today, verdict, note };
  if (c.source === "plan" && c.checks.every((x) => x.result) && c.checks.every((x) => x.result.verdict !== "revert")) {
    const it = q.items.find((x) => x.id === c.item);
    if (it && it.status === "shipped") it.status = "done";
    save("queue", q);
  }
  save("changes", ch);
  console.log(`RECORDED ${a1} ${a2} ${verdict}`);
  process.exit(0);
}

if (cmd === "revert") {
  // Reverses the item's own text replacements and restores the files it deleted, so a later
  // change next to it (another redirect, say) does not block the undo.
  const ch = load("changes"), q = load("queue"), st = load("state");
  const c = ch.changes.find((x) => x.id === a1) || die(`no change ${a1}`);
  if (c.source !== "plan") die(`${a1} was not made by the plan; report it to the owner instead`);
  const it = q.items.find((x) => x.id === c.item) || die(`no queue item ${c.item}`);
  const bySubject = git(["log", "--format=%h %s", "--fixed-strings", `--grep=Plan ${c.item}: `])
    .split("\n").filter((l) => l && !/log change and checkpoints/.test(l) && !/^\S+ Revert/.test(l)).map((l) => l.split(" ")[0]);
  if (bySubject.length !== 1) die(`expected one change commit for ${c.item}, found ${bySubject.length}`);
  const sha = bySubject[0];
  const shipped = it.shipped_on || c.date;
  const touched = [];
  for (const r of it.replace || []) {
    const p = join(REPO, r.file);
    const s = readFileSync(p, "utf8");
    const to = r.to.replaceAll("{{today}}", shipped);
    // An insertion (new text placed before or after the anchor) is undone by removing only the
    // inserted text, which still works when another change was later inserted at the same anchor.
    const ins = to.endsWith(r.find) ? to.slice(0, to.length - r.find.length) : to.startsWith(r.find) ? to.slice(r.find.length) : null;
    const target = ins ?? to;
    const n = s.split(target).length - 1;
    if (n !== 1) die(`${r.file}: the shipped text is not there exactly once (found ${n}); the page changed since — report it to the owner`);
    writeFileSync(p, s.replace(target, () => (ins === null ? r.find : "")));
    touched.push(r.file);
  }
  for (const d of it.delete || []) {
    git(["checkout", `${sha}^`, "--", d]);
    touched.push(d);
  }
  git(["add", "--", ...new Set(touched)]);
  git(["-c", "user.name=PGAK SEO Pipeline (Claude)", "-c", "user.email=pgak.service01@gmail.com", "commit", "--quiet",
    "-m", `Revert "Plan ${c.item}: ${it.summary}"`, "-m", `Revert rule met at checkpoint (${a1}).`]);
  c.reverted_on = today;
  c.sha = sha;
  it.status = "reverted";
  if (st.pages[it.page]) st.pages[it.page].last_changed = today;
  save("changes", ch);
  save("queue", q);
  save("state", st);
  console.log(`REVERTED ${a1} (${sha}); push with push_plan.sh`);
  process.exit(0);
}

if (cmd === "owner-ok") {
  const q = load("queue");
  const it = q.items.find((x) => x.id === a1) || die(`no item ${a1}`);
  if (!a2 || a2.length < 3) die('owner-ok <id> "<owner\'s words>"');
  it.owner_ok = { date: today, words: a2 };
  save("queue", q);
  console.log(`OWNER_OK ${a1}`);
  process.exit(0);
}

if (cmd === "snapshot") {
  // Fingerprint of what a visitor reads: title, description, H1-H3 and paragraph text in <main>.
  const st = existsSync(join(PLAN, F.state)) ? load("state") : { pages: {} };
  const baseline = arg("baseline");
  const urls = await sitemapUrls();
  if (urls.source !== "live") die("the live sitemap was not reachable; no snapshot today");
  const paths = urls.map(pathOf);
  const text = (s) => s.replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " ").trim();
  let changed = 0, failed = 0, i = 0;
  async function one(p) {
    const r = await fetchSite(`${CONFIG.site_origin}${p}`, { tries: 2, waitMs: 3000 });
    if (r.status !== 200) {
      failed++;
      return;
    }
    const s = r.text;
    const main = (s.match(/<main[^>]*>([\s\S]*?)<\/main>/) || [null, s])[1]
      .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<nav[\s\S]*?<\/nav>|<time[\s\S]*?<\/time>/g, " ");
    const parts = [
      (s.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "",
      (s.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "",
      ...[...main.matchAll(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/g)].map((m) => text(m[1])),
      ...[...main.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map((m) => text(m[1])).filter((t) => t.length > 40),
    ];
    const hash = createHash("sha1").update(parts.join("\n")).digest("hex").slice(0, 16);
    const prev = st.pages[p];
    if (!prev || prev.hash !== hash) {
      if (prev) changed++;
      st.pages[p] = { hash, last_changed: baseline || today };
    } else if (baseline) prev.last_changed = baseline;
  }
  const queueP = [...paths];
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (queueP.length) {
      await one(queueP.shift());
      i++;
    }
  }));
  if (failed > paths.length / 10) die(`${failed} of ${paths.length} pages could not be read; snapshot not saved`);
  st.snapshot_date = today;
  st.note = "last_changed = first snapshot day the visible text differed. Baseline 2026-11-30: every page treated as changed that day (Codex and other edits ran until then).";
  save("state", st);
  console.log(`SNAPSHOT ${paths.length} pages, ${changed} changed since the last snapshot, ${failed} unreadable`);
  process.exit(0);
}

console.error("usage: see the header of ops/seo-pipeline/bin/plan.mjs");
process.exit(2);

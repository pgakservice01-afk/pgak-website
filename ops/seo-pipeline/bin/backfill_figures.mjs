#!/usr/bin/env node
// Figure backfill for EXISTING posts (owner, 18 Dec 2026; RUNBOOK step 8b).
// Works through PD/plan/figures.json a few posts a day: draws each post's
// figures with make_figure.mjs and records the result. Only figure lines and
// figure files change; publish them with bin/publish_figures.sh.
//
//   node bin/backfill_figures.mjs --next 3     draw figures for the next 3 pending posts
//   node bin/backfill_figures.mjs --status     show the queue
//
// Prints BACKFILL_SLUGS <slug,slug,...> (empty when nothing was done).
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { PIPELINE_DIR, todayIST } from "./lib.mjs";

const a = process.argv.slice(2);
const QFILE = join(PIPELINE_DIR, "plan", "figures.json");
const q = JSON.parse(readFileSync(QFILE, "utf8"));
const count = (st) => q.posts.filter((p) => p.status === st).length;

if (a.includes("--status")) {
  console.log(`figure backfill: ${count("done")} done, ${count("pending")} pending, ${count("skipped")} skipped (of ${q.posts.length}); ${q.per_day} a day`);
  for (const p of q.posts) console.log(`  ${p.status.padEnd(8)} ${p.date || "          "}  ${p.figures || 0}  ${p.slug}${p.note ? `  (${p.note})` : ""}`);
  process.exit(0);
}

const i = a.indexOf("--next");
const want = Math.max(0, Math.min(Number(q.per_day) || 3, Number(i > -1 ? a[i + 1] : q.per_day) || 0));
const today = todayIST();
const doneToday = q.posts.filter((p) => p.date === today && p.status === "done").length;
let budget = Math.max(0, want - doneToday);

// Never touch a page the content plan is about to change (plan/queue.json).
let planPages = new Set();
try {
  const plan = JSON.parse(readFileSync(join(PIPELINE_DIR, "plan", "queue.json"), "utf8"));
  planPages = new Set((plan.items || []).filter((it) => it.status !== "done" && it.status !== "shipped").map((it) => it.page));
} catch {
  /* no plan: nothing to avoid */
}

const done = [];
for (const p of q.posts) {
  if (!budget) break;
  if (p.status !== "pending") continue;
  if (planPages.has(`/insights/${p.slug}`)) {
    console.log(`skip today: ${p.slug} has an open content-plan change`);
    continue;
  }
  const r = spawnSync(process.execPath, [join(PIPELINE_DIR, "bin", "make_figure.mjs"), "--slug", p.slug], { encoding: "utf8" });
  process.stdout.write(r.stdout || "");
  if (r.status === 0) {
    p.status = "done";
    p.date = today;
    p.figures = Number((r.stdout.match(/FIGURES_OK (\d+)/) || [])[1] || 0);
    done.push(p.slug);
    budget--;
  } else if (r.status === 3) {
    p.status = "skipped";
    p.note = "no list or table that can be drawn";
    console.log(`skipped: ${p.slug} (nothing drawable)`);
  } else {
    console.log(`error on ${p.slug}: ${(r.stderr || "").trim()}`);
    break;
  }
}
writeFileSync(QFILE, JSON.stringify(q, null, 2) + "\n");
console.log(`figure backfill: ${count("done")} done, ${count("pending")} pending of ${q.posts.length}`);
console.log(`BACKFILL_SLUGS ${done.join(",")}`);

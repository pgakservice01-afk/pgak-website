#!/usr/bin/env node
// In-article figures for an insight: draws the post's OWN numbered steps,
// checklists or small comparison tables as a diagram in the site's colours, and
// places it right after the list or table it was drawn from.
//
// The figure only ever contains words that are already in the post, so it can
// add no new claim, number or promise. Free, no credits, no AI text errors.
//
//   node bin/make_figure.mjs --slug <slug>            draw up to 2 figures and insert them
//   node bin/make_figure.mjs --slug <slug> --list     show the candidate lists/tables
//   node bin/make_figure.mjs --slug <slug> --pick 0,2 draw these candidates (indexes from --list)
//   node bin/make_figure.mjs --slug <slug> --max 1    at most one figure
//   node bin/make_figure.mjs --slug <slug> --remove   take this post's figures out again
//
// Writes public/insights/figures/<slug>-<n>.webp (1080 px wide) and adds
// ![<alt>](/insights/figures/<slug>-<n>.webp) to content/insights/<slug>.md.
import { existsSync, readFileSync, writeFileSync, mkdirSync, unlinkSync, statSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { REPO, loadSharp } from "./lib.mjs";

const a = process.argv.slice(2);
const has = (k) => a.includes(`--${k}`);
const opt = (k, d = "") => (a.indexOf(`--${k}`) > -1 ? a[a.indexOf(`--${k}`) + 1] : d);
const slug = opt("slug");
if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error("usage: make_figure.mjs --slug <slug> [--list] [--pick 0,2] [--max 2] [--remove]");
  process.exit(2);
}
const md = join(REPO, "content", "insights", `${slug}.md`);
if (!existsSync(md)) {
  console.error(`no such post: content/insights/${slug}.md`);
  process.exit(2);
}
const FIG_DIR = join(REPO, "public", "insights", "figures");
const figHref = (n) => `/insights/figures/${slug}-${n}.webp`;
const FIG_LINE = new RegExp(`^!\\[[^\\]]*\\]\\(/insights/figures/${slug}-\\d+\\.webp\\)\\s*$`);

const raw = readFileSync(md, "utf8");
const fmEnd = raw.indexOf("\n---", 4);
if (!raw.startsWith("---") || fmEnd < 0) {
  console.error("post has no front matter");
  process.exit(2);
}
const head = raw.slice(0, fmEnd + 4);
let lines = raw.slice(fmEnd + 4).split("\n");

// ── remove ─────────────────────────────────────────────────────────────────
function removeFigures() {
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    if (FIG_LINE.test(lines[i])) {
      if (out.length && out[out.length - 1].trim() === "" && (lines[i + 1] ?? "").trim() === "") i++;
      continue;
    }
    out.push(lines[i]);
  }
  lines = out;
  if (existsSync(FIG_DIR))
    for (const f of readdirSync(FIG_DIR)) if (new RegExp(`^${slug}-\\d+\\.webp$`).test(f)) unlinkSync(join(FIG_DIR, f));
}
if (has("remove")) {
  removeFigures();
  writeFileSync(md, head + lines.join("\n"));
  console.log(`figures removed from ${slug}`);
  process.exit(0);
}
if (lines.some((l) => FIG_LINE.test(l))) {
  console.error(`${slug} already has figures; run with --remove first to redo them`);
  process.exit(2);
}

// ── text helpers ───────────────────────────────────────────────────────────
const plain = (s) =>
  s
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*|__/g, "")
    .replace(/(^|\s)[*_]([^*_]+)[*_](?=\s|[.,;:]|$)/g, "$1$2")
    .replace(/\s+/g, " ")
    .trim();
// First sentence: ends at . ! ? followed by a capital letter or the end (so "e.g." and "1.3" survive).
const firstSentence = (s) => {
  const m = s.match(/^(.*?[.!?])(?=\s+[A-Z("'‘“]|\s*$)/);
  return (m ? m[1] : s).trim();
};
const tidy = (s) => s.replace(/[.:;,]\s*$/, "").trim();
const MAX_MAIN = 120;
const MAX_SUB = 110;

/** One list item → {main, sub} or null when it is too long to draw cleanly. */
function itemText(rawItem) {
  const lead = rawItem.match(/^\*\*(.+?)\*\*\s*[:.\-–—]?\s*(.*)$/);
  if (lead) {
    const main = tidy(plain(lead[1]));
    const restFirst = tidy(firstSentence(plain(lead[2] || "")));
    const sub = restFirst && restFirst.length <= MAX_SUB ? restFirst : "";
    return main && main.length <= MAX_MAIN ? { main, sub } : null;
  }
  const main = tidy(firstSentence(plain(rawItem)));
  return main && main.length <= MAX_MAIN ? { main, sub: "" } : null;
}

// ── find candidate blocks ──────────────────────────────────────────────────
const faqAt = lines.findIndex((l) => /^##\s+Frequently asked questions/i.test(l.trim()));
const stopAt = faqAt > -1 ? faqAt : lines.length;
const cands = [];
let section = "";
let sectionIdx = -1;
for (let i = 0; i < stopAt; i++) {
  const l = lines[i];
  const h = l.match(/^##\s+(.+)$/);
  if (h) {
    section = plain(h[1]);
    sectionIdx = i;
    continue;
  }
  if (!section) continue;
  const kindOf = (s) => (/^\d+\.\s+/.test(s) ? "steps" : /^[-*]\s+/.test(s) ? "checklist" : /^\|/.test(s) ? "table" : "");
  const kind = kindOf(l);
  if (!kind) continue;
  let j = i;
  while (j + 1 < stopAt && kindOf(lines[j + 1]) === kind) j++;
  const block = lines.slice(i, j + 1);
  const c = { kind, section, sectionIdx, start: i, end: j, score: 0, items: [], why: "" };
  if (kind === "table") {
    const rows = block.map((r) => r.trim().replace(/^\||\|$/g, "").split("|").map((x) => plain(x)));
    const header = rows[0];
    const body = rows.slice(2).filter((r) => r.some(Boolean));
    c.header = header;
    c.rows = body;
    if (rows.length < 3 || !/^[\s:|-]+$/.test(block[1])) c.why = "not a table";
    else if (header.length < 2 || header.length > 4) c.why = `${header.length} columns (2-4 drawable)`;
    else if (body.length < 2 || body.length > 7) c.why = `${body.length} rows (2-7 drawable)`;
    else if (body.some((r) => r.some((x) => x.length > 48)) || header.some((x) => x.length > 40)) c.why = "cells too long to draw";
    else c.score = header.length === 2 ? 2.2 : 1.8;
  } else {
    const its = block.map((s) => itemText(s.replace(/^(\d+\.|[-*])\s+/, "")));
    c.items = its.filter(Boolean);
    const bold = block.every((s) => /^(\d+\.|[-*])\s+\*\*/.test(s));
    if (its.some((x) => !x)) c.why = "an item is too long to draw";
    else if (block.length < 3 || block.length > 8) c.why = `${block.length} items (3-8 drawable)`;
    else c.score = kind === "steps" ? 3 : bold ? 2.5 : 2;
  }
  cands.push(c);
  i = j;
}

if (has("list")) {
  cands.forEach((c, k) =>
    console.log(`[${k}] ${c.kind.padEnd(9)} lines ${c.start + 1}-${c.end + 1}  "${c.section}"  ${c.score ? `score ${c.score}` : `skip: ${c.why}`}`)
  );
  if (!cands.length) console.log("no lists or tables before the FAQ");
  process.exit(0);
}

// ── choose ─────────────────────────────────────────────────────────────────
const max = Math.max(1, Math.min(3, Number(opt("max", "2")) || 2));
let chosen;
if (opt("pick")) {
  chosen = opt("pick")
    .split(",")
    .map((k) => cands[Number(k)])
    .filter(Boolean);
  const bad = chosen.find((c) => !c.score);
  if (bad) {
    console.error(`candidate in "${bad.section}" can't be drawn: ${bad.why}`);
    process.exit(2);
  }
} else {
  chosen = [];
  for (const c of [...cands].filter((c) => c.score).sort((x, y) => y.score - x.score || x.start - y.start)) {
    if (chosen.length >= max) break;
    if (chosen.some((o) => o.sectionIdx === c.sectionIdx)) continue;
    chosen.push(c);
  }
}
if (!chosen.length) {
  console.error(`NO_FIGURE: ${slug} has no list or table that can be drawn (run --list to see why). Add a short numbered list of the steps or a checklist to one section, then run again.`);
  process.exit(3);
}
chosen.sort((x, y) => x.start - y.start);

// ── draw ───────────────────────────────────────────────────────────────────
const W = 1080, PX = 72;
const C = { bg: "#0D161B", panel: "#13252E", panel2: "#183039", ink: "#EAF3F2", soft: "#9FB4B6", faint: "#7C9493", accent: "#7CF5C4", accent2: "#3ED8E0", line: "#24383F" };
const FONT = "Inter, Helvetica Neue, Helvetica, Arial, DejaVu Sans, sans-serif";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
// Conservative width per character, so DejaVu Sans on the cloud runner never overflows.
function wrap(text, widthPx, size, bold) {
  const max = Math.max(8, Math.floor(widthPx / (size * (bold ? 0.62 : 0.57))));
  const out = [];
  let cur = "";
  // Keep a number with its unit ("12 V", "4 Mbps") on one line.
  const glued = text.replace(/(\d)\s+(?=[A-Za-z%°]{1,5}\b)/g, "$1\u00A0");
  for (const w of glued.split(/[ \t\n]+/)) {
    if ((cur + " " + w).trim().length > max && cur) {
      out.push(cur);
      cur = w;
    } else cur = (cur + " " + w).trim();
  }
  if (cur) out.push(cur);
  return out;
}
const textLines = (ls, x, y, size, lh, fill, weight = 400, anchor = "start") =>
  ls.map((t, k) => `<text x="${x}" y="${y + k * lh}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(t)}</text>`).join("");

function draw(c) {
  const kicker = c.kind === "steps" ? "STEP BY STEP" : c.kind === "checklist" ? "CHECKLIST" : "AT A GLANCE";
  let tSize = 50;
  let title = wrap(c.section, W - 2 * PX, tSize, true);
  if (title.length > 2) {
    tSize = 42;
    title = wrap(c.section, W - 2 * PX, tSize, true);
  }
  const parts = [];
  let y = 104;
  parts.push(`<rect x="${PX}" y="${y - 22}" width="40" height="5" fill="${C.accent}"/>`);
  parts.push(`<text x="${PX + 56}" y="${y - 12}" font-family="${FONT}" font-size="22" font-weight="700" letter-spacing="5" fill="${C.accent}">${kicker}</text>`);
  y += 62;
  parts.push(textLines(title, PX, y, tSize, tSize * 1.18, C.ink, 700));
  y += (title.length - 1) * tSize * 1.18 + 56;

  if (c.kind === "table" && c.header.length === 2) {
    // Label -> value cards; the value column's name is said once, under the title.
    const note = wrap(c.header[1], W - 2 * PX, 26, false);
    parts.push(textLines(note, PX, y - 8, 26, 34, C.soft));
    y += note.length * 34 + 16;
    for (const row of c.rows) {
      const main = wrap(rowLabel(c, row), W - 2 * PX - 64, 30, false);
      const val = wrap(row[1] || "-", W - 2 * PX - 64, 34, true);
      const hgt = 30 + main.length * 38 + 6 + val.length * 44 + 26;
      parts.push(`<rect x="${PX}" y="${y}" width="${W - 2 * PX}" height="${hgt}" rx="18" fill="${C.panel}" stroke="${C.line}" stroke-width="2"/>`);
      parts.push(`<rect x="${PX}" y="${y}" width="6" height="${hgt}" rx="3" fill="${C.accent2}"/>`);
      let yy = y + 30 + 24;
      parts.push(textLines(main, PX + 36, yy, 30, 38, C.soft));
      yy += main.length * 38 + 6;
      parts.push(textLines(val, PX + 36, yy, 34, 44, C.accent, 700));
      y += hgt + 18;
    }
  } else if (c.kind === "table") {
    const rest = c.header.slice(1);
    for (const row of c.rows) {
      const main = wrap(rowLabel(c, row), W - 2 * PX - 64, 32, true);
      const subs = rest.map((h, k) => wrap(`${h}: ${row[k + 1] || "-"}`, W - 2 * PX - 64, 27, false));
      const hgt = 34 + main.length * 40 + subs.reduce((s, l) => s + l.length * 36, 0) + 30;
      parts.push(`<rect x="${PX}" y="${y}" width="${W - 2 * PX}" height="${hgt}" rx="18" fill="${C.panel}" stroke="${C.line}" stroke-width="2"/>`);
      parts.push(`<rect x="${PX}" y="${y}" width="6" height="${hgt}" rx="3" fill="${C.accent2}"/>`);
      let yy = y + 34 + 26;
      parts.push(textLines(main, PX + 36, yy, 32, 40, C.ink, 700));
      yy += main.length * 40 + 4;
      for (const s of subs) {
        parts.push(textLines(s, PX + 36, yy, 27, 36, C.soft));
        yy += s.length * 36;
      }
      y += hgt + 18;
    }
  } else {
    const TX = PX + 96;
    const tw = W - TX - PX;
    const rows = c.items.map((it) => {
      const main = wrap(it.main, tw, 34, true);
      const sub = it.sub ? wrap(it.sub, tw, 28, false) : [];
      return { main, sub, h: Math.max(64, main.length * 44 + (sub.length ? 8 + sub.length * 38 : 0)) };
    });
    const GAP = 34;
    rows.forEach((r, k) => {
      const cy = y + 30;
      if (c.kind === "steps") {
        if (k < rows.length - 1) parts.push(`<line x1="${PX + 30}" y1="${cy + 32}" x2="${PX + 30}" y2="${y + r.h + GAP + 28}" stroke="${C.accent}" stroke-opacity="0.35" stroke-width="3" stroke-dasharray="8 8"/>`);
        parts.push(`<circle cx="${PX + 30}" cy="${cy}" r="30" fill="${C.panel2}" stroke="${C.accent}" stroke-width="3"/>`);
        parts.push(`<text x="${PX + 30}" y="${cy + 11}" font-family="${FONT}" font-size="30" font-weight="700" fill="${C.accent}" text-anchor="middle">${k + 1}</text>`);
      } else {
        parts.push(`<rect x="${PX + 2}" y="${cy - 26}" width="52" height="52" rx="12" fill="${C.panel2}" stroke="${C.accent}" stroke-width="3"/>`);
        parts.push(`<path d="M${PX + 15} ${cy + 1} L${PX + 24} ${cy + 11} L${PX + 43} ${cy - 12}" fill="none" stroke="${C.accent}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`);
      }
      parts.push(textLines(r.main, TX, y + 42, 34, 44, C.ink, 700));
      if (r.sub.length) parts.push(textLines(r.sub, TX, y + 42 + r.main.length * 44 + 8, 28, 38, C.soft));
      y += r.h + GAP;
    });
  }
  y += 26;
  parts.push(`<line x1="${PX}" y1="${y}" x2="${W - PX}" y2="${y}" stroke="${C.line}" stroke-width="2"/>`);
  y += 48;
  parts.push(`<text x="${PX}" y="${y}" font-family="${FONT}" font-size="20" font-weight="700" letter-spacing="4" fill="${C.ink}" fill-opacity="0.8">PGAK INSIGHTS</text>`);
  parts.push(`<text x="${W - PX}" y="${y}" font-family="${FONT}" font-size="20" fill="${C.faint}" text-anchor="end">pgak.co.in</text>`);
  const H = Math.ceil(y + 44);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${C.bg}"/>${parts.join("")}</svg>`;
  return { svg, H };
}

// A bare number in the first column ("7") means nothing without its header
// ("Days kept"), so it is drawn as "Days kept: 7".
function rowLabel(c, row) {
  const v = row[0] || "";
  return /^[\d.,]+$/.test(v.trim()) && c.header[0] ? `${c.header[0]}: ${v}` : v;
}

function altFor(c) {
  const lead = c.kind === "steps" ? "Step-by-step diagram" : c.kind === "checklist" ? "Checklist" : "Comparison";
  const bits = c.kind === "table" ? c.rows.map((r) => r[0]) : c.items.map((it, k) => (c.kind === "steps" ? `${k + 1}. ${it.main}` : it.main));
  let alt =
    c.kind === "table"
      ? `${lead}: ${c.section}. Columns: ${c.header.join(", ")}. Rows: ${bits.join("; ")}`
      : `${lead}: ${c.section}. ${bits.join(c.kind === "steps" ? " " : "; ")}`;
  alt = alt.replace(/[[\]]/g, "");
  if (alt.length > 300) alt = alt.slice(0, 300).replace(/\s+\S*$/, "");
  return alt.replace(/\s*[;,]\s*$/, "");
}

mkdirSync(FIG_DIR, { recursive: true });
const sharp = loadSharp();
const made = [];
for (const [k, c] of chosen.entries()) {
  const n = k + 1;
  const { svg, H } = draw(c);
  const out = join(FIG_DIR, `${slug}-${n}.webp`);
  await sharp(Buffer.from(svg)).webp({ quality: 90, smartSubsample: true }).toFile(out);
  made.push({ c, n, H, bytes: statSync(out).size, alt: altFor(c) });
}

// Insert bottom-up so earlier line numbers stay valid.
for (const m of [...made].reverse()) {
  const at = m.c.end + 1;
  const add = ["", `![${m.alt}](${figHref(m.n)})`];
  if ((lines[at] ?? "").trim() !== "") add.push("");
  lines.splice(at, 0, ...add);
}
writeFileSync(md, head + lines.join("\n"));
for (const m of made)
  console.log(`figure ${m.n}: ${m.c.kind} from "${m.c.section}" -> public${figHref(m.n)} (1080x${m.H}, ${Math.round(m.bytes / 1024)} KB)`);
console.log(`FIGURES_OK ${made.length}`);

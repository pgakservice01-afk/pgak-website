import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { Marked } from "marked";

/**
 * Insights (blog) loader — reads markdown files from content/insights/ at
 * build time. Posting a new blog = dropping a .md file in that folder and
 * pushing to main (see BLOGGING.md). No CMS, no database.
 *
 * Frontmatter contract:
 *   ---
 *   title: "Your DVR records the theft. It doesn't stop it."
 *   date: "2026-07-23"          # YYYY-MM-DD — controls ordering
 *   category: "Security Basics" # short label shown on the card
 *   excerpt: "One-or-two lines shown on cards and in search results."
 *   readTime: 4                 # minutes (optional; estimated if missing)
 *   ---
 */

const CONTENT_DIR = path.join(process.cwd(), "content", "insights");
/**
 * Drafts awaiting review: new articles, and refreshed versions of live ones
 * under the same slug. Production never reads this folder. Preview
 * deployments and local dev show drafts (with a banner and noindex) so the
 * owner can review them in place. Promoting a draft = moving its file up one
 * level, replacing the live version, and deleting `draft: true`.
 */
const DRAFT_DIR = path.join(CONTENT_DIR, "_drafts");


/**
 * Width and height of a WebP or PNG in /public, read from its file header, so
 * an image inside an article reserves its space before it loads (no layout
 * shift). Anything else, or a missing file, renders without dimensions.
 */
function publicImageSize(href: string): { width: number; height: number } | null {
  if (!href.startsWith("/") || href.includes("..")) return null;
  const b = Buffer.alloc(32);
  try {
    const fd = fs.openSync(path.join(process.cwd(), "public", href.split(/[?#]/)[0]), "r");
    try {
      fs.readSync(fd, b, 0, 32, 0);
    } finally {
      fs.closeSync(fd);
    }
  } catch {
    return null;
  }
  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
    const chunk = b.toString("ascii", 12, 16);
    if (chunk === "VP8X") return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
    if (chunk === "VP8 ") return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
    if (chunk === "VP8L") {
      const bits = b.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 };
    }
    return null;
  }
  if (b.readUInt32BE(0) === 0x89504e47) return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  return null;
}

const attr = (v: string) =>
  v.replace(/&(?!#?\w+;)/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * Article markdown renderer. Images in a post body (the in-article figures the
 * pipeline draws, see ops/seo-pipeline/bin/make_figure.mjs) get their real
 * width/height and load lazily, since they always sit below the cover.
 */
const md = new Marked({
  renderer: {
    image({ href, title, text }) {
      const size = publicImageSize(href);
      const dims = size ? ` width="${size.width}" height="${size.height}"` : "";
      const t = title ? ` title="${attr(title)}"` : "";
      return `<img src="${attr(href)}" alt="${attr(text)}"${t}${dims} loading="lazy" decoding="async">`;
    },
  },
});

export function showDrafts(): boolean {
  if (process.env.VERCEL_ENV === "production") return false;
  return (
    process.env.PGAK_SHOW_DRAFTS === "1" ||
    process.env.VERCEL_ENV === "preview" ||
    process.env.NODE_ENV === "development"
  );
}

function draftFiles(): string[] {
  if (!showDrafts() || !fs.existsSync(DRAFT_DIR)) return [];
  return fs.readdirSync(DRAFT_DIR).filter(isPostFile);
}

export type InsightFaq = { q: string; a: string };

export type InsightMeta = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  /** Real last-edit date (YYYY-MM-DD) — feeds sitemap lastmod + dateModified. */
  updated?: string;
  category: string;
  excerpt: string;
  /**
   * Search-result overrides. A headline that reads well above the article is
   * often too long for a SERP, where Google truncates around 60 characters for
   * the title and 155 for the snippet — so the H1 and the listing can differ.
   * Both are optional and fall back to `title` / `excerpt`.
   */
  metaTitle?: string;
  /**
   * Always populated by `toMeta`: the frontmatter value when the post sets
   * one, otherwise the excerpt clamped to a length Google will actually show.
   */
  metaDescription: string;
  readTime: number; // minutes
  /** Optional cover image, e.g. "/insights/my-post.jpg" in /public. */
  image?: string;
  /** Keep labelled illustrations fully visible rather than cropping the cover. */
  imageFit?: "contain";
  imageCaption?: string;
  /** Optional FAQ pairs — emitted as FAQPage JSON-LD; keep answers in the body too. */
  faqs?: InsightFaq[];
  /** Present only on unreviewed drafts, which production never loads. */
  draft?: boolean;
  /** Who must review before publication, and what is still unresolved. */
  reviewStatus?: string;
  /** A real, named reviewer — set only when the review has happened. */
  reviewer?: string;
};

export type Insight = InsightMeta & {
  /** Rendered HTML body */
  html: string;
};

function isPostFile(f: string) {
  return f.endsWith(".md") && !f.startsWith("_") && !f.startsWith("HOW");
}

export function getAllInsights(): InsightMeta[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  const bySlug = new Map<string, InsightMeta>();
  for (const file of fs.readdirSync(CONTENT_DIR).filter(isPostFile)) {
    const m = readMeta(file);
    bySlug.set(m.slug, m);
  }
  // A draft replaces the live version of the same slug, on preview only.
  for (const file of draftFiles()) {
    const m = readMeta(file, DRAFT_DIR);
    bySlug.set(m.slug, { ...m, draft: true });
  }
  return [...bySlug.values()].sort((a, b) => (a.date < b.date ? 1 : -1));
}

/**
 * Sibling links for a post, used to build a crawlable mesh between articles.
 *
 * Every post used to be reachable only from /insights. When Google declined to
 * index that one hub, all 40 articles became undiscoverable at once. The first
 * pick here is deliberately the *next* post in canonical order, wrapping at the
 * end: that alone forms a closed ring through every article, so a crawler that
 * reaches any single post can walk to all the others without /insights. The
 * remaining picks prefer the same category, then rotate through the rest so
 * inbound links spread evenly instead of piling onto the newest few posts.
 */
/**
 * Pinned "Keep reading" links: target article -> articles that should list it.
 *
 * 2 Dec 2026: Search Console showed these 17 articles as "Discovered -
 * currently not indexed" or unknown to Google; Google had never crawled them.
 * Each is pinned on two or three close-topic articles that Google already
 * indexes and shows (Search Console, 90 days to 2 Dec), at most two pins per
 * source. Pins only choose which titles appear in "Keep reading". Drop a
 * target once Search Console shows it indexed, and drop any slug that is
 * merged or deleted (a missing slug is skipped, never linked).
 */
const RELATED_PINS: Record<string, string[]> = {
  "anpr-number-plate-recognition-when-it-works": ["camera-resolution-vs-distance", "petrol-pump-security-cameras", "how-to-test-cctv-night-vision"],
  "cctv-blind-spots-where-thieves-look": ["where-to-place-cctv-cameras-for-ai-detection", "how-many-cameras-does-a-warehouse-need", "your-dvr-records-the-theft-it-doesnt-stop-it"],
  "cctv-video-loss-causes-how-to-trace": ["cctv-camera-offline-how-to-know", "poe-switch-cctv-camera-power-budget", "cctv-power-backup-checklist"],
  "cctv-workplace-privacy-india": ["who-can-view-cctv-footage-at-work", "is-ai-cctv-legal-in-india-dpdp-act", "cctv-signage-requirements-india"],
  "cold-storage-monitoring-cameras": ["best-ai-cctv-camera-for-warehouses-india", "cctv-camera-offline-how-to-know", "cctv-camera-tampering-detection"],
  "compare-ai-video-analytics-suppliers-india": ["ai-cctv-price-in-india-what-it-should-cost", "how-to-tell-if-cctv-camera-really-has-ai", "ai-nvr-vs-analytics-box-existing-ip-cameras"],
  "does-ai-work-with-tapo-imou-qubo-cameras": ["add-ai-to-existing-cctv-cameras", "does-ai-cctv-work-without-internet", "dvr-vs-nvr-which-do-you-have"],
  "download-cctv-footage-to-usb-keep-original": ["cctv-footage-legal-evidence-india", "review-cctv-footage-faster", "what-to-do-day-after-a-theft"],
  "housing-society-gate-management": ["your-dvr-records-the-theft-it-doesnt-stop-it", "who-can-view-cctv-footage-at-work", "what-to-do-day-after-a-theft"],
  "how-long-does-a-cctv-camera-last": ["cctv-total-cost-of-ownership-5-years", "reuse-existing-cctv-or-replace", "cctv-maintenance-checklist-for-business"],
  "nobody-can-watch-120-camera-feeds": ["ai-cctv-vs-normal-cctv", "ai-cctv-vs-security-guard-cost", "1000-alerts-only-one-is-real"],
  "restaurant-kitchen-attendance-hygiene": ["attendance-seasonal-peak-workforce", "shift-management-attendance-india", "night-shift-attendance-tracking"],
  "school-cctv-budget-what-to-ask-before-you-buy": ["ai-cctv-price-in-india-what-it-should-cost", "cctv-total-cost-of-ownership-5-years", "how-to-tell-if-cctv-camera-really-has-ai"],
  "textile-unit-security-attendance": ["attendance-system-for-contract-labour", "hotel-security-and-staff-attendance", "how-many-cctv-cameras-does-a-factory-need"],
  "top-ai-video-analytics-for-factories": ["how-many-cctv-cameras-does-a-factory-need", "best-ai-cctv-camera-for-warehouses-india", "ai-cctv-vs-security-guard-cost"],
  "what-to-check-before-buying-attendance-system": ["biometric-attendance-machine-price-in-india", "fingerprint-attendance-system-why-it-fails", "face-recognition-attendance-vs-biometric-machine"],
  "wireless-cctv-camera-night-vision-recorder-guide": ["how-to-test-cctv-night-vision", "dvr-vs-nvr-which-do-you-have", "view-cctv-camera-on-mobile-when-away"],
};

/** Source article -> pinned targets, inverted from RELATED_PINS. */
const PINS_BY_SOURCE: Record<string, string[]> = {};
for (const [target, sources] of Object.entries(RELATED_PINS)) {
  for (const s of sources) (PINS_BY_SOURCE[s] ||= []).push(target);
}

export function getRelatedInsights(slug: string, limit = 4): InsightMeta[] {
  const all = getAllInsights();
  const i = all.findIndex((p) => p.slug === slug);
  if (i === -1 || all.length < 2) return [];

  const picked: InsightMeta[] = [];
  const seen = new Set([slug]);
  const take = (p: InsightMeta) => {
    if (seen.has(p.slug) || picked.length >= limit) return;
    picked.push(p);
    seen.add(p.slug);
  };

  // 0. Pinned links (see RELATED_PINS), skipping any that no longer exist.
  for (const t of PINS_BY_SOURCE[slug] || []) {
    const p = all.find((x) => x.slug === t);
    if (p) take(p);
  }

  // 1. The ring link — guarantees every post has at least one inbound sibling.
  take(all[(i + 1) % all.length]);

  // 2. Same category, scanning outward from this post so neighbours differ.
  for (let n = 1; n < all.length; n++) {
    const p = all[(i + n) % all.length];
    if (p.category === all[i].category) take(p);
  }

  // 3. Top up, continuing the rotation rather than always taking the newest.
  for (let n = 2; n < all.length; n++) take(all[(i + n) % all.length]);

  return picked;
}

export function getInsight(slug: string): Insight | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const draft = showDrafts() ? path.join(DRAFT_DIR, `${slug}.md`) : "";
  const live = path.join(CONTENT_DIR, `${slug}.md`);
  const file = draft && fs.existsSync(draft) ? draft : live;
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  const html = md.parse(content, { async: false }) as string;
  const meta = toMeta(slug, data, content);
  return { ...meta, ...(file === draft ? { draft: true } : {}), html };
}

function readMeta(file: string, dir = CONTENT_DIR): InsightMeta {
  const raw = fs.readFileSync(path.join(dir, file), "utf8");
  const { data, content } = matter(raw);
  return toMeta(file.replace(/\.md$/, ""), data, content);
}

/**
 * A post is live the moment it ships, so it can never legitimately carry a
 * date in the future. The publishing routine has forward-dated batches before
 * (15 posts committed on 1 Sep were dated 3–9 Sep), and Google discards a
 * future lastmod outright — costing exactly the pages that most need the
 * freshness signal. Clamp at build time so the bug cannot reach the sitemap
 * or the Article schema again.
 */
function clampToToday(iso: string): string {
  const today = new Date().toISOString().slice(0, 10);
  return iso > today ? today : iso;
}

/**
 * Google renders roughly 155–160 characters of a description and drops the
 * rest, so anything longer is a snippet the author never got to write. The
 * `excerpt` is written for the article card, where length is free — when a
 * post ships without an explicit `metaDescription`, that card text is what
 * lands in the search result, and the daily publishing routine has shipped
 * 180–210 character excerpts. Clamp on the way out, at a sentence boundary
 * where one fits and a word boundary otherwise, so no snippet is ever cut
 * mid-word.
 */
const META_DESCRIPTION_MAX = 155;

function clampDescription(text: string): string {
  const clean = text.trim().replace(/\s+/g, " ");
  if (clean.length <= META_DESCRIPTION_MAX) return clean;

  const window = clean.slice(0, META_DESCRIPTION_MAX + 1);
  const sentenceEnd = Math.max(
    window.lastIndexOf(". "),
    window.lastIndexOf("? "),
    window.lastIndexOf("! ")
  );
  // Only cut at a sentence if enough of the description survives to be useful.
  if (sentenceEnd >= 80) return window.slice(0, sentenceEnd + 1);

  const wordEnd = window.lastIndexOf(" ");
  const body = window.slice(0, wordEnd > 0 ? wordEnd : META_DESCRIPTION_MAX);
  return `${body.replace(/[\s,;:—–-]+$/, "")}…`;
}

function toMeta(
  slug: string,
  data: Record<string, unknown>,
  content: string
): InsightMeta {
  const words = content.trim().split(/\s+/).length;
  return {
    slug,
    title: String(data.title ?? slug),
    date: clampToToday(String(data.date ?? "1970-01-01")),
    category: String(data.category ?? "Insights"),
    excerpt: String(data.excerpt ?? content.trim().slice(0, 160)),
    metaTitle: data.metaTitle ? String(data.metaTitle) : undefined,
    metaDescription: clampDescription(
      String(data.metaDescription ?? data.excerpt ?? content.trim())
    ),
    readTime: Number(data.readTime) || Math.max(1, Math.round(words / 220)),
    image: data.image ? String(data.image) : undefined,
    imageFit: data.imageFit === "contain" ? "contain" : undefined,
    imageCaption: data.imageCaption ? String(data.imageCaption) : undefined,
    updated: data.updated ? clampToToday(String(data.updated)) : undefined,
    reviewStatus: data.reviewStatus ? String(data.reviewStatus) : undefined,
    reviewer: data.reviewer ? String(data.reviewer) : undefined,
    faqs: Array.isArray(data.faqs)
      ? (data.faqs as Record<string, unknown>[]).map((f) => ({
          q: String(f.q ?? ""),
          a: String(f.a ?? ""),
        }))
      : undefined,
  };
}

export function formatDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

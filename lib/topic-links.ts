import { CALCULATORS } from "@/lib/calc/registry";
import { EXPLORER_FEATURES } from "@/lib/feature-explorer";
import { getSolution } from "@/lib/solutions";
import { getTerm } from "@/lib/glossary";

/**
 * "Tools and guides on this topic": up to three links from an article or a
 * solution page to the calculators, feature guides and solution pages that
 * cover the same ground.
 *
 * Why (2 Dec 2026): Search Console listed these pages as "Discovered -
 * currently not indexed" or unknown to Google, and most of them were linked
 * only from their hub page and from each other. Articles and solution pages
 * are the pages Google already crawls, so a topical link from them is how the
 * crawler reaches the tools.
 *
 * Labels come from the calculator registry, the feature explorer and the
 * solutions list, so renaming a page there renames its link here. Only the
 * keywords live in this file. Keep them specific: a keyword that matches
 * everything ("cctv", "camera", "security") puts the same link on every page.
 */

type Target = { href: string; keywords: string[]; label?: string };

const TARGETS: Target[] = [
  // Calculators
  { href: "/calculators/false-alarm-cost", keywords: ["false alarm", "false alert", "nuisance alert", "alerts only one", "alert fatigue"] },
  { href: "/calculators/investigation-time", keywords: ["investigation", "review footage", "footage faster", "after a theft", "search footage", "find footage"] },
  { href: "/calculators/retrofit-vs-replacement", keywords: ["retrofit", "reuse existing", "existing cctv", "existing cameras", "upgrade", "how long", "total cost of ownership"] },
  { href: "/calculators/attendance-admin-time", keywords: ["payroll", "overtime", "late mark", "muster", "attendance register", "manual attendance", "attendance records", "admin time"] },
  { href: "/calculators/multi-site-travel", keywords: ["multi site", "multi-site", "branches", "remote monitoring", "several sites", "chain of"] },
  { href: "/calculators/anpr-gate-time", keywords: ["anpr", "number plate", "number-plate", "vehicle entry", "gate log", "parking"] },
  { href: "/calculators/retail-contribution", keywords: ["retail", "showroom", "conversion rate", "sales conversion"] },
  { href: "/calculators/shrinkage-reduction", keywords: ["shrinkage", "pilferage", "stock loss", "inventory loss", "jewellery", "theft"] },
  { href: "/calculators/electricity-cost", keywords: ["power backup", "electricity", "solar", "power budget", "running cost", "subscription"] },
  // 25 Dec 2026: safety-rate searches (trir, ltifr, dart rate) from the Semrush US gap.
  { href: "/calculators/safety-incident-rate", keywords: ["trir", "ltifr", "incident rate", "injury rate", "lost time injury", "lost time injuries", "dart rate", "safety kpi", "lagging indicator"] },

  // Feature guides
  { href: "/features/guides/abandoned-object", keywords: ["abandoned", "unattended", "left behind", "removed object", "lobby", "hospital", "mall"] },
  { href: "/features/guides/edge-ai", keywords: ["edge", "without internet", "offline", "on-premise", "on premise", "analytics box", "ai nvr", "bandwidth"] },
  { href: "/features/guides/event-summaries", keywords: ["summary", "summaries", "overnight", "triage", "review cctv footage"] },
  { href: "/features/guides/loitering", keywords: ["loiter", "dwell", "after closing", "after hours", "lingering"] },
  { href: "/features/guides/low-light-ai", keywords: ["night vision", "low light", "low-light", "dark"] },
  { href: "/features/guides/number-plates", keywords: ["anpr", "number plate", "number-plate", "vehicle", "petrol pump"] },
  { href: "/features/guides/object-classification", keywords: ["false alarm", "intruder", "intrusion", "person detection", "vehicle detection", "really has ai"] },
  { href: "/features/guides/onsite-learning", keywords: ["custom detection", "train the model", "specific object", "forklift", "on-site learning"] },
  { href: "/features/guides/onvif-integration", keywords: ["onvif", "rtsp", "mixed brands", "compatible", "compatibility", "tapo", "imou", "qubo", "hikvision", "dahua", "cp plus", "dvr", "nvr", "vms"] },
  { href: "/features/guides/people-counting", keywords: ["people counting", "footfall", "occupancy", "headcount", "visitor count", "mall", "showroom"] },
  { href: "/features/guides/privacy-masking", keywords: ["privacy", "dpdp", "consent", "masking", "who can view", "data protection"] },
  { href: "/features/guides/ptz-tracking", keywords: ["ptz", "auto-tracking", "auto tracking", "construction site", "open yard"] },
  { href: "/features/guides/queue-analytics", keywords: ["queue", "crowd", "congestion", "billing counter", "shift change", "canteen"] },
  { href: "/features/guides/scene-change", keywords: ["tamper", "tampering", "camera offline", "video loss", "camera moved", "blocked camera", "cold storage"] },
  { href: "/features/guides/smoke-flame", keywords: ["fire", "smoke", "flame", "hot work", "flammable", "industrial"] },
  { href: "/features/guides/sound-classification", keywords: ["audio", "sound", "glass break", "microphone"] },
  { href: "/features/guides/tailgating", keywords: ["tailgating", "access control", "turnstile", "visitor entry", "restricted area"] },
  { href: "/features/guides/two-way-audio", keywords: ["two-way audio", "speaker", "talk down", "voice deterrence", "announce", "housing society"] },
  { href: "/features/guides/virtual-perimeter", keywords: ["perimeter", "intrusion", "intruder", "boundary", "fence", "trespass", "blind spot"] },
  { href: "/features/guides/weapon-detection", keywords: ["weapon", "violence", "threats before", "armed"] },

  // Resource pages (labelled here: they are not in a registry)
  { href: "/resources/storage-bandwidth", label: "CCTV storage and bandwidth worksheet", keywords: ["storage", "retention", "bandwidth", "how many days", "hard disk", "hdd", "recording days"] },
  { href: "/resources/warehouse-safety-checklist", label: "Warehouse and forklift safety checklist", keywords: ["warehouse safety", "forklift safety", "safety checklist", "safety audit", "pre-use check", "loading dock", "racking"] },

  // Solution pages that are not indexed yet
  { href: "/desk-tracking", keywords: ["desk", "hot desk", "office occupancy", "workspace utilisation", "office"] },
  { href: "/anpr-number-plate-recognition", keywords: ["anpr", "number plate", "number-plate", "vehicle entry", "gate log"] },
  { href: "/ppe-kit-detection", keywords: ["ppe", "helmet", "hard hat", "safety vest", "hi-vis", "gloves"] },

  // Glossary term pages (24 Dec 2026). Most were linked only from the glossary
  // hub; safety, dispatch and quality articles are the pages that use these
  // words, so they carry the link. Labels come from lib/glossary.ts.
  { href: "/glossary/hira", keywords: ["hira", "risk assessment", "hazard identification", "hazards"] },
  { href: "/glossary/hierarchy-of-controls", keywords: ["hierarchy of controls", "engineering controls", "hazards"] },
  { href: "/glossary/job-safety-analysis-jsa", keywords: ["job safety analysis", "jsa", "jha", "method statement"] },
  { href: "/glossary/confined-space", keywords: ["confined space"] },
  { href: "/glossary/work-at-height", keywords: ["work at height", "working at height", "fall from height", "scaffold"] },
  { href: "/glossary/personal-protective-equipment-ppe", keywords: ["ppe", "safety helmet", "hard hat", "safety vest", "safety shoes"] },
  { href: "/glossary/safety-helmet-colour-code", keywords: ["helmet colour", "helmet color", "hard hat colour", "hard hat color"] },
  { href: "/glossary/ehs-hse", keywords: ["ehs", "hse", "safety officer", "safety team", "safety manager"] },
  { href: "/glossary/unsafe-act-unsafe-condition", keywords: ["unsafe act", "unsafe condition", "unsafe behaviour", "unsafe behavior"] },
  { href: "/glossary/behaviour-based-safety-bbs", keywords: ["behaviour based safety", "behavior based safety", "safety observation"] },
  { href: "/glossary/material-handling-equipment-mhe", keywords: ["material handling", "forklift", "pallet truck", "reach truck", "stacker"] },
  { href: "/glossary/pilferage", keywords: ["pilferage", "stock loss", "inventory loss"] },
  { href: "/glossary/otif-on-time-in-full", keywords: ["otif", "on-time delivery", "dispatch", "loading bay"] },
  { href: "/glossary/aql-acceptable-quality-limit", keywords: ["aql", "defect", "quality inspection", "sampling"] },
  { href: "/glossary/footfall", keywords: ["footfall"] },
  { href: "/glossary/ptz-camera", keywords: ["ptz"] },
  // Batch 3 (25 Dec 2026).
  { href: "/glossary/muster-point-assembly-point", keywords: ["muster point", "assembly point", "evacuation", "fire drill", "emergency headcount"] },
  { href: "/glossary/high-visibility-clothing-hi-vis", keywords: ["hi-vis", "hi vis", "high visibility", "high-visibility", "reflective vest"] },
  { href: "/glossary/intelligent-video-analytics-iva", keywords: ["intelligent video analytics", "video content analysis"] },
];

export type TopicLink = { href: string; label: string; kind: "Calculator" | "Feature guide" | "Solution" | "Worksheet" | "Glossary" };

function describe(href: string, label?: string): TopicLink | null {
  if (label) return { href, label, kind: "Worksheet" };
  if (href.startsWith("/calculators/")) {
    const c = CALCULATORS.find((x) => x.path === href && x.status === "live");
    return c ? { href, label: c.title, kind: "Calculator" } : null;
  }
  if (href.startsWith("/glossary/")) {
    const t = getTerm(href.slice("/glossary/".length));
    return t?.page ? { href, label: t.term, kind: "Glossary" } : null;
  }
  if (href.startsWith("/features/guides/")) {
    const f = EXPLORER_FEATURES.find((x) => `/features/guides/${x.slug}` === href);
    return f ? { href, label: f.tag, kind: "Feature guide" } : null;
  }
  const s = getSolution(href.slice(1));
  return s ? { href, label: s.navLabel, kind: "Solution" } : null;
}

/** Stable small number from a string, to break ties differently per page. */
function seed(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/**
 * Up to `limit` links whose keywords appear in `text` (a page's slug, title,
 * category and summary). `selfPath` is never linked to itself. Ties are broken
 * per page, so pages with similar topics do not all point at the same target.
 */
export function topicLinksFor(text: string, selfPath: string, limit = 3): TopicLink[] {
  const hay = ` ${text.toLowerCase().replace(/[-_/]+/g, " ")} `;
  // Whole words, with an optional plural: "store" must not match "storage".
  const has = (k: string) =>
    new RegExp(`\\b${k.replace(/-/g, " ").replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(s|es)?\\b`).test(hay);
  const scored = TARGETS.filter((t) => t.href !== selfPath)
    .map((t) => ({
      t,
      score: new Set(t.keywords.filter(has)).size,
      tie: seed(selfPath + t.href),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.tie - b.tie);
  const out: TopicLink[] = [];
  for (const { t } of scored) {
    const d = describe(t.href, t.label);
    if (d) out.push(d);
    if (out.length >= limit) break;
  }
  return out;
}

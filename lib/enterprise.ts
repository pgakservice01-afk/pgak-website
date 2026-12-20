/**
 * Ai Alerto enterprise pages: content for /ai-video-analytics, its five
 * solution pages, /enterprise-assessment and /partner-program, rendered by
 * components/enterprise/EnterprisePage.tsx.
 *
 * Owner's decisions (17 Dec 2026), which this copy must keep to:
 *   - Enterprise-only, high-ticket buyers. Sell lower security spend and
 *     better protection, not "AI technology". Buyers: security heads and CFOs.
 *   - Path: free security cost assessment → paid pilot at ONE location →
 *     contract across the customer's sites. Priced per location per year plus
 *     a one-time implementation fee. No figures on the site (not approved).
 *   - No video management system (VMS) offer. Ai Alerto is an analytics layer
 *     that works alongside the customer's recorders and VMS.
 *   - Five solutions: Dispatch, Safety, Security, Productivity, Quality.
 *     Demonstrable today (owner): PPE, intrusion / restricted areas, people
 *     counting, ANPR, dispatch, forklift safety. Quality is a pilot programme.
 *   - Global audience, India pilots first. /ai-video-analytics and
 *     /partner-program are the India Google Ads landing pages.
 *   - Partner programme (18 Dec 2026): written for system integrators serving
 *     enterprises. Four tiers, no exclusive territories. Commission, margins
 *     and other money terms are NOT mentioned on the site; the owner discusses
 *     them in meetings.
 *
 * Evidence rules (lib/b2b/claims.ts, lib/proof/projects.ts): a recording is
 * shown only from an approved proof project, with its own conditions and
 * limits. Functions with no recording on file are offered as a live
 * demonstration, never as proven. No accuracy, savings, uptime or customer
 * results are stated anywhere on these pages.
 */

export type EntCard = { title: string; body: string; href?: string; linkText?: string };
export type EntFaq = { q: string; a: string };
export type EntBlock =
  | { type: "cards"; id: string; heading: string; lede?: string; cols?: 2 | 3 | 4; numbered?: boolean; tint?: boolean; items: EntCard[] }
  | { type: "steps"; id: string; heading: string; lede?: string; tint?: boolean; items: { title: string; body: string }[] }
  | { type: "table"; id: string; heading: string; lede?: string; headers: string[]; rows: string[][]; note?: string; tint?: boolean }
  | { type: "text"; id: string; heading: string; paragraphs: string[]; links?: { href: string; text: string }[]; tint?: boolean }
  /** Approved recordings, by lib/proof/projects.ts id, with their own conditions. */
  | { type: "proof"; id: string; heading: string; lede?: string; projectIds: string[]; note?: string; tint?: boolean }
  /** The five solution tiles. `exclude` hides the current page's own tile. */
  | { type: "solutions"; id: string; heading: string; lede?: string; exclude?: string; tint?: boolean }
  | { type: "tiers"; id: string; heading: string; lede?: string; items: { name: string; forWho: string; gets: string[] }[]; note: string; tint?: boolean };

export type EntFormSpec = {
  variant: "enterprise" | "partner";
  /** Existing GA4 form names: demo_request, enterprise_assessment, partner_request. */
  formName: string;
  heading: string;
  lede: string;
  submitLabel: string;
  /** Solution slug, preselected and sent to GA4 as product_interest. */
  interest?: string;
};

export type EntPageData = {
  path: string;
  /** <title>: 50–60 characters. */
  metaTitle: string;
  /** Meta description: 155 characters or fewer. */
  description: string;
  keywords: string[];
  breadcrumb: string;
  parent?: { name: string; path: string };
  serviceName: string;
  serviceType: string;
  audience: string;
  eyebrow: string;
  /** The one H1: under 70 characters. */
  h1: string;
  lede: string;
  trustline: string;
  primary: string;
  secondary?: { label: string; href: string };
  blocks: EntBlock[];
  faqs: EntFaq[];
  form: EntFormSpec;
  related: { href: string; text: string }[];
};

export const ENT_HUB = "/ai-video-analytics";
export const ENT_ASSESSMENT = "/enterprise-assessment";
export const ENT_PARTNERS = "/partner-program";

/* ─────────────────────────────────────────────────────────── solutions */

export { SOLUTIONS, type Solution } from "./enterprise-solutions";
import { SOLUTIONS, type Solution } from "./enterprise-solutions";

export const solutionPath = (slug: Solution["slug"]) => `${ENT_HUB}/${slug}`;

/* ────────────────────────────────────────────────────────── shared copy */

const TRUSTLINE_INDIA =
  "Works alongside your existing cameras and recorders · on-site pilots across India · remote assessment for sites abroad";
const TRUSTLINE_GLOBAL =
  "Works alongside your existing cameras and recorders · pilots start at one location · priced per location per year";

/** Assessment → paid pilot → rollout. The engagement every page describes. */
const PATH_STEPS = [
  {
    title: "Free security cost assessment",
    body: "We record what security costs you today (guarding, control-room review, incidents and losses) and check what your existing cameras can support.",
  },
  {
    title: "Paid pilot at one location",
    body: "One site, the events that matter most, and acceptance tests agreed in writing before we start. The pilot report compares results against the baseline.",
  },
  {
    title: "Rollout across your sites",
    body: "If the pilot meets its acceptance tests, the same setup is extended site by site, priced per location per year plus a one-time implementation fee.",
  },
];

/** For security heads, IT and finance: the questions each of them asks. */
export const TRUST_CARDS: EntCard[] = [
  {
    title: "Built on what you have",
    body: "Compatible cameras are confirmed one by one from their video streams (RTSP / ONVIF). Your recorders and VMS keep recording; Ai Alerto adds the analytics. No rip-and-replace.",
    href: "/platform/compatibility",
    linkText: "How compatibility is checked",
  },
  {
    title: "Data and privacy agreed first",
    body: "Where processing runs, what leaves the site, who receives alerts and how long anything is kept are written down and signed off by your IT team before the pilot.",
    href: "/platform/deployment",
    linkText: "Deployment requirements",
  },
  {
    title: "Numbers your CFO can check",
    body: "The baseline is recorded before the pilot and the pilot report measures against it. No savings figure is promised in advance, because it depends on your sites.",
    href: "/roi-calculator",
    linkText: "Cost and benefit calculator",
  },
];

const PROOF_NOTE_DEMO =
  "Intrusion, people counting, forklift proximity and dispatch checks are demonstrated live on a call or on footage from your own cameras; their recordings will be published here once approved.";

const COMMON_FAQS: EntFaq[] = [
  {
    q: "Do we need new cameras?",
    a: "Usually not for security and dispatch use. Each camera's stream, position and lighting are checked in the assessment, and the report says plainly which views can support which events and where a camera would need to move or be added.",
  },
  {
    q: "Does Ai Alerto replace our VMS or recorders?",
    a: "No. Ai Alerto is an analytics layer. Your NVRs and VMS keep recording, playback and retention; Ai Alerto reads compatible video streams and sends events to the people and systems you choose.",
  },
  {
    q: "How accurate is it?",
    a: "Accuracy depends on camera position, lighting and the event, so we do not quote a general figure. Each pilot sets acceptance tests for the events chosen, including missed and false alerts, and reports against them.",
  },
  {
    q: "How is it priced?",
    a: "The assessment is free. The pilot at one location is paid and quoted after the assessment. A rollout is priced per location per year plus a one-time implementation fee.",
  },
  {
    q: "Which countries do you work in?",
    a: "Pilots are delivered on site across India first. Enterprises in the USA, the UAE, the UK and Germany can start with a remote assessment; on-site work outside India is scoped case by case.",
  },
];

/* ───────────────────────────────────────────────────────────────── hub */

const HUB: EntPageData = {
  path: ENT_HUB,
  metaTitle: "AI Video Analytics Solutions for Enterprises | Ai Alerto",
  description:
    "Ai Alerto adds AI video analytics to the CCTV your sites already have: dispatch, safety, security, productivity and quality. Start with a free assessment.",
  keywords: [
    "video analytics solutions",
    "AI video analytics",
    "AI video analytics software",
    "AI CCTV analytics",
    "industrial video analytics",
    "enterprise video analytics",
    "AI CCTV monitoring software",
    "PPE detection software",
  ],
  breadcrumb: "AI video analytics",
  serviceName: "Ai Alerto AI video analytics for enterprises",
  serviceType: "AI video analytics",
  audience: "Security, safety, operations and finance leaders at multi-site enterprises",
  eyebrow: "Ai Alerto for enterprises",
  h1: "Turn CCTV video into actionable intelligence",
  lede: "Ai Alerto adds AI video analytics to the cameras your sites already run, so security, safety and operations teams act on events instead of hours of footage. Lower security spend and better protection, proved at one site before you commit to more.",
  trustline: TRUSTLINE_INDIA,
  primary: "Request an AI demonstration",
  secondary: { label: "Get a free security cost assessment", href: ENT_ASSESSMENT },
  blocks: [
    {
      type: "cards",
      id: "why",
      heading: "Your CCTV is watching. Who is understanding?",
      lede: "Most enterprises already pay for cameras, recorders, guards and a control room. The footage is there; the attention is not.",
      items: [
        {
          title: "Spend less on watching",
          body: "Guards and operators review events that matter instead of screens that rarely change. What that is worth at your sites is measured in the pilot.",
        },
        {
          title: "Protect more with the same cameras",
          body: "Restricted areas, gates, docks and shop floors are watched after hours and between patrols, on cameras you already own.",
        },
        {
          title: "Prove it before you scale",
          body: "Every engagement starts with one paid pilot site and acceptance tests agreed in writing. Rollout follows results, not a slide.",
        },
      ],
    },
    {
      type: "solutions",
      id: "solutions",
      heading: "Five solutions, one platform",
      lede: "Start with the problem that costs you most. Four run on the cameras you already have; AI Quality usually needs its own camera at the line.",
      tint: true,
    },
    {
      type: "proof",
      id: "proof",
      heading: "Our own recordings, with their limits",
      lede: "Not a rendering and not a stock library. Each clip comes with the conditions it was recorded under and what it does not prove.",
      projectIds: ["ppe-assembly-line", "dock-count", "hot-work-flammable"],
      note: PROOF_NOTE_DEMO,
    },
    {
      type: "table",
      id: "industries",
      heading: "Where enterprises start",
      tint: true,
      headers: ["Industry", "What it costs today", "Where to start"],
      rows: [
        ["Manufacturing", "Safety incidents, PPE breaches, after-hours access to stores", "AI Safety and AI Security"],
        ["Logistics and warehousing", "Wrong or short shipments, dock theft, slow loading", "AI Dispatch"],
        ["Healthcare", "Restricted areas, after-hours access, incident review time", "AI Security"],
        ["Commercial real estate, IT parks and malls", "Guarding across many buildings, vehicle movements", "AI Security with ANPR"],
        ["Data centres and critical sites", "Perimeter and access events that must be evidenced", "AI Security"],
      ],
    },
    {
      type: "steps",
      id: "path",
      heading: "How an engagement works",
      lede: "Three steps, and you can stop after any of them.",
      items: PATH_STEPS,
    },
    {
      type: "cards",
      id: "trust",
      heading: "Built for security leaders. Checked by IT and finance.",
      tint: true,
      items: TRUST_CARDS,
    },
  ],
  faqs: [
    ...COMMON_FAQS,
    {
      q: "How do you handle employee privacy?",
      a: "Safety and productivity analytics look at areas and processes, not individual performance. Who can see what, and how long anything is kept, is agreed with you before the pilot and checked against the law where the site is.",
    },
  ],
  form: {
    variant: "enterprise",
    formName: "demo_request",
    heading: "Request an AI demonstration",
    lede: "Tell us about your sites and the problem you want to solve. We will arrange a demonstration on the use case that matters to you.",
    submitLabel: "Request a demonstration",
  },
  related: [
    { href: ENT_ASSESSMENT, text: "Free security cost assessment" },
    { href: "/calculators", text: "Storage, bandwidth and cost calculators" },
    { href: "/resources/evidence", text: "All recorded demonstrations" },
    { href: "/what-is-ai-video-analytics", text: "What is AI video analytics? A complete guide" },
    { href: ENT_PARTNERS, text: "Partner programme for integrators" },
  ],
};

/* ─────────────────────────────────────────────────────── solution pages */

function solutionPage(
  s: Solution,
  p: Omit<EntPageData, "path" | "breadcrumb" | "parent" | "serviceType" | "audience" | "trustline" | "primary" | "secondary" | "form" | "related"> & {
    audience?: string;
    formLede: string;
    /** Existing deep pages on the same subject, kept one click away. */
    moreRelated?: { href: string; text: string }[];
  },
): EntPageData {
  const pilot = s.status === "pilot";
  return {
    ...p,
    path: solutionPath(s.slug),
    breadcrumb: s.name,
    parent: { name: "AI video analytics", path: ENT_HUB },
    serviceType: "AI video analytics",
    audience: p.audience ?? "Security, safety, operations and finance leaders at multi-site enterprises",
    trustline: TRUSTLINE_GLOBAL,
    primary: pilot ? "Apply for the pilot programme" : "Book a demonstration",
    secondary: { label: "Free security cost assessment", href: ENT_ASSESSMENT },
    blocks: [
      ...p.blocks,
      { type: "steps", id: "path", heading: "From first call to every site", items: PATH_STEPS, tint: p.blocks.length % 2 === 0 },
      { type: "solutions", id: "more", heading: "The other four solutions", exclude: s.slug, tint: p.blocks.length % 2 === 1 },
    ],
    form: {
      variant: "enterprise",
      formName: "demo_request",
      heading: pilot ? `Apply for the ${s.name} pilot programme` : `Book an ${s.name} demonstration`,
      lede: p.formLede,
      submitLabel: pilot ? "Apply for the pilot" : "Book a demonstration",
      interest: s.slug,
    },
    related: [
      { href: ENT_HUB, text: "All five Ai Alerto solutions" },
      { href: ENT_ASSESSMENT, text: "Free security cost assessment" },
      ...(p.moreRelated ?? []),
    ],
  };
}

const sol = (slug: Solution["slug"]) => SOLUTIONS.find((s) => s.slug === slug)!;

const DISPATCH = solutionPage(sol("dispatch"), {
  metaTitle: "AI Dispatch: Loading Bay Video Analytics | Ai Alerto",
  description:
    "Ai Alerto AI Dispatch watches loading bays on your existing CCTV: items counted across a line, vehicle time at the bay and after-hours dock activity.",
  keywords: ["loading bay video analytics", "dock monitoring AI", "warehouse dispatch CCTV", "AI CCTV for logistics", "shipment verification camera"],
  serviceName: "Ai Alerto AI Dispatch",
  audience: "Logistics, warehousing and manufacturing dispatch teams",
  eyebrow: "AI Dispatch",
  h1: "Fewer wrong shipments, less dock theft, faster loading",
  lede: "Loading bays decide whether the right goods leave on time. AI Dispatch watches them on the cameras you already have and gives your team counts, times and exceptions to act on, instead of footage to search after a complaint.",
  blocks: [
    {
      type: "cards",
      id: "what",
      heading: "What AI Dispatch watches",
      cols: 2,
      items: [
        { title: "Items counted across a line", body: "A known item type (sacks, cartons, crates) counted as it crosses a line at the bay, so your team can compare it with the dispatch note." },
        { title: "Vehicle time at the bay", body: "How long each vehicle stands at a bay, and which bays sit idle, so loading delays show up as numbers rather than excuses." },
        { title: "Activity outside agreed hours", body: "People or vehicles at a dock when it should be closed, sent to the security team as an alert with the clip." },
        { title: "Vehicles in and out at the gate", body: "Number-plate records at the gate give a searchable log of which vehicle was at the site and when." },
      ],
    },
    {
      type: "proof",
      id: "proof",
      heading: "Recorded at a real loading bay",
      tint: true,
      projectIds: ["dock-count"],
      note: "Dock-activity and bay-time checks are demonstrated live on a call or on footage from your own cameras.",
    },
    {
      type: "text",
      id: "limits",
      heading: "What it is, and what it is not",
      paragraphs: [
        "AI Dispatch counts and times what a camera can see. It is not an inventory system and does not reconcile against your ledger or warehouse management system by itself. How counts are compared with dispatch documents is agreed in the pilot.",
        "Which bays, item types and hours are covered depends on the camera view and lighting at each bay, which is why the assessment comes first.",
      ],
    },
  ],
  faqs: [
    { q: "Can it tell us a shipment is wrong?", a: "It gives a count of a known item type crossing a line. Your team compares that with the dispatch note; a mismatch becomes an exception to check. Matching against your systems directly is scoped in the pilot." },
    { q: "Will it work at night?", a: "That depends on the lighting at each bay. The assessment checks night views, and the pilot tests the hours you actually load." },
    ...COMMON_FAQS.slice(0, 3),
  ],
  moreRelated: [
    { href: "/ai-cctv-for-warehouses", text: "AI CCTV for warehouses" },
    { href: "/anpr-number-plate-recognition", text: "Number-plate recognition at gates" },
  ],
  formLede: "Tell us how many sites and loading bays you run and what goes wrong most often. We will show AI Dispatch on that problem.",
});

const SAFETY = solutionPage(sol("safety"), {
  metaTitle: "Forklift Safety and PPE Video Analytics | Ai Alerto",
  description:
    "Ai Alerto AI Safety flags people too close to forklifts, missing PPE and machine-zone entry on your existing CCTV, for a supervisor to act on.",
  keywords: ["forklift safety", "forklift proximity warning system", "PPE detection software", "forklift safety AI camera", "industrial safety monitoring AI", "helmet detection camera software", "workplace safety video analytics"],
  serviceName: "Ai Alerto AI Safety",
  audience: "Plant heads, EHS and safety managers in manufacturing and warehousing",
  eyebrow: "AI Safety",
  h1: "Catch forklift risks and PPE breaches before they become injuries",
  lede: "Most near misses happen when nobody is watching the camera that saw them. AI Safety flags them as they happen, for a supervisor to act on, and keeps a record your EHS team can learn from.",
  blocks: [
    {
      type: "cards",
      id: "what",
      heading: "What AI Safety watches",
      cols: 2,
      items: [
        { title: "People near moving forklifts", body: "A person inside an agreed distance of a moving forklift in shared aisles and docks." },
        { title: "Missing PPE", body: "Gloves, helmets, vests and other kit, class by class. Which classes apply at your site is confirmed in the assessment." },
        { title: "Entry into machine zones", body: "People inside marked zones around machines, presses or robotic cells during operation." },
        { title: "Hot work beside flammable storage", body: "Grinding or welding in the same frame as flammable material, for a safety officer to check." },
      ],
    },
    {
      type: "proof",
      id: "proof",
      heading: "Recorded on a line camera and in our test setup",
      tint: true,
      projectIds: ["ppe-assembly-line", "hot-work-flammable"],
      note: "Forklift-proximity alerts are demonstrated live on a call or on footage from your own cameras.",
    },
    {
      type: "text",
      id: "limits",
      heading: "A supervisor's tool, not an automatic judge",
      paragraphs: [
        "Every detection carries a confidence figure, and low ones are shown rather than hidden: they are for a person to check. AI Safety does not discipline anyone and does not replace your permit-to-work or guarding.",
        "The analytics look at areas and processes, not individual performance. Who can see alerts and how long clips are kept is agreed before the pilot.",
      ],
    },
  ],
  faqs: [
    { q: "Which PPE can it detect?", a: "It is checked class by class. Gloves are recorded on our own line footage; helmets, vests and other kit are tested on your cameras before anything is quoted." },
    { q: "Does it stop the forklift?", a: "No. It alerts people. Connecting to a siren, light or other on-site device is scoped in the pilot if you need it." },
    ...COMMON_FAQS.slice(0, 3),
  ],
  moreRelated: [
    { href: "/ppe-kit-detection", text: "PPE kit detection" },
    { href: "/industrial-cctv", text: "Industrial CCTV analytics" },
    { href: "/glossary/near-miss", text: "What is a near miss?" },
    { href: "/glossary/line-of-fire", text: "Line of fire, explained" },
  ],
  formLede: "Tell us about your plants or warehouses and the safety risk you worry about most. We will demonstrate AI Safety on it.",
});

const SECURITY = solutionPage(sol("security"), {
  metaTitle: "AI Security: Intrusion and Gate Video Analytics | Ai Alerto",
  description:
    "Ai Alerto AI Security sends after-hours intrusion and restricted-area alerts and keeps a number-plate log at your gates, on your existing CCTV.",
  keywords: ["intrusion detection video analytics", "AI surveillance software", "restricted area detection camera", "ANPR gate camera", "perimeter security AI"],
  serviceName: "Ai Alerto AI Security",
  eyebrow: "AI Security",
  h1: "Stop intrusions and unauthorised access across every site",
  lede: "Guards cannot watch every boundary, store and gate all night. AI Security watches the camera views that matter and alerts the right person, with the clip, while there is still time to respond.",
  blocks: [
    {
      type: "cards",
      id: "what",
      heading: "What AI Security watches",
      cols: 2,
      items: [
        { title: "After-hours intrusion", body: "People or vehicles in zones and hours you define: boundaries, yards, stores and rooftops." },
        { title: "Restricted areas", body: "Entry into server rooms, cash rooms, stores or plant areas by day, with alerts to the supervisor responsible." },
        { title: "Number plates at the gate", body: "A searchable log of vehicle plates at entry and exit gates, with a guard console at the gate." },
        { title: "Alerts that reach someone", body: "Alerts go to the phones and control rooms you choose, and the pilot tests that they are received and acknowledged." },
      ],
    },
    {
      type: "proof",
      id: "proof",
      heading: "Fitted at a real gate",
      tint: true,
      projectIds: ["anpr-gate"],
      note: "Intrusion and restricted-area alerts are demonstrated live on a call or on footage from your own cameras.",
    },
    {
      type: "text",
      id: "limits",
      heading: "Fewer false alarms is part of the test",
      paragraphs: [
        "An alert system that cries wolf gets switched off. The pilot records useful alerts, false alerts and missed events on your own views, before and after tuning, so you can judge it on your sites rather than on our word.",
      ],
      links: [{ href: "/capabilities-explained", text: "What analytics can and cannot do" }],
    },
  ],
  faqs: [
    { q: "Does it replace guards?", a: "It changes what guards spend their time on. Whether it lets you reduce guarding at a site is something the pilot measures, not something we promise up front." },
    { q: "Can alerts go to our control room?", a: "Yes. Alert destinations, including a central control room, are agreed in the pilot and tested for receipt." },
    ...COMMON_FAQS.slice(0, 3),
  ],
  moreRelated: [
    { href: "/smart-perimeter-protection", text: "Smart perimeter protection" },
    { href: "/anpr-number-plate-recognition", text: "Number-plate recognition (ANPR)" },
    { href: "/ai-intruder-detection", text: "AI intruder detection" },
  ],
  formLede: "Tell us how many sites you protect and where incidents happen. We will demonstrate AI Security on that scenario.",
});

const PRODUCTIVITY = solutionPage(sol("productivity"), {
  metaTitle: "People Counting System and Occupancy Analytics | Ai Alerto",
  description:
    "Ai Alerto AI Productivity is a people counting system for your existing CCTV: counts, occupancy and waiting time at bays, counters and stations.",
  keywords: ["people counting system", "footfall counter", "people counting camera", "people counting video analytics", "occupancy analytics camera", "operational video analytics", "bottleneck detection CCTV", "queue analytics"],
  serviceName: "Ai Alerto AI Productivity",
  eyebrow: "AI Productivity",
  h1: "See where operations slow down, site by site",
  lede: "Bottlenecks hide in averages. AI Productivity counts people and measures waiting and occupancy at the points that set your pace, so delays show up in a report instead of in a missed deadline.",
  blocks: [
    {
      type: "cards",
      id: "what",
      heading: "What AI Productivity measures",
      cols: 2,
      items: [
        { title: "People counts and occupancy", body: "How many people pass a line or are in a zone, by hour and by site." },
        { title: "Waiting time at bays and counters", body: "How long vehicles or people wait at a point, and when queues build." },
        { title: "Stations left unattended", body: "A station or counter with nobody at it during working hours, flagged for the supervisor." },
        { title: "Comparison across sites", body: "The same measures at every site, so the slow one stands out." },
      ],
    },
    {
      type: "proof",
      id: "proof",
      heading: "Counting, recorded at a loading bay",
      tint: true,
      projectIds: ["dock-count"],
      note: "People counting and occupancy are demonstrated live on a call or on footage from your own cameras.",
    },
    {
      type: "text",
      id: "limits",
      heading: "Processes, not people",
      paragraphs: [
        "AI Productivity measures areas and processes. It is not used to score individual employees, and the settings that make sure of that are agreed with you and written into the pilot scope.",
      ],
    },
  ],
  faqs: [
    { q: "Does it identify individual workers?", a: "No. It counts and measures in zones. Identity is not part of AI Productivity." },
    ...COMMON_FAQS.slice(0, 4),
  ],
  moreRelated: [
    { href: "/multi-site-cctv-monitoring", text: "Multi-site CCTV monitoring" },
    { href: "/calculators", text: "Calculators" },
  ],
  formLede: "Tell us which process or point slows your sites down. We will show AI Productivity measuring it.",
});

const QUALITY = solutionPage(sol("quality"), {
  metaTitle: "AI Visual Inspection and Defect Detection Pilot | Ai Alerto",
  description:
    "Ai Alerto AI Quality is a pilot programme for visual defect detection at a line station, scoped product by product with your quality team.",
  keywords: ["vision inspection system", "AI inspection", "AI defect detection", "visual inspection AI", "manufacturing defect detection camera", "AI quality inspection", "machine vision defect detection"],
  serviceName: "Ai Alerto AI Quality pilot programme",
  audience: "Quality and plant heads in manufacturing",
  eyebrow: "AI Quality · pilot programme",
  h1: "Find manufacturing defects before they reach your customer",
  lede: "AI Quality is a pilot programme. We work with your quality team on one product at one station to find out whether visual defect detection catches what your inspectors catch, and what it would take to run on every shift.",
  blocks: [
    {
      type: "cards",
      id: "what",
      heading: "What a pilot can cover",
      cols: 2,
      items: [
        { title: "Surface defects", body: "Scratches, dents, stains or cracks that an inspector can see on the part." },
        { title: "Missing or wrong components", body: "A part, fastener or label missing or in the wrong place." },
        { title: "Packaging and labels", body: "Damaged packaging or a wrong or unreadable label before dispatch." },
        { title: "Your defect list", body: "The pilot starts from your own defect catalogue, with real good and bad samples." },
      ],
    },
    {
      type: "text",
      id: "honest",
      heading: "Why this one is a pilot",
      tint: true,
      paragraphs: [
        "Defect detection usually needs a dedicated camera and controlled lighting at the station, not a general CCTV view, and it has to be trained on your own parts. So we do not sell it off the shelf: the pilot proves whether it works for your product before anything else is agreed.",
        "No recording of AI Quality is published yet. Pilot places are limited and scoped one product at a time.",
      ],
    },
  ],
  faqs: [
    { q: "Can it use our existing CCTV?", a: "Rarely for fine defects. Most stations need a dedicated camera and lighting, which the pilot scope specifies." },
    { q: "How long is a pilot?", a: "It depends on the product and how many defect samples are available. The timeline is agreed in the pilot scope." },
    { q: "How is the pilot priced?", a: "It is quoted after a call with your quality team, once the product, station and defect list are known." },
  ],
  moreRelated: [
    { href: "/industrial-cctv", text: "Industrial CCTV analytics" },
  ],
  formLede: "Tell us the product, the station and the defects you want to catch. We will tell you honestly whether a pilot makes sense.",
});

/* ─────────────────────────────────────────────────────────── assessment */

const ASSESSMENT: EntPageData = {
  path: ENT_ASSESSMENT,
  metaTitle: "Free Enterprise Security Cost Assessment | Ai Alerto",
  description:
    "For security heads and CFOs: a free review of what security costs across your sites, what your CCTV can support and where AI analytics could help.",
  keywords: ["enterprise CCTV assessment", "security cost assessment", "CCTV infrastructure assessment", "security spend review", "AI readiness assessment CCTV"],
  breadcrumb: "Free security cost assessment",
  serviceName: "Ai Alerto enterprise security cost assessment",
  serviceType: "Security and CCTV assessment",
  audience: "Security heads, CFOs and operations leaders at multi-site enterprises",
  eyebrow: "Free for enterprises",
  h1: "Free enterprise CCTV and security cost assessment",
  lede: "For security heads and CFOs of multi-site businesses. We review what you spend on guarding, monitoring and incidents today, check what your existing cameras can support, and show where AI video analytics could lower cost or close gaps, before you commit to anything.",
  trustline: "Free · no obligation · remote or on site in India · written report",
  primary: "Get a free assessment",
  secondary: { label: "See the five solutions", href: ENT_HUB },
  blocks: [
    {
      type: "cards",
      id: "review",
      heading: "What we review",
      cols: 2,
      items: [
        { title: "Your security spend", body: "Guarding, control-room and patrol costs, and incident losses, from the figures you choose to share. This becomes the baseline a pilot is measured against." },
        { title: "Your camera estate", body: "Cameras, recorders and VMS at each site: which streams are usable, and where coverage has gaps." },
        { title: "Network and storage", body: "Bandwidth, recording and retention, and what analytics would add to them." },
        { title: "AI readiness", body: "Which events are realistic on which camera views, and which are not, stated plainly." },
      ],
    },
    {
      type: "cards",
      id: "receive",
      heading: "What you receive",
      tint: true,
      numbered: true,
      items: [
        { title: "A written assessment", body: "Findings site by site, in language your finance and IT teams can both read." },
        { title: "Savings to test, not promises", body: "Where analytics could reduce cost or risk, with every assumption written down so the pilot can test it." },
        { title: "A one-site pilot proposal", body: "The location, the events, the acceptance tests and the price, if you want to go further." },
      ],
    },
    {
      type: "steps",
      id: "steps",
      heading: "How it works",
      items: [
        { title: "A 30-minute call", body: "Your sites, your security set-up and the problem you most want solved." },
        { title: "Information and a site review", body: "A short information request, then a camera review on site in India or remotely elsewhere." },
        { title: "Your report", body: "We walk your team through the findings and the pilot proposal." },
        { title: "Your decision", body: "Stop there, or start a paid pilot at one location." },
      ],
    },
    {
      type: "text",
      id: "rules",
      heading: "Who it is for, and the ground rules",
      tint: true,
      paragraphs: [
        "The assessment is for organisations with several sites and an existing CCTV estate that already spend significantly on physical security. It is not a home or single-shop service.",
        "We access cameras, recorders or footage only with your written authorisation. This is a commercial and technical assessment, not a certified security audit.",
      ],
      links: [
        { href: "/calculators", text: "Estimate storage, bandwidth and cost yourself" },
        { href: "/resources/scope-worksheet", text: "Pilot scope worksheet" },
      ],
    },
  ],
  faqs: [
    { q: "Is it really free?", a: "Yes. The assessment is free and carries no obligation. The pilot that may follow is paid, and its price is in the proposal before you decide." },
    { q: "What information do you need from us?", a: "A list of sites, the cameras and recorders at each, and whatever security cost figures you are comfortable sharing. We work with what you give us and say what is missing." },
    { q: "Can you assess sites outside India?", a: "Yes, remotely: from camera snapshots, stream details and floor plans. On-site work outside India is scoped case by case." },
    ...COMMON_FAQS.slice(1, 3),
  ],
  form: {
    variant: "enterprise",
    formName: "enterprise_assessment",
    heading: "Request your free assessment",
    lede: "A few details about your organisation. We will call to agree the scope of the assessment.",
    submitLabel: "Request a free assessment",
  },
  related: [
    { href: ENT_HUB, text: "The five Ai Alerto solutions" },
    { href: "/roi-calculator", text: "Cost and benefit calculator" },
    { href: "/resources/evidence", text: "Recorded demonstrations" },
  ],
};

/* ──────────────────────────────────────────────────────────── partners */

const PARTNERS: EntPageData = {
  path: ENT_PARTNERS,
  metaTitle: "System Integrator Partner Programme | Ai Alerto by PGAK",
  description:
    "Ai Alerto partner programme for security, ELV and IT system integrators: add AI video analytics to the enterprise sites you deliver, with our team.",
  keywords: ["system integrator partner programme", "security system integrator", "ELV system integrator", "AI video analytics partner program India", "video analytics for system integrators"],
  breadcrumb: "Partner programme",
  serviceName: "Ai Alerto partner programme",
  serviceType: "Channel partner programme",
  audience: "Security, ELV and IT system integrators, consultants and facility-management companies that serve enterprises",
  eyebrow: "Ai Alerto partner programme for system integrators",
  h1: "AI video analytics for the enterprise projects you deliver",
  lede: "For system integrators who design, install and support security and IT systems at factories, warehouses, logistics parks, hospitals and multi-site businesses. Add Ai Alerto to the camera estates you already look after, with our team beside you from the first customer meeting to rollout.",
  trustline: "Product training · demo access · presales and pilot support from our team in India",
  primary: "Apply for partnership",
  secondary: { label: "See what you can offer", href: "#solutions" },
  blocks: [
    {
      type: "cards",
      id: "who",
      heading: "Who the programme is for",
      cols: 2,
      items: [
        { title: "Security and ELV system integrators", body: "Add analytics to the multi-site projects and tenders you already deliver." },
        { title: "IT and network integrators", body: "Offer analytics alongside the network, server and storage work you do for enterprise sites." },
        { title: "MEP and ELV consultants", body: "Specify analytics in your designs, with the technical detail you need." },
        { title: "Facility-management companies", body: "Support guarding and site services with analytics on the sites you run." },
      ],
    },
    {
      type: "solutions",
      id: "solutions",
      heading: "What you can offer your enterprise customers",
      lede: "Five solutions on one platform, running on the CCTV your customers already have.",
      tint: true,
    },
    {
      type: "steps",
      id: "project",
      heading: "How a customer project runs with us",
      lede: "You bring the customer. Our team works the opportunity with you at every step.",
      items: [
        { title: "You introduce the customer", body: "Register the opportunity and tell us the sites and the problem the customer wants solved." },
        { title: "Free security cost assessment", body: "We assess the customer's cameras, sites and security costs with you, and show where the analytics fit." },
        { title: "Demonstration on the customer's problem", body: "We demonstrate the relevant solution to the customer's team, with you in the room." },
        { title: "Paid pilot at one site", body: "One location, the events that matter most and acceptance tests agreed in writing before it starts." },
        { title: "Rollout across sites", body: "Once the pilot is accepted, the rollout is planned site by site, with each side's role agreed before it starts." },
      ],
    },
    {
      type: "tiers",
      id: "tiers",
      heading: "Four partner levels",
      lede: "Every partner starts as Registered and moves up as you train, sell and support.",
      tint: true,
      items: [
        { name: "Registered", forWho: "Partners getting started", gets: ["Introductory sales material", "Deal registration", "Partner demo"] },
        { name: "Certified", forWho: "Partners who sell and deliver", gets: ["Product training and certification", "Demo access for customer meetings", "Technical presales support"] },
        { name: "Gold", forWho: "Partners with an active pipeline", gets: ["Joint marketing", "Co-selling on opportunities", "Regional support"] },
        { name: "Strategic", forWho: "Partners on large and national projects", gets: ["Large projects and national accounts", "Integration support", "Dedicated contact"] },
      ],
      note: "How we work together is agreed in a meeting with our team. No exclusive territories are offered at this stage.",
    },
    {
      type: "steps",
      id: "how",
      heading: "How to join",
      items: [
        { title: "Apply", body: "Tell us about your business, your enterprise customers and the area you cover." },
        { title: "Partner meeting and demo", body: "We show the product and talk through how we work with integrators." },
        { title: "Technical review", body: "We look at the projects you deliver and the support your customers will need." },
        { title: "Onboarding and training", body: "Product training, demo access and sales material for your team." },
        { title: "First joint opportunity", body: "We work the first customer together." },
      ],
    },
    {
      type: "cards",
      id: "need",
      heading: "What we look for in a partner",
      cols: 2,
      tint: true,
      items: [
        { title: "Enterprise customers", body: "Existing relationships with factories, warehouses, hospitals, campuses or other multi-site businesses." },
        { title: "Large-project experience", body: "A record of delivering and supporting security, ELV or IT projects across several sites." },
        { title: "Installation and support capability", body: "A team that can visit sites, configure cameras and networks, and support customers." },
        { title: "A defined service area", body: "The cities, states or countries where you can deliver and support." },
      ],
    },
  ],
  faqs: [
    { q: "Who is the programme for?", a: "System integrators, consultants and facility-management companies that deliver security, ELV or IT projects for enterprises. It is built for multi-site projects; small single-site jobs are not its focus." },
    { q: "What happens after I apply?", a: "Our partner team reviews your details and calls to arrange a meeting and a demo. How we work together on projects is discussed in that meeting." },
    { q: "Do you offer exclusive territories?", a: "Not at this stage. We will review it once partner performance and legal terms are established." },
    { q: "Do you sell direct as well?", a: "Yes, to some enterprise accounts. Deal registration protects the opportunities partners bring." },
    { q: "Do I need to be in India?", a: "Partners in India are onboarded first. Partners in the UAE, the UK, Germany and the USA can apply now and will be contacted as those regions open." },
    { q: "Does Ai Alerto work with the cameras my customers already have?", a: "With compatible cameras that provide standard video streams. Compatibility is confirmed model by model; partner training covers how to check it." },
  ],
  form: {
    variant: "partner",
    formName: "partner_request",
    heading: "Apply for partnership",
    lede: "Tell us about your business and the enterprise customers you serve. We will call to arrange a partner meeting and demo.",
    submitLabel: "Apply for partnership",
  },
  related: [
    { href: ENT_HUB, text: "The five Ai Alerto solutions" },
    { href: ENT_ASSESSMENT, text: "The free security cost assessment" },
    { href: "/platform/compatibility", text: "Camera compatibility" },
    { href: "/elv-consulting", text: "ELV design consulting" },
  ],
};

/* ───────────────────────────────────────────────────────────── lookups */

export const ENT_PAGES: EntPageData[] = [HUB, DISPATCH, SAFETY, SECURITY, PRODUCTIVITY, QUALITY, ASSESSMENT, PARTNERS];

export function getEntPage(path: string): EntPageData {
  const p = ENT_PAGES.find((x) => x.path === path);
  if (!p) throw new Error(`No enterprise page for ${path}`);
  return p;
}

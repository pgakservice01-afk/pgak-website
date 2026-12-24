/**
 * Solution / industry landing pages.
 *
 * One entry = one indexable page at `/{slug}` with its own primary keyword.
 * The slugs are deliberately keyword-shaped (`/ai-intruder-detection`, not
 * `/solutions/2`) and each page owns exactly one primary keyword so they don't
 * cannibalise each other in search.
 *
 * Content contract:
 *   primaryKeyword  → appears in the H1, the <title>, and the first paragraph
 *   relatedKeywords → 3–5 natural variations woven through the body copy
 *   sections        → H2s; each may carry H3-level points
 *   faqs            → rendered on-page AND emitted as FAQPage schema
 *   related         → internal links to sibling solution pages (topic cluster)
 */

export type SolutionSection = {
  h2: string;
  body: string;
  points?: { h3: string; text: string }[];
  /** A scene-setting stock photograph beside the section. */
  photo?: StockPhoto;
};

/**
 * A licensed stock photograph that shows the kind of place a page is about.
 *
 * The third kind of picture on the site, after proof (a photograph of
 * something PGAK did) and coverage (a drawing of a design argument). Stock is
 * never a PGAK site, a customer or a result, so it is rendered with a caption
 * that says so. Files are `/public/stock/{file}-{width}.webp`, cropped 3:2;
 * where each one came from is recorded in docs/proof/STOCK_PHOTOS.md.
 */
export type StockPhoto = {
  file: string;
  /** The two widths on disk, small then large. */
  widths: [number, number];
  alt: string;
  credit: string;
  sourceUrl: string;
};

/** Nav/listing grouping. Keeps the Solutions menu readable as the set grows. */
/**
 * A worked coverage example: where cameras go on a plausible building and what
 * each position is for.
 *
 * Deliberately separate from any "proof" type. Proof is a photograph of
 * something that exists; this is an illustration of a design argument, and
 * conflating the two is how a site ends up implying customers it does not have.
 */
export type SolutionCoverage = {
  heading: string;
  intro: string;
  image: { src: string; alt: string; width: number; height: number; caption: string };
  positions: { place: string; detects: string; needs: string; href?: string; linkLabel?: string }[];
  limits: string[];
};

export type SolutionGroup = "security" | "attendance" | "platform";

/**
 * Original PGAK material for a page — photographs of real installs, real
 * screenshots of the product. Distinct from everything else on the site, which
 * is illustrative and says so.
 *
 * Each item carries its own `conditions`, because a photograph without the
 * circumstances it was taken in proves less than it appears to: a plate read
 * at 1.5 metres in daylight says nothing about a plate at roof height at night.
 * `redaction` records what was removed before publication.
 */
export type SolutionProof = {
  heading: string;
  intro: string;
  /**
   * Overrides the block's default "From a working install" label. Set it
   * whenever the material is NOT from a live customer install — demo and test
   * footage has to say so where the eye lands first, not only in `conditions`.
   */
  eyebrow?: string;
  /** Optional next step, rendered after `limits`. */
  cta?: { href: string; label: string };
  items: {
    src: string;
    alt: string;
    width: number;
    height: number;
    /** When set, `src` is a poster and this is the clip it plays. */
    video?: { src: string; durationSeconds: number };
    title: string;
    caption: string;
    conditions?: string;
    redaction?: string;
  }[];
  /** What this material does not establish. */
  limits: string;
};

export const SOLUTION_GROUP_LABELS: Record<SolutionGroup, { en: string; hi: string }> = {
  security: { en: "Security & detection", hi: "सुरक्षा और पहचान" },
  attendance: { en: "Attendance", hi: "उपस्थिति" },
  platform: { en: "Platform & service", hi: "प्लेटफ़ॉर्म और सेवा" },
};

export type Solution = {
  slug: string;
  /** Which menu column this page belongs under. */
  group: SolutionGroup;
  /** Short label used in nav, footer and breadcrumbs. */
  navLabel: string;
  primaryKeyword: string;
  relatedKeywords: string[];
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  /** First paragraph — must contain the primary keyword naturally. */
  intro: string;
  /** The pain this page speaks to, in the reader's own words. */
  painPoints: string[];
  sections: SolutionSection[];
  stats: { value: string; label: string }[];
  faqs: { q: string; a: string }[];
  /** Slugs of sibling solution pages. */
  related: string[];
  /** Blog post slugs from content/insights. */
  insights: string[];
  /** Case-study links proving this solution (hub → spoke). */
  caseStudies?: { href: string; label: string }[];
  /**
   * Cross-links to pages that are NOT sibling solutions or case studies —
   * rendered in the same "Read more on this" list. `related` only takes
   * solution slugs and `caseStudies` must only ever hold real case studies, so
   * a bespoke route like /nri-property-security had nowhere honest to go.
   */
  alsoSee?: { href: string; label: string }[];
  /**
   * "new-install" makes this page the home of the "Plan a new CCTV
   * installation" journey: hero and form ask about the project, not about
   * cameras the visitor may not have. Omit for the upgrade journey (default).
   */
  journey?: "new-install";
  /**
   * This page's own offer, in the buyer's words.
   *
   * Every solution page used to show the same "Get Free Camera Audit" button.
   * A factory manager weighing perimeter alerts and someone with no cameras at
   * all were being asked for the identical thing, so the button described PGAK
   * rather than what that reader gets. `label` is the button; `note` is the one
   * line under it that says what the offer actually is. Omit to keep the
   * generic CTA — an unconsidered offer is worse than the default.
   */
  offer?: { label: string; note: string };
  /** Original photographs or product screenshots for this page, if any exist. */
  proof?: SolutionProof;
  /** A stock photograph beside the hero. Illustrative, and captioned as such. */
  heroPhoto?: StockPhoto;
  /** An illustrated walkthrough of where cameras go. Never a customer site. */
  coverage?: SolutionCoverage;
};

export const SOLUTIONS: Solution[] = [
  {
    slug: "ai-intruder-detection",
    group: "security",
    navLabel: "AI intruder detection",
    primaryKeyword: "AI intruder detection",
    relatedKeywords: [
      "intrusion detection system",
      "AI CCTV camera",
      "real-time trespass alerts",
      "perimeter breach detection",
      "smart security system",
    ],
    title:
      "AI Intruder Detection on the CCTV You Already Own | PGAK",
    description:
      "Evaluate person-crossing alerts and nuisance events on representative day and night footage. Confirm compatible CCTV, alert delivery and acceptance criteria during the site assessment.",
    eyebrow: "Intrusion detection",
    h1: "AI intruder detection that alerts you while it is happening, not the next morning",
    intro:
      "AI intruder detection is the difference between a camera that records a break-in and a system that alerts someone while it is happening. PGAK layers real-time person detection onto the CCTV cameras you already own, so when someone crosses a boundary they shouldn't, an alert can reach your phone with a clip, a timestamp and the exact camera. How quickly it arrives is measured at your site and confirmed in the written scope.",
    painPoints: [
      "You only find out about a break-in when you review footage the next day.",
      "Motion alerts fire all night for cats, moths, rain and passing headlights — so you muted them.",
      "Nobody is realistically watching a wall of live feeds at 3am.",
      "Your guard covers one gate at a time; the fence has twelve blind spots.",
    ],
    sections: [
      {
        h2: "How AI intruder detection actually works",
        body: "Traditional motion detection compares pixels between frames — which is why a swaying branch sets it off. PGAK runs a person-and-vehicle recognition model on every frame instead, so it responds to what an object *is*, not merely that something changed.",
        points: [
          {
            h3: "Draw the boundary once",
            text: "You mark a virtual line or zone on each camera view — the compound wall, the loading bay, the stock room door.",
          },
          {
            h3: "The model classifies every moving object",
            text: "Person, vehicle, animal, or environmental noise. Only the classes you care about, crossing the zones you drew, in the hours you chose, can raise an alert.",
          },
          {
            h3: "The alert reaches a human",
            text: "The alert carries the snapshot that triggered it, so the person receiving it can judge in one glance. Delivery channels, and any siren or strobe, are configured and tested at your site and confirmed in the written scope.",
          },
        ],
      },
      {
        h2: "Why false alarms are the real problem",
        body: "An intrusion detection system that cries wolf gets switched off within a fortnight, and a switched-off system protects nothing. Filtering is not a nice-to-have feature — it is the feature that makes every other feature usable. PGAK suppresses animal movement, weather, light changes and repeated known faces before anything reaches your phone.",
      },
      {
        h2: "It runs on the cameras you already bought",
        body: "There is no rip-and-replace. If your existing CCTV cameras produce an RTSP stream — and virtually every DVR/NVR installed in the last decade does — PGAK connects to them. The intelligence is software, so upgrading your security no longer means re-cabling a building.",
      },
      {
        h2: "Evidence that holds up afterwards",
        body: "Every detection is stored as a clipped event with the camera, zone and timestamp attached. Instead of scrubbing through eleven hours of night footage, you open a list of the four times a person entered the yard.",
      },
    ],
    stats: [
      { value: "Timed on site", label: "Detection-to-alert time is measured at your site, not promised in advance" },
      { value: "Tuned on site", label: "False-alert filtering tested against your own footage" },
      { value: "24×7", label: "Every camera watched, every night" },
    ],
    faqs: [
      {
        q: "How is AI intruder detection different from normal CCTV motion alerts?",
        a: "Motion alerts fire whenever pixels change, which includes rain, insects, shadows and headlights. AI intruder detection classifies the moving object first, so it only alerts you for a person or vehicle entering a zone you defined. In practice that is the difference between forty alerts a night and two.",
      },
      {
        q: "Do I need to buy new AI CCTV cameras?",
        a: "No. PGAK works with your existing cameras as long as they expose an RTSP stream through the DVR or NVR, which nearly all modern systems do. The AI runs as software alongside them, so you keep the hardware you already paid for.",
      },
      {
        q: "Does it work at night?",
        a: "Yes. The model is trained on infrared and low-light footage, which is when most intrusions happen. Night performance depends on your cameras having usable IR illumination — something we check during the free camera audit.",
      },
      {
        q: "Will it alert me for stray dogs or cats?",
        a: "Not unless you ask it to. Animals are classified separately from people and are suppressed by default — this is one of the biggest sources of false alarms in Indian installations, particularly at factory and warehouse perimeters.",
      },
      {
        q: "What happens to my footage — is it sent to the cloud?",
        a: "Processing runs on an edge device at your site, so video stays on your premises by default. Only the small alert clips you choose to receive leave the building. See our privacy policy for the full detail.",
      },
    ],
    alsoSee: [
      { href: "/ai-video-analytics/security", label: "Ai Alerto AI Security for multi-site enterprises" },
    ],
    related: [
      "smart-perimeter-protection",
      "ai-cctv-for-warehouses",
      "factory-security",
      "video-analytics-software",
    ],
    insights: [
      "1000-alerts-only-one-is-real",
      "stop-threats-before-they-happen",
      "your-dvr-records-the-theft-it-doesnt-stop-it",
      "ai-cctv-false-alarms-how-to-reduce",
    ],
  },

  {
    slug: "ai-cctv-for-warehouses",
    group: "security",
    proof: {
      heading: "Counting what crosses the line at the dock",
      intro:
        "A frame from a PGAK camera at a loading bay, taken during an evening unload. The vertical line is the counting boundary an operator drew, and the counters beside it move as things cross it.",
      items: [
        {
          src: "/proof/dock-count-poster.webp",
          video: { src: "/proof/dock-count.mp4", durationSeconds: 16 },
          alt: "Night CCTV of a truck backed onto a loading bay, with a vertical counting line drawn across the dock entrance and in and out counters displayed beside it",
          width: 1400,
          height: 787,
          title: "The count climbing during an unload",
          caption:
            "This 16-second edited extract shows one loading-bay counting line, detection labels and a running counter. Sampled overlays read three, six and seven, while the burned-in timestamps span 19:43:21 to 19:44:14 on 19 December 2022. This is not a real-time throughput measurement or an independently verified complete-unload count. At a proposed site, compare the recording and counter against an authorised manual event log and dispatch document; record missed, duplicate and unresolved passages before relying on the result.",
          conditions:
            "Recorded 19 December 2022, 19:43, on an existing dock camera with one counting line. Confidence for each detection is shown on its box — the ones here sit around 0.84 to 0.90. Counting depends on the line being crossed cleanly: two people through the gap shoulder to shoulder, or a load carried back out and in again, are the cases to test on your own bay before relying on the figure.",
          redaction:
            "The transport company's name and telephone numbers, painted along the side of the lorry, are blurred for the whole clip. They belong to a third party and are not ours to publish. The clip carries no audio track.",
        },
      ],
      limits:
        "The model is trained on a sack, and it counts sacks crossing a line. It is not an inventory system: it does not read a label, does not know whose consignment it is and does not reconcile against a stock ledger. What it gives you is a machine count of a known item type moving in and out at that bay — a figure to check a document against, not a replacement for counting the stock itself.",
    },
    navLabel: "Warehouses",
    primaryKeyword: "AI CCTV camera for warehouses",
    relatedKeywords: [
      "warehouse security",
      "warehouse theft prevention",
      "loading bay monitoring",
      "inventory shrinkage",
      "business CCTV",
    ],
    title:
      "Warehouse Video Analytics & AI CCTV in India | PGAK",
    description:
      "Alerts for after-hours movement in the aisles, loitering at the loading bay and vehicles at the gate — on your existing warehouse CCTV. Free camera check first.",
    eyebrow: "Warehouse security",
    h1: "AI CCTV and video analytics for warehouses",
    intro:
      "An AI CCTV camera system for warehouses solves the problem every logistics manager knows: you have plenty of cameras and no way to watch them. PGAK turns your existing warehouse CCTV into an always-alert observer — flagging after-hours movement in the stock aisles, people loitering at the loading bay, and vehicles at the gate outside dispatch hours — so shrinkage stops being a number you discover at stock-take.",
    painPoints: [
      "Stock counts never match the system, and the footage is only reviewed after the loss.",
      "The dispatch bay is the highest-risk twenty metres in the building and the least supervised.",
      "Night-shift movement in restricted aisles goes unnoticed until it's a pattern.",
      "Reviewing a week of 120-camera footage to find one incident takes days.",
    ],
    sections: [
      {
        h2: "Where warehouse losses actually happen",
        body: "Very little warehouse shrinkage is a dramatic midnight break-in. It is the loading bay during a shift change, a pallet that leaves on the wrong vehicle, or repeated small removals by someone with legitimate access. Those are behavioural patterns — exactly what an AI CCTV camera for warehouses can be told to look for, and exactly what a human staring at a video wall will miss.",
        points: [
          {
            h3: "Loading bay and dock monitoring",
            text: "Alerts when a vehicle is at the dock outside scheduled dispatch windows, or when loading continues after the shift has formally ended.",
          },
          {
            h3: "Restricted-aisle intrusion",
            text: "High-value SKU aisles get their own zones. Anyone entering outside picking hours raises an alert with a clip attached.",
          },
          {
            h3: "Loitering and dwell-time detection",
            text: "A person standing in one spot for longer than expected near stock can be flagged. Thresholds are evaluated per zone at your site.",
          },
          {
            h3: "Gate vehicle logging",
            text: "Every vehicle entry and exit becomes a searchable, timestamped event instead of a line in a paper register.",
          },
        ],
      },
      {
        h2: "Searchable footage changes how you investigate",
        body: "When a discrepancy shows up, you no longer scrub timelines. You filter: this camera, this zone, people only, between these hours. A three-day review becomes a three-minute one. That alone changes whether an investigation happens at all.",
      },
      {
        h2: "Attendance and gate control, without a separate machine",
        body: "The same cameras that watch the perimeter can recognise faces at the staff entrance, so contractor and shift attendance is logged automatically. Warehouses running biometric punch machines usually find the queues at shift change disappear along with the buddy-punching.",
      },
      {
        h2: "Built for the scale warehouses actually run at",
        body: "Sites with 40, 80 or 120+ cameras are the normal case, not the edge case. Processing runs on an edge device at your site, so adding cameras doesn't mean paying for a bigger internet line or shipping every frame to a cloud.",
      },
    ],
    stats: [
      { value: "120+", label: "Cameras supported on a single site" },
      { value: "< 3s", label: "Alert latency on a dock or aisle breach — pilot target, measured on your site" },
      { value: "Minutes", label: "To review an incident, instead of days" },
    ],
    faqs: [
      {
        q: "Which cameras suit a warehouse, and do we need new ones?",
        a: "For analytics, what matters is the view rather than the brand: an aisle camera has to see a person's whole body, a loading-bay camera has to cover the dock edge and the vehicle, and a gate camera reading plates has to be positioned for plate height and speed. Most warehouse estates already have serviceable cameras on the aisles and bays, so the free assessment checks stream access and each view first and tells you which cameras can support which alerts — and which ones are only useful as a recording.",
      },
      {
        q: "How many cameras can PGAK handle in one warehouse?",
        a: "Sites running 120 or more cameras are routine. Processing is distributed across edge devices at your premises, so capacity scales with hardware at the site rather than with your internet bandwidth.",
      },
      {
        q: "Can it tell the difference between staff and an intruder?",
        a: "Yes. Enrolled staff faces are recognised and can be excluded from alerts, so the system only escalates unknown people — or known people in places and at times they shouldn't be.",
      },
      {
        q: "Will it work with our existing DVR and cameras?",
        a: "In almost all cases, yes. If the DVR or NVR gives an RTSP stream, PGAK connects to it. Warehouses are typically the easiest sites to deploy on because the cabling is already comprehensive.",
      },
      {
        q: "How much does AI CCTV for a warehouse cost?",
        a: "Billing is per camera per month with no hidden fees, so a 60-camera warehouse is a predictable line item. We quote your rate on a call or WhatsApp. See our pricing page for what moves the number.",
      },
      {
        q: "Does it help with insurance or audit evidence?",
        a: "Every alert is stored as a clipped event with camera, zone and timestamp metadata, which is far more useful to an insurer or auditor than a raw archive nobody can navigate.",
      },
    ],
    related: [
      "anpr-number-plate-recognition",
      "ai-intruder-detection",
      "multi-site-cctv-monitoring",
      "industrial-cctv",
      "attendance-system-for-warehouses",
      "cctv-installation-company",
    ],
    insights: [
      "best-ai-cctv-camera-for-warehouses-india",
      "nobody-can-watch-120-camera-feeds",
      "your-dvr-records-the-theft-it-doesnt-stop-it",
      "1000-alerts-only-one-is-real",
      "how-many-cameras-does-a-warehouse-need",
    ],
    caseStudies: [
      {
        href: "/insights/case-studies/warehouse-shrinkage-ludhiana",
        label: "How AI CCTV cuts shrinkage in a Ludhiana warehouse",
      },
    ],
  },

  {
    slug: "ai-cctv-for-offices",
    group: "security",
    navLabel: "Offices",
    primaryKeyword: "AI CCTV for offices",
    relatedKeywords: [
      "office security system",
      "business CCTV",
      "workplace access monitoring",
      "tailgating detection",
      "after-hours office intrusion",
    ],
    title:
      "AI CCTV for Offices — Tailgating & After-Hours Alerts | PGAK",
    description:
      "Face-based attendance, tailgating detection and after-hours intrusion alerts, added to the office CCTV you already have. Free readiness audit.",
    eyebrow: "Office security",
    h1: "AI CCTV for offices — quiet during the day, wide awake at night",
    intro:
      "AI CCTV for offices has to solve two different problems at once: during working hours it should be invisible, and after hours it should be uncompromising. PGAK does both on your existing business CCTV — logging who came through reception, flagging tailgating at secured doors, and alerting instantly if anyone is moving through the floor at 2am.",
    painPoints: [
      "Reception logs visitors on paper nobody ever reads back.",
      "Secured doors get held open — one badge, three people through.",
      "Laptops and equipment go missing over long weekends.",
      "Attendance is a spreadsheet fed by an unreliable punch machine.",
    ],
    sections: [
      {
        h2: "During office hours: attendance and access, automatically",
        body: "The cameras at your entrance already see everyone who arrives. PGAK turns that into a structured record — no queues at a biometric machine, no card to forget, nothing to touch.",
        points: [
          {
            h3: "Face-based attendance",
            text: "Enrolled employees are logged on arrival and departure. Contractors and visitors show up as unknown faces with a snapshot, so the visitor book maintains itself.",
          },
          {
            h3: "Tailgating detection",
            text: "When more people pass through a secured door than were authorised, that's flagged — the failure mode every access-control system has and few detect.",
          },
          {
            h3: "Restricted-room monitoring",
            text: "Server rooms, HR filing, finance. Entry by anyone outside the approved list raises an alert with a clip.",
          },
        ],
      },
      {
        h2: "After hours: the office becomes a perimeter",
        body: "At a time you set, the same cameras switch behaviour. Any person detected on the floor, in the server room or at the entrance raises a real-time alert to whoever is on call, with the clip attached so they can judge before deciding to escalate.",
      },
      {
        h2: "Privacy that stands up to an employee's question",
        body: "Video processing happens on an edge device on your premises, not in someone else's cloud. Face data is stored as a mathematical template rather than a photo library, and you control who in the organisation can view what. When staff ask what the system is doing with their face — and they will — there is a clear answer.",
      },
      {
        h2: "One system, several buildings",
        body: "Multi-floor and multi-branch offices roll up into a single view, so a facilities manager sees all sites and a branch manager sees only their own.",
      },
    ],
    stats: [
      { value: "0", label: "Punch machines or access cards required" },
      { value: "< 3s", label: "After-hours intrusion alert latency — pilot target, measured on your site" },
      { value: "On-site", label: "Video processing — nothing sent to a cloud" },
    ],
    faqs: [
      {
        q: "Can AI CCTV replace our biometric attendance machine?",
        a: "For most offices, yes. Face recognition at the entrance produces the same attendance record with no queue, no contact and nothing for staff to carry. Sites usually run both for a fortnight and then retire the machine.",
      },
      {
        q: "Is face recognition legal for employee attendance in India?",
        a: "Using it for attendance with employee notice and consent is standard practice, and PGAK is built to support that: processing stays on your premises, templates are stored instead of images, and access is role-controlled. We are not lawyers — check your own HR policy — but the technical controls you'd need are all in place.",
      },
      {
        q: "Will it alert us every time the cleaning staff move at night?",
        a: "No. Enrol them once and they're recognised as known people. You can also set schedules so expected activity in expected hours doesn't escalate.",
      },
      {
        q: "Does it work across multiple branches?",
        a: "Yes. Each site processes locally and reports into one dashboard, with role-based access so branch managers see their own site and head office sees everything.",
      },
    ],
    related: [
      "biometric-attendance",
      "residential-security",
      "ai-intruder-detection",
      "cctv-installation-company",
      "commercial-cctv",
      "desk-tracking",
    ],
    insights: [
      "how-many-of-your-cameras-can-actually-recognize-a-face",
      "why-biometric-attendance-machines-fail-at-the-factory-gate",
      "reuse-existing-cctv-or-replace",
    ],
  },

  {
    slug: "factory-security",
    group: "security",
    offer: {
      label: "Check my factory's cameras and perimeter",
      note: "We look at the cameras covering your gates, boundary and yard, and tell you which ones can carry intrusion and after-hours alerts as they stand — and which are pointed somewhere that cannot work.",
    },
    navLabel: "Factories",
    primaryKeyword: "factory security system",
    relatedKeywords: [
      "industrial CCTV",
      "factory gate attendance",
      "safety compliance monitoring",
      "plant perimeter security",
      "AI CCTV camera",
    ],
    title:
      "Factory Security System — Gate, Perimeter, Attendance | PGAK",
    description:
      "Intrusion alerts on the boundary, vehicle logging at the gate and face-recognition attendance at shift change — on compatible factory CCTV. Free camera check.",
    eyebrow: "Factory & industrial",
    h1: "AI CCTV video analytics for factory security",
    intro:
      "A factory security system has to do more than deter thieves. PGAK turns your existing industrial CCTV into one layer that handles all three of a plant's real problems — automatic attendance at the gate, intrusion detection along the perimeter, and safety-zone monitoring on the shop floor — without adding a single new machine to the queue at shift change.",
    painPoints: [
      "Shift change means a 200-person queue at a biometric machine that fails on dusty or damaged fingerprints.",
      "The perimeter fence is a kilometre long and the guard is at one gate.",
      "Safety incidents are investigated from memory because nobody can find the footage.",
      "Contractor headcount on site is a guess.",
    ],
    sections: [
      {
        h2: "The gate: attendance that doesn't create a queue",
        body: "Fingerprint readers fail exactly where factories need them most — on hands that work with oil, dust, cement and metal. Face recognition at the gate logs 200 people walking through at their own pace, with no contact, no card and no queue.",
        points: [
          {
            h3: "Automatic shift logging",
            text: "In and out times per worker, exported for payroll, with a snapshot attached to each event.",
          },
          {
            h3: "Contractor and visitor tracking",
            text: "Unknown faces can be logged separately, so non-employees inside the plant appear in the record for review.",
          },
          {
            h3: "No buddy punching",
            text: "A face can't be handed to a colleague at the gate, which quietly removes the most common form of attendance fraud.",
          },
        ],
      },
      {
        h2: "The perimeter: a fence that reports itself",
        body: "Virtual boundaries along the compound wall detect people or vehicles crossing where they shouldn't, at hours they shouldn't. Because the model classifies objects, the stray dogs and blowing tarpaulin that make conventional perimeter alarms useless are filtered out before they ever reach a phone.",
      },
      {
        h2: "The shop floor: safety and compliance",
        body: "The same cameras can watch for people entering machine exclusion zones, or working in areas where PPE is mandatory. Safety monitoring is where factory CCTV stops being a cost centre — a single prevented incident pays for years of it.",
        points: [
          {
            h3: "Restricted machine zones",
            text: "Alert when a person enters an exclusion zone while equipment is running.",
          },
          {
            h3: "PPE and compliance checks",
            text: "Flag entry into designated areas without required safety equipment, so compliance is measured rather than assumed.",
          },
          {
            h3: "Incident reconstruction",
            text: "Every flagged event is a clip with a timestamp, so an investigation starts from footage rather than from conflicting accounts.",
          },
        ],
      },
      {
        h2: "Built for industrial conditions",
        body: "Dust, vibration, poor lighting, intermittent connectivity. Processing runs on edge hardware at the plant, so a dropped internet line degrades reporting rather than stopping detection.",
      },
    ],
    stats: [
      { value: "200+", label: "Workers logged per shift, no queue" },
      { value: "0", label: "Fingerprint failures on dusty hands" },
      { value: "Edge", label: "Runs on-site, survives internet drops" },
    ],
    faqs: [
      {
        q: "Why do biometric attendance machines fail at a factory gate?",
        a: "Fingerprint sensors need clean, undamaged skin. Factory work produces the opposite — oil, dust, cuts and callouses — so a meaningful share of workers fail to read every day, and each failure adds to the queue. Face recognition at the gate has no contact requirement and processes people while they walk.",
      },
      {
        q: "Can it monitor PPE compliance?",
        a: "Yes, for designated zones and equipment types. It's best used as a measurement and coaching tool — a weekly compliance rate you can act on — rather than as a disciplinary trigger on individual frames.",
      },
      {
        q: "Our plant has patchy internet. Does that break it?",
        a: "No. Detection runs on edge devices inside the plant. If connectivity drops, detection and local alerting continue; the dashboard catches up when the link returns.",
      },
      {
        q: "How long does deployment take?",
        a: "Most plants are running on their existing cameras within a day. The longer part is tuning zones and schedules to your actual shift patterns, which we do over the first fortnight.",
      },
    ],
    related: [
      "industrial-cctv",
      "ai-intruder-detection",
      "anpr-number-plate-recognition",
      "attendance-system-for-factories",
      "smart-perimeter-protection",
      "cctv-installation-company",
    ],
    insights: [
      "why-biometric-attendance-machines-fail-at-the-factory-gate",
      "nobody-can-watch-120-camera-feeds",
      "stop-threats-before-they-happen",
      "how-many-cctv-cameras-does-a-factory-need",
    ],
  },

  {
    slug: "ppe-kit-detection",
    group: "security",
    navLabel: "PPE detection",
    primaryKeyword: "PPE kit detection",
    relatedKeywords: [
      "helmet detection",
      "PPE detection",
      "PPE compliance",
      "PPE compliance monitoring",
      "safety helmet and vest detection",
      "construction site PPE monitoring",
      "factory safety CCTV",
    ],
    title: "Helmet & PPE Detection, Tested on Your CCTV | PGAK",
    description:
      "PPE kit detection on existing CCTV. PGAK's recording flags bare hands on a line; helmets, vests and other kit are tested on your own cameras first.",
    eyebrow: "Factories, plants & construction sites",
    h1: "PPE kit detection on the cameras your site already has",
    heroPhoto: {
      file: "ppe-supervisor-helmet-vest",
      widths: [800, 1600],
      alt: "A site supervisor in a yellow safety helmet and high-visibility vest holding a clipboard",
      credit: "RDNE Stock project",
      sourceUrl: "https://www.pexels.com/photo/a-man-in-yellow-hard-hat-holding-a-clipboard-8293670/",
    },
    intro:
      "PPE kit detection looks in the views your existing CCTV already has for the safety kit an area requires — a helmet, a high-visibility vest, gloves. PGAK has demonstrated one item so far, bare hands on an overhead assembly-line camera; every other item, and how a missing item reaches a supervisor, is tested on your own cameras before it is quoted. It supports a safety supervisor rather than replacing one.",
    painPoints: [
      "Helmet rules are enforced only when a supervisor happens to be standing there.",
      "The safety officer hears about bare hands on the line after the near miss, not before.",
      "An audit asks how PPE is checked, and the only record is a signed register.",
    ],
    sections: [
      {
        h2: "How PPE kit detection works",
        body: "On your cameras PGAK tests which items can be seen in the areas you choose, and how a missing item would reach a supervisor — with a snapshot, after how long and to whom. Those details go into the written scope once that test has worked. In PGAK's published recording the model boxes bare hands directly, with a confidence figure on each, and every detection is meant for a person to judge.",
        points: [
          {
            h3: "Rules by zone",
            text: "Only the areas you draw — the line, the gate, the scaffold — are checked.",
          },
          {
            h3: "Agree the alert evidence",
            text: "Confirm the supported channel, event image or clip, and reviewer; test receipt and acknowledgement separately.",
          },
          {
            h3: "Check recording continuity",
            text: "Confirm the proposed connection and recording settings, then check retained playback before accepting the configuration.",
          },
        ],
        photo: {
          file: "ppe-gloved-hands",
          widths: [600, 1200],
          alt: "Hands in knitted safety gloves holding a few small screws",
          credit: "Ron Lach",
          sourceUrl: "https://www.pexels.com/photo/person-wearing-protective-gloves-holding-silver-screws-8821014/",
        },
      },
      {
        h2: "Which PPE items can be checked",
        body: "On a factory floor or for construction site PPE monitoring, helmets and high-visibility vests are the usual starting point; gloves, shoes and masks need a closer view. Which items each camera can check is agreed at the site assessment. PGAK's published recording shows one item — bare hands on an assembly line — and every other item is tested on your cameras before it is quoted.",
        photo: {
          file: "ppe-vests-helmets-rack",
          widths: [600, 1200],
          alt: "Orange high-visibility vests and blue safety helmets hanging on a rack",
          credit: "Carsten Ruthemann",
          sourceUrl: "https://www.pexels.com/photo/orange-safety-vests-and-blue-helmets-hanging-34442873/",
        },
      },
      {
        h2: "What it is not",
        body: "It is a PPE compliance monitoring aid, not a replacement for a safety officer, a permit system or training — and a camera only sees what is in front of it. PGAK publishes no accuracy figures for PPE; it is judged by a test on your own cameras. It checks for kit, not identity, so no face recognition is needed.",
      },
    ],
    stats: [
      { value: "Per zone", label: "PPE rules for the areas you draw, set up and tested at your site" },
      { value: "Snapshot", label: "With each alert, for a person to judge" },
      { value: "Your cameras", label: "Tested on the cameras you already have" },
    ],
    faqs: [
      {
        q: "What is PPE kit detection?",
        a: "Video analytics can flag supported visible PPE conditions for human review. Confirm the exact item, camera view and application, then test any proposed alert and its receipt. PGAK’s published glove example does not establish helmet or vest performance.",
      },
      {
        q: "Can it work with our existing CCTV cameras?",
        a: "It can, if the camera gives a clear enough view of the item; PGAK's published recording used a camera already fitted above a line. PGAK reviews your camera views at the assessment and tells you which items each one can check before anything is quoted.",
      },
      {
        q: "How accurate is PPE detection?",
        a: "PGAK does not publish an accuracy figure, because it changes with every camera, angle and light. The acceptance test on your site records useful alerts, false alerts and misses so you can judge it yourself.",
      },
      {
        q: "Does PPE detection need face recognition?",
        a: "No. It checks for equipment, not identity.",
      },
    ],
    proof: {
      eyebrow: "Recorded by PGAK on an existing line camera",
      heading: "Bare hands flagged on an assembly line",
      intro:
        "A clip from a camera already fitted above a vehicle chassis line, playing at about twice real speed. No camera was added for this.",
      items: [
        {
          src: "/proof/ppe-gloves-poster.webp",
          video: { src: "/proof/ppe-gloves.mp4", durationSeconds: 14 },
          alt: "Assembly line camera view with detection boxes drawn on workers' hands and a confidence figure beside each label",
          width: 1280,
          height: 720,
          title: "Bare hands flagged, with the model's confidence on each box",
          caption:
            "Bare hands are flagged on an assembly line. The box is drawn on the hand rather than the person, and the figure beside each label is the model's confidence, which changes from frame to frame. Low figures are left in deliberately: they are the sort of detection a supervisor should be checking, not one a system should act on by itself.",
          conditions:
            "Recorded on an existing overhead line camera; the clip's burned-in overlay reads 01-04-2023, 16:57. No camera was added for this.",
        },
      ],
      limits:
        "Gloves are one PPE class. Which classes apply to a site is confirmed at the assessment before anything is quoted.",
    },
    related: [
      "industrial-cctv",
      "factory-security",
      "attendance-system-for-construction-sites",
      "ai-cctv-for-warehouses",
      "video-analytics-software",
    ],
    insights: [
      "how-many-cctv-cameras-does-a-factory-need",
      "masks-helmets-turbans-face-recognition",
    ],
    alsoSee: [
      { href: "/ai-video-analytics/safety", label: "Ai Alerto AI Safety: forklift and PPE alerts for plants" },
      { href: "/features/guides/ppe-detection", label: "How PPE detection works — the guide" },
      { href: "/platform/capabilities", label: "Hot-work monitoring and other on-camera checks" },
    ],
  },

  {
    slug: "retail-shop-security",
    group: "security",
    navLabel: "Retail",
    primaryKeyword: "retail shop security system",
    relatedKeywords: [
      "shop CCTV camera",
      "shoplifting prevention",
      "business CCTV",
      "store loss prevention",
      "AI CCTV camera",
    ],
    title:
      "Retail Shop Security — AI CCTV That Catches Theft | PGAK",
    description:
      "Flag suspicious dwell time, till-area activity and after-hours entry in real time — on the shop CCTV cameras you already installed.",
    eyebrow: "Retail & stores",
    h1: "Retail shop security that acts during the theft, not after it",
    intro:
      "A retail shop security system is only worth its cost if it does something while the theft is happening. PGAK's analytics can be evaluated on compatible shop CCTV cameras — alerts for unusual dwell time at high-value shelves, movement behind the till, and entry after closing — so the shopkeeper gets a nudge in the moment rather than a video to mourn over later.",
    painPoints: [
      "You watch the footage after stock goes missing and learn nothing you can act on.",
      "The counter is unattended for thirty seconds at a time, all day.",
      "Alerts from the old system fire so often that the app notification is muted.",
      "You run three branches and can only be in one of them.",
    ],
    sections: [
      {
        h2: "Catching the behaviour, not just the person",
        body: "Shop theft has a shape: someone stands at a shelf far longer than a browsing customer, checks sightlines, and moves. That is a pattern software can watch for continuously and a busy shopkeeper cannot.",
        points: [
          {
            h3: "Dwell-time alerts on high-value shelves",
            text: "Set a zone around the expensive stock. Anyone lingering past the threshold can raise a discreet alert on the owner's phone; thresholds are tested in your shop.",
          },
          {
            h3: "Till and counter protection",
            text: "Movement behind the counter by an unrecognised person can be flagged, day or night.",
          },
          {
            h3: "After-hours entry",
            text: "Once the shutter is down, a person detected inside can raise an alert with a clip; any siren is configured and tested at your shop.",
          },
          {
            h3: "Repeat-visitor recognition",
            text: "The same unknown face returning across multiple days near the same shelf is a signal worth surfacing.",
          },
        ],
      },
      {
        h2: "Staff accountability without micromanagement",
        body: "Face-based attendance can log when staff arrived and left, and till-area recognition can distinguish staff from customers — both evaluated at your shop. It works best as a quiet baseline rather than a surveillance tool — the value is that discrepancies become visible without anyone having to accuse anybody.",
      },
      {
        h2: "Several shops, one phone",
        body: "Every branch reports into one app. You see which store raised what alert, so being physically present in one shop no longer means being blind to the other two.",
      },
      {
        h2: "It starts with the cameras already on your wall",
        body: "Most shops have four to sixteen cameras on a DVR that was installed years ago. Compatible cameras you already own are reused; any on-site processing hardware is confirmed and quoted before you commit. Camera suitability, stream access and network are confirmed at the assessment.",
      },
    ],
    stats: [
      { value: "4–16", label: "Cameras on a typical shop DVR" },
      { value: "Quoted", label: "Per shop, with any hardware itemised" },
      { value: "Assessed", label: "Timeline confirmed after the camera check" },
    ],
    faqs: [
      {
        q: "Will this work on my shop's existing CCTV?",
        a: "Often, but it is confirmed at the assessment rather than assumed. A DVR that shows footage on a phone app is a good sign; camera suitability, stream access and network are checked during the free camera audit, and any on-site processing hardware is quoted before anything is purchased.",
      },
      {
        q: "Can it actually stop shoplifting, or only record it?",
        a: "It cannot guarantee to stop it. It can alert while something is happening, which is what makes intervention possible — a staff member walking over is often an effective deterrent. An audible chime or announcement on high-value zone alerts can be configured and tested where the shop's hardware allows.",
      },
      {
        q: "Won't it alert constantly in a busy shop?",
        a: "It shouldn't, if tuned well — and that is tested in your shop. Alerts are tied to specific zones, dwell thresholds and times rather than to general movement, so a crowded aisle at 6pm doesn't generate anything.",
      },
      {
        q: "I have three branches. Do I need three systems?",
        a: "No. Each shop runs locally but reports into a single account, so you get one app showing all branches with per-branch alerting.",
      },
    ],
    related: [
      "ai-cctv-for-offices",
      "ai-intruder-detection",
      "residential-security",
      "video-analytics-software",
      "commercial-cctv",
    ],
    insights: [
      "your-dvr-records-the-theft-it-doesnt-stop-it",
      "1000-alerts-only-one-is-real",
      "ai-cctv-for-small-shops-worth-it",
    ],
  },

  {
    slug: "residential-security",
    // The overlap is exact: an owner abroad with an empty house here is the
    // same product with a different buyer, and they arrive on this page first
    // because they search "home security", not "nri property".
    alsoSee: [
      {
        href: "/nri-property-security",
        label: "NRI property security — watching a Punjab home from abroad",
      },
    ],
    group: "security",
    coverage: {
      heading: "Where the cameras go on a house like this",
      intro:
        "A home is not a small factory. The positions that matter are the gate, the boundary and the approach, and there are usually four or five of them rather than twenty. This walks a plausible house position by position, with what each camera is actually for and what it needs to work.",
      image: {
        src: "/illustrations/home-coverage.webp",
        alt: "A two-storey Indian house at dusk with a boundary wall, gate, driveway and lit balcony, overlaid with a decorative ring graphic",
        width: 1600,
        height: 994,
        caption:
          "AI-generated illustration, not a photograph of a customer's home, and the ring graphic is decorative rather than any real detection boundary. Camera positions are described below rather than drawn on, because where a camera goes depends on the building.",
      },
      positions: [
        {
          place: "The gate, at plate height",
          detects:
            "Vehicles in and out, with the plate logged so the question later is a search rather than an argument. People arriving on foot are classified separately from cars.",
          needs:
            "A camera at roughly 1.5 metres, angled along the lane rather than down at the roof of the car. Mounted high it will see that a vehicle arrived but not which one.",
          href: "/anpr-number-plate-recognition",
          linkLabel: "See a real gate camera and console",
        },
        {
          place: "The boundary wall and side lane",
          detects:
            "Someone crossing a line you draw, on the schedule you set — so a delivery at four in the afternoon is not an event and the same movement at two in the morning is.",
          needs:
            "A view along the wall rather than across it, and a fortnight of tuning against your own traffic. Overhanging branches and passing headlights are the usual culprits.",
          href: "/features/intrusion-alerts",
          linkLabel: "How line crossing works",
        },
        {
          place: "The approach and front door",
          detects:
            "A person waiting near the gate or door for longer than the time you set. Waiting is not suspicious in itself, which is why this is a prompt to look rather than an accusation.",
          needs:
            "A dwell threshold set per position. Set it too low and every neighbour reading their phone becomes an alert.",
          href: "/features/loitering-detection",
          linkLabel: "How dwell time works",
        },
        {
          place: "Everything, after dark",
          detects:
            "The hours when residential incidents actually happen. Detection at night depends on what the sensor captured, not on processing applied afterwards.",
          needs:
            "A camera specified for your lighting, and usually some light at the gate. Software cannot recover detail the camera never recorded.",
          href: "/features/guides/low-light-ai",
          linkLabel: "What low light really needs",
        },
        {
          place: "A way to say something",
          detects:
            "Nothing on its own — this is the speaker. Being able to tell a visitor where to wait, or make it plain to someone on the boundary that they have been seen, is often the whole intervention.",
          needs:
            "A speaker and microphone at that position, with power and network to it. Recording audio carries obligations beyond those for video and is a separate decision.",
          href: "/features/guides/two-way-audio",
          linkLabel: "Two-way audio and its limits",
        },
        {
          place: "The alerts themselves",
          detects:
            "Dogs, shadows, branches and headlights filtered out, so the notifications that arrive are worth opening. A household that has learned to ignore its own alerts has no security system.",
          needs:
            "Tuning on your own footage. Filtering reduces false alerts; it does not remove them, and anyone promising zero is guessing.",
          href: "/features/false-alarm-filtering",
          linkLabel: "How false alarms are cut",
        },
      ],
      limits: [
        "It does not stop an intrusion. It tells you, and gives you a clip, sooner than you would otherwise have known — the response is still yours or the guard's.",
        "It does not make a badly placed camera useful. A camera pointed at the street watches the street, whatever runs on it.",
        "It does not extend how long footage is kept. Retention stays your recorder's job.",
        "It is not a claim about your house. Which of these positions apply, and whether your existing cameras can carry them, is confirmed on your own feeds before anything is quoted.",
      ],
    },
    navLabel: "Homes & societies",
    primaryKeyword: "smart home security system",
    relatedKeywords: [
      "residential CCTV",
      "society gate security",
      "home intruder alert",
      "AI CCTV camera for home",
      "visitor management",
    ],
    title:
      "Smart Home Security — AI CCTV for Houses & Societies | PGAK",
    description:
      "Know your family from a stranger: intruder alerts, gate visitor logging and society-wide monitoring on the home CCTV you already own.",
    eyebrow: "Homes & societies",
    h1: "A smart home security system for the cameras you already own",
    intro:
      "A smart home security system should be silent when your family walks in and loud when someone else does. PGAK adds that judgement to ordinary residential CCTV — recognising the people who live there, logging every visitor at the gate, and raising an instant alert when an unknown person is at the door at an hour they shouldn't be.",
    painPoints: [
      "The camera app pings all night for moths and passing headlights, so you turned notifications off.",
      "You have no idea who rang the bell while the house was empty.",
      "Elderly parents are home alone and you're in another city.",
      "The society gate register is a notebook full of illegible names.",
    ],
    sections: [
      {
        h2: "For an individual home",
        body: "Four cameras and a DVR is the common setup, and it is enough. The intelligence goes on top.",
        points: [
          {
            h3: "Known faces, silent entry",
            text: "Enrol your family once. When they arrive, nothing happens — which is exactly what you want a security system to do most of the time.",
          },
          {
            h3: "Unknown person at the door",
            text: "An unrecognised face lingering at the gate or door raises an alert with a snapshot, so you can look before you decide.",
          },
          {
            h3: "Away mode",
            text: "Leaving for a week? Any person detected on the property escalates immediately — including to a neighbour or relative you nominate.",
          },
          {
            h3: "Elderly and child awareness",
            text: "Optional gentle alerts if someone leaves the compound at unusual hours, without cameras inside living spaces.",
          },
        ],
      },
      {
        h2: "For a housing society",
        body: "Society security fails at the gate, because the gate is a notebook and a guard who changes every six months. Face and vehicle recognition at the entrance turns that into a searchable log — residents' vehicles recognised automatically, visitors logged with a photo, and delivery traffic separated from everything else.",
        points: [
          {
            h3: "Resident vehicle recognition",
            text: "Registered vehicles are logged on entry and exit without stopping at the boom.",
          },
          {
            h3: "Visitor logging with a photo",
            text: "Every non-resident entry becomes a timestamped record with a snapshot, replacing the paper register nobody can read.",
          },
          {
            h3: "Common-area monitoring",
            text: "Parking, clubhouse, play area and pump room — alerts only for the situations you define, not for children playing.",
          },
        ],
      },
      {
        h2: "Privacy inside your own home",
        body: "Processing runs on a device in the house. Video does not leave your premises unless you send a clip yourself, and face data is stored as a template rather than a photo album. For a system that watches your family, this matters more than any feature.",
      },
    ],
    stats: [
      { value: "4", label: "Cameras is enough for most homes" },
      { value: "0", label: "Video leaves your home by default" },
      { value: "24×7", label: "Gate and entry monitoring for societies" },
    ],
    faqs: [
      {
        q: "Do I need special AI cameras for my home?",
        a: "No. If you already have CCTV with a DVR, PGAK almost certainly works with it. The intelligence runs on an on-site processing unit alongside the cameras you own; the assessment confirms suitability before anything is quoted.",
      },
      {
        q: "Will it stop alerting me about my own family?",
        a: "Yes — that's the point. Enrolled family members are recognised and pass silently. Alerts are reserved for unknown people, which is what makes the notifications worth keeping switched on.",
      },
      {
        q: "Is my family's video going to a cloud server?",
        a: "Not by default. Processing happens on an edge device inside the home, so footage stays on your premises. Only clips you deliberately share leave the house.",
      },
      {
        q: "Can our housing society use this at the main gate?",
        a: "Yes, and it's one of the most common deployments. Resident vehicles are recognised automatically and every visitor entry becomes a searchable record with a photo instead of a line in a register.",
      },
    ],
    related: [
      "school-security",
      "ai-cctv-for-offices",
      "smart-perimeter-protection",
      "cctv-installation-company",
      "anpr-number-plate-recognition",
    ],
    insights: [
      "how-many-of-your-cameras-can-actually-recognize-a-face",
      "1000-alerts-only-one-is-real",
    ],
  },

  {
    slug: "school-security",
    group: "security",
    navLabel: "Schools",
    primaryKeyword: "school security system",
    relatedKeywords: [
      "campus CCTV",
      "student attendance system",
      "school gate monitoring",
      "unauthorised visitor detection",
      "AI CCTV camera",
    ],
    title:
      "School Security System — AI CCTV for Campus Gates | PGAK",
    description:
      "Visitor logging at the gate, staff attendance and after-hours grounds alerts, evaluated on existing campus CCTV with data kept to the minimum needed.",
    eyebrow: "Schools & campuses",
    h1: "School security that knows who belongs on campus",
    intro:
      "A school security system has one job above all others: knowing, at any moment, whether the people on campus are supposed to be there. PGAK's analytics can be evaluated on the campus CCTV a school already has — logging visitors at the gate, flagging people lingering near entrances during school hours, and alerting on people on the grounds after the last bell. We do not recommend enrolling children's faces.",
    painPoints: [
      "Anyone can walk through the gate during drop-off and nobody would be certain.",
      "Attendance is taken on paper in thirty classrooms and reconciled hours later.",
      "Parents ask what happened at 2pm and the answer is a shrug.",
      "The grounds are empty and unwatched from 6pm to 7am.",
    ],
    sections: [
      {
        h2: "At the gate, during school hours",
        body: "Drop-off and pick-up are the two windows where a campus is most open and least controllable. Alerts at the gate can give the guard a second pair of eyes while a queue of two hundred parents demands attention.",
        points: [
          {
            h3: "Unknown-adult alerts",
            text: "A person loitering near a gate or entrance during school hours can be flagged to the front office with a snapshot for a human to judge — evaluated at your gate.",
          },
          {
            h3: "Staff recognition, not student recognition",
            text: "Where the school chooses face recognition, it can be evaluated for adult staff who consent. We do not recommend enrolling children's faces; visitors are handled by a snapshot log at the gate that a person checks.",
          },
          {
            h3: "Vehicle logging",
            text: "Buses, staff cars and visitor vehicles can be logged at entry and exit.",
          },
        ],
      },
      {
        h2: "Attendance: staff at the gate, students on the register",
        body: "Face-based attendance can be evaluated for staff at the gate. For students, we do not recommend face templates — the class register remains the record, and the gate log shows who came through and when.",
      },
      {
        h2: "After hours: the campus becomes a perimeter",
        body: "Schools are attractive targets when empty — electronics, equipment, copper. Once the campus closes, a person detected on the grounds can raise an alert to the principal and the security contact, with a clip attached — evaluated on your cameras.",
      },
      {
        h2: "Safeguarding and privacy",
        body: "This is a school, so the bar is higher. Processing stays on-premises, cameras go on gates, corridors and grounds rather than in classrooms or any private area, children's faces are not enrolled, any staff enrolment and its retention are agreed in writing, and access is restricted to named staff. Every one of those is a policy question as much as a technical one, and we set it up with you rather than around you.",
      },
    ],
    stats: [
      { value: "Gate log", label: "Who came through, and when — without enrolling children" },
      { value: "On-site", label: "All processing — no student video in a cloud" },
      { value: "After hours", label: "Grounds alerts, evaluated on your cameras" },
    ],
    faqs: [
      {
        q: "Are cameras placed inside classrooms?",
        a: "We recommend against it and it isn't needed. Gates, corridors, entrances, grounds and perimeters give you the security and attendance value without putting cameras in learning or private spaces.",
      },
      {
        q: "How is students' face data protected?",
        a: "We do not recommend enrolling students' faces at all — the safest face data is data that is never collected. Processing runs on a device at the school, so video stays on campus by default, and only named staff can access the system. If a school chooses staff recognition, what is stored and for how long is agreed in writing.",
      },
      {
        q: "Can it flag an unknown adult near the school gate?",
        a: "It can be evaluated at your gate. A person who lingers near an entrance during school hours can be flagged to the front office with a snapshot for a human to judge — without enrolling children.",
      },
      {
        q: "Does it replace our attendance registers?",
        a: "We do not recommend replacing student registers with face recognition. A gate log can sit alongside the register, and staff attendance at the gate can be evaluated separately.",
      },
    ],
    related: [
      "hospital-security",
      "residential-security",
      "smart-perimeter-protection",
      "attendance-system-for-schools",
      "commercial-cctv",
    ],
    insights: [
      "how-many-of-your-cameras-can-actually-recognize-a-face",
      "stop-threats-before-they-happen",
    ],
  },

  {
    slug: "hospital-security",
    group: "security",
    navLabel: "Hospitals",
    primaryKeyword: "hospital security system",
    relatedKeywords: [
      "healthcare CCTV",
      "patient safety monitoring",
      "restricted ward access",
      "hospital visitor management",
      "AI CCTV camera",
    ],
    title:
      "Hospital Security System — AI CCTV for Wards & Wings | PGAK",
    description:
      "Restricted-area alerts for pharmacies and stores, and visitor logging at entrances, evaluated on existing hospital CCTV. Not patient monitoring.",
    eyebrow: "Hospitals & healthcare",
    h1: "Hospital security for a building that never closes",
    intro:
      "A hospital security system has to work in a building with no closing time, no fixed visitor list and several rooms that only a handful of people should ever enter. PGAK's analytics can be evaluated on existing healthcare CCTV for that job — alerts when someone enters a pharmacy, drug store or other restricted area outside agreed rules, and logging visitors at entrances. It is a security tool, not a clinical or patient-monitoring system.",
    painPoints: [
      "Pharmacy and drug-store access is controlled by a key and a hope.",
      "Visitor numbers are uncountable and unrestricted after visiting hours.",
      "Aggression at reception and casualty escalates before anyone responds.",
      "Records rooms and stores are entered and nobody can say who went in.",
    ],
    sections: [
      {
        h2: "Restricted areas that are actually restricted",
        body: "Pharmacies, drug stores, ICUs, neonatal units, records rooms and biomedical stores can each have their own entry rules, evaluated at your site. Entry outside those rules can raise an alert with a clip — a record that a key copied twice never gives you.",
        points: [
          {
            h3: "Pharmacy and controlled-substance stores",
            text: "Entries can be logged with a snapshot and timestamp, and entry outside the agreed rules raised as an alert.",
          },
          {
            h3: "ICU and neonatal units",
            text: "Alerts on entry to high-sensitivity areas outside agreed rules can be evaluated — as a security record, not patient monitoring.",
          },
          {
            h3: "Records and biomedical rooms",
            text: "An entry log with snapshots; whether it meets your audit requirements is for your own governance to confirm.",
          },
        ],
      },
      {
        h2: "Entrances and visitor flow",
        body: "Visitors can be logged with a snapshot, and people entering ward corridors outside visiting hours can be flagged for security to check. Any staff recognition is evaluated at your site with consent. It can supplement a visitor register that, in practice, nobody ever reads.",
      },
      {
        h2: "What it is not",
        body: "It is not a clinical or patient-monitoring system, and it should not be relied on to detect falls, wandering or a patient's condition — those remain clinical responsibilities. At reception and casualty, the security value is alerts on defined areas and times that the security desk can act on, evaluated at your site.",
      },
      {
        h2: "Patient privacy is the constraint, not an afterthought",
        body: "Cameras belong in corridors, entrances, stores and common areas — not in treatment rooms, wards where patients are exposed, or anywhere with a reasonable expectation of privacy. Processing stays on hospital premises, access is role-restricted, and retention windows are set explicitly. We configure the deployment around your clinical governance policy.",
      },
    ],
    stats: [
      { value: "Restricted areas", label: "Entry alerts, evaluated at your site" },
      { value: "On-site", label: "Processing — patient video stays in the hospital" },
      { value: "Per-room", label: "Entry rules for each sensitive area, agreed in writing" },
    ],
    faqs: [
      {
        q: "Where should cameras not be placed in a hospital?",
        a: "Treatment rooms, patient bays, toilets and changing areas — anywhere with a reasonable expectation of privacy. The security value sits in corridors, entrances, pharmacies, stores and common areas, and that's where we deploy.",
      },
      {
        q: "Can it control access to the pharmacy?",
        a: "It monitors and alerts rather than physically locking. Entries can be logged with a snapshot, and entry outside the agreed rules can raise an alert with a clip — evaluated at your site before anything relies on it.",
      },
      {
        q: "Does patient video go to a cloud service?",
        a: "No. Processing runs on edge hardware inside the hospital and video stays on your premises by default, which is usually a requirement of the clinical governance policy rather than a preference.",
      },
      {
        q: "Can it help with aggression at reception or casualty?",
        a: "Not as a behavioural judgement — PGAK has no published evidence for detecting aggression. What can be evaluated at your site is an alert on people in a defined area at defined times, for the security desk to judge.",
      },
    ],
    related: [
      "school-security",
      "ai-cctv-for-offices",
      "ai-intruder-detection",
      "cctv-installation-company",
      "commercial-cctv",
    ],
    insights: [
      "how-many-of-your-cameras-can-actually-recognize-a-face",
      "nobody-can-watch-120-camera-feeds",
    ],
  },

  {
    slug: "smart-perimeter-protection",
    group: "security",
    navLabel: "Perimeter protection",
    primaryKeyword: "smart perimeter protection",
    relatedKeywords: [
      "virtual fence detection",
      "perimeter intrusion detection system",
      "boundary breach alerts",
      "AI CCTV camera",
      "trespass detection",
    ],
    title:
      "Perimeter Intrusion Detection System on CCTV | PGAK",
    description:
      "Evaluate virtual boundaries on compatible CCTV. Confirm usable day/night views, alert delivery, site preparation and any proposed siren integration.",
    eyebrow: "Perimeter protection",
    h1: "Smart perimeter protection — a fence that reports itself",
    intro:
      "Evaluate a virtual boundary on selected compatible cameras along a wall, yard or access route. Agree the objects, direction, hours and response owner, then test missed events, nuisance alerts and actual message receipt under representative day and night conditions. Existing barriers and security procedures remain part of the site plan.",
    painPoints: [
      "The condition, maintenance needs and coverage of existing boundary equipment are unclear.",
      "The old perimeter alarm fires so often at night that the guard disabled it.",
      "A one-kilometre boundary is covered by one guard at one gate.",
      "You learn about the breach from the damage, not from an alert.",
    ],
    sections: [
      {
        h2: "Define the boundary and test conditions",
        body: "A virtual line or zone can describe the event you want to review. Suitability depends on camera detail, angle, lighting, stream access and processing capacity. Agree configuration changes, retesting and support charges in the written scope; a drawn boundary alone does not establish usable coverage.",
        points: [
          {
            h3: "Line-crossing detection",
            text: "Define the object type, crossing direction and time window. Test permitted entries, exits and missed crossings against an independent event log.",
          },
          {
            h3: "Zone intrusion",
            text: "For an agreed yard or restricted area, confirm the supported object and zone rule. Record occlusion and missed events; retain the site’s access and safety procedures.",
          },
          {
            h3: "Loitering along the boundary",
            text: "A dwell rule can flag time spent in a defined area for review. Agree the threshold and legitimate exceptions; duration alone does not establish intent.",
          },
          {
            h3: "Schedules per boundary",
            text: "The dispatch gate is busy until 8pm and should be silent after; the substation should be alarmed all day. Each boundary has its own hours.",
          },
        ],
      },
      {
        h2: "Filtering is what makes it survivable",
        body: "Object classification and filters can help reduce unwanted alerts, but rain, insects, headlights, foliage and partly obscured objects can still affect the result. Test the proposed camera and configuration through the conditions that matter, recording false alerts and missed events as well as useful detections. A recipient should review the evidence before deciding what happened.",
      },
      {
        h2: "Response, not just notification",
        body: "If the project needs a siren, light or announcement, confirm the exact supported output, interface, power supply and authorised operating procedure. Test the action and actual recipient acknowledgement separately from detection. Availability and safe operation must be agreed for the proposed equipment.",
      },
      {
        h2: "Plan coverage and site preparation",
        body: "Start with the priority stretches and map the required view, target detail, lighting and obstructions. Existing cameras may be reusable, but repositioning, additional views, power, networking or cabling can still be needed. Tie the proposed equipment and installation work to the coverage plan before extending the system.",
      },
    ],
    stats: [
      { value: "Site-defined", label: "Agree the zone, schedule and acceptance test" },
      { value: "Scope-dependent", label: "Confirm camera, power, network and cabling work" },
      { value: "Measured on site", label: "Record detection and actual message receipt separately" },
    ],
    faqs: [
      {
        q: "Is this different from AI intruder detection?",
        a: "Both can use evaluated person or vehicle rules. A perimeter assessment adds the route geometry, overlapping views, day/night conditions and responsibility for each stretch. Any linked siren or light requires its own confirmed interface and acceptance test.",
      },
      {
        q: "How is virtual fencing different from beam sensors?",
        a: "A beam and a camera evaluate different signals and have different installation and maintenance requirements. Camera analytics depend on a usable image, suitable processing and configured rules. Compare the proposed coverage, false and missed events, power, network, cabling and maintenance scope at the actual boundary; existing protective equipment should be assessed by the responsible site team.",
      },
      {
        q: "Will wind, rain or animals trigger it?",
        a: "They can still cause unwanted or missed detections depending on the image, object and configuration. Include representative weather, moving vegetation, headlights and legitimate activity in the pilot. Record results and agree any adjustments and review period in the project scope.",
      },
      {
        q: "Can it trigger a siren or light, not just my phone?",
        a: "This depends on the proposed equipment and integration. Confirm the output/interface, local power and approved operating procedure, then test the device action and phone receipt separately. Do not assume that a camera alert includes a supported siren or lighting connection.",
      },
      {
        q: "How long a perimeter can this cover?",
        a: "Coverage follows the required target detail, view geometry, lighting, obstructions, supported streams and processing capacity. A view of the whole boundary may still miss usable detail at its far edge. Confirm each stretch with representative tests and record additional equipment or cabling needs in the quotation.",
      },
    ],
    alsoSee: [
      { href: "/ai-video-analytics/security", label: "Ai Alerto AI Security for multi-site enterprises" },
    ],
    related: [
      "ai-intruder-detection",
      "factory-security",
      "ai-cctv-for-warehouses",
      "video-analytics-software",
      "industrial-cctv",
    ],
    insights: [
      "stop-threats-before-they-happen",
      "1000-alerts-only-one-is-real",
      "your-dvr-records-the-theft-it-doesnt-stop-it",
      "cctv-camera-tampering-detection",
      "ai-cctv-vs-security-guard-cost",
    ],
  },
  {
    slug: "biometric-attendance",
    group: "attendance",
    navLabel: "Biometric attendance",
    primaryKeyword: "biometric attendance",
    relatedKeywords: [
      "biometric attendance system",
      "fingerprint attendance system",
      "face recognition attendance",
      "ai cctv camera for attendance",
      "ai attendance system",
    ],
    title:
      "Biometric Attendance Without a Separate Machine | PGAK",
    description:
      "Queues at shift change, worn fingers that won't read, a register that still gets fudged. Mark attendance from the CCTV already on your wall.",
    eyebrow: "Attendance",
    h1: "Biometric attendance, without anyone stopping to touch a machine",
    intro:
      "Biometric attendance was supposed to end the fudged register. On most Indian sites it just moved the problem: a single fingerprint reader at the gate, forty people queuing behind it at 9am, and half a dozen whose fingers never read cleanly. PGAK marks attendance from the CCTV cameras you already own — a face, recognised as the person walks in, logged with a timestamp and a photo, with nobody breaking stride.",
    painPoints: [
      "Shift change turns into a twenty-minute queue at one fingerprint reader.",
      "Fingers that are wet, cut, worn from manual work or simply dry get rejected again and again.",
      "The machine is at the main gate, so anyone entering another way is invisible to it.",
      "You still keep a paper register as a backup — which means you are running two systems and trusting neither.",
      "Payroll day becomes an argument, because nobody can prove who was actually on site.",
    ],
    sections: [
      {
        h2: "Why fingerprint attendance fails on real sites",
        body: "Fingerprint readers are cheap and everywhere, and on an office floor of thirty people they mostly work. The failure shows up where the workforce is large, the hands are working hands, and everyone arrives inside the same ten minutes.",
        points: [
          {
            h3: "Worn and damaged fingerprints",
            text: "Manual work wears down ridge detail. Masons, machinists, loaders and kitchen staff routinely fail fingerprint capture — and the person who fails is asked to try five times while a queue builds behind them.",
          },
          {
            h3: "One reader, one chokepoint",
            text: "A reader handles one person every three to six seconds at best. Two hundred workers arriving at once is a queue measured in tens of minutes, every single shift.",
          },
          {
            h3: "It only sees one door",
            text: "The reader records the gate it is bolted to. Side entrances, the loading bay and the canteen exit are all outside its world, which is exactly where mid-shift disappearances happen.",
          },
        ],
      },
      {
        h2: "How face-based attendance works on cameras you already have",
        body: "PGAK does not sell you an attendance machine. It reads the cameras already pointed at your entrances, recognises enrolled faces as people walk past at normal walking pace, and writes the attendance record itself.",
        points: [
          {
            h3: "Enrol once, from a phone",
            text: "Each employee is registered with a short guided face scan. No queue, no dedicated enrolment hardware, and the scan can be done by the employee on their own phone.",
          },
          {
            h3: "Recognition at walking pace",
            text: "There is no stopping, no touching and no queue, because the camera is doing the work. Several people can walk in together and each is logged separately.",
          },
          {
            h3: "Every camera becomes a check-in point",
            text: "Because it is software on your existing estate, the side gate and the loading bay can mark attendance too — not just the one door a machine was bolted to.",
          },
          {
            h3: "The record carries its own proof",
            text: "Each entry stores the time and the frame the recognition came from. When payroll is disputed, you look at the photo instead of arguing about the register.",
          },
        ],
      },
      {
        h2: "What it does not do",
        body: "Four limits that matter on a plant floor, stated before anyone commits.",
        points: [
          {
            h3: "It is not a camera supplier",
            text: "Nothing here sells, replaces or repositions hardware. A camera aimed at the wrong part of the yard goes on watching the wrong part of the yard.",
          },
          {
            h3: "It does not prevent shrinkage",
            text: "It shortens the distance between an event and somebody knowing about it, from the next stocktake to the same shift. That is the whole claim.",
          },
          {
            h3: "It needs the site connected",
            text: "Power and a working link at the plant are what carry an alert out. Without them the recorder keeps recording and nobody is told.",
          },
          {
            h3: "Spanish is not covered yet",
            text: "The interface is English. For a floor team working entirely in Spanish that is a real gap to weigh, not a detail.",
          },
        ],
      },
      {
        h2: "Attendance that feeds payroll instead of fighting it",
        body: "An attendance record is only worth having if it reaches the person who runs payroll without being retyped. PGAK's attendance data flows straight into shift, overtime and payroll views, so the hours that were actually worked are the hours that get paid.",
        points: [
          {
            h3: "Shifts and overtime calculated, not counted by hand",
            text: "Late marks, half days and overtime are derived from the same log the camera wrote, so there is one version of the truth.",
          },
          {
            h3: "The same cameras still do security",
            text: "The estate you are using for attendance is the estate watching your perimeter, your loading bay and your stock room. You are not paying for a second system.",
          },
        ],
      },
    ],
    stats: [
      { value: "0", label: "new attendance machines to buy" },
      { value: "Walk-through", label: "no stopping, no touching, no queue" },
      { value: "Every camera", label: "can become a check-in point" },
      { value: "Photo-backed", label: "every attendance record carries its frame" },
    ],
    faqs: [
      {
        q: "Can biometric attendance work without a fingerprint machine?",
        a: "Yes. Face recognition running on your existing CCTV cameras marks attendance as people walk in, so there is no reader to buy, mount, maintain or queue at. The camera does the identification and writes the record itself.",
      },
      {
        q: "Why do fingerprint attendance systems fail in factories?",
        a: "Three reasons dominate: manual work wears down fingerprint ridges so scans get rejected, one reader creates a queue when hundreds of workers arrive in the same ten minutes, and a reader only records the single door it is fixed to. Face recognition on existing cameras removes all three, because there is no contact, no single chokepoint and no limit of one entry point.",
      },
      {
        q: "Is face recognition attendance legal in India?",
        a: "Yes, with consent and disclosure. Facial data is personal data under the Digital Personal Data Protection Act, so employees must be informed what is being collected, why, and how long it is kept. Employers should publish an internal notice and keep retention to what payroll actually requires.",
      },
      {
        q: "Do we need to replace our CCTV cameras?",
        a: "Usually not. The determining factor is whether a camera gets a reasonably lit, reasonably front-on view of faces at the entrance. Cameras mounted high and looking down at the tops of heads need repositioning; most entrance cameras at normal mounting height are already usable.",
      },
      {
        q: "Can people cheat face attendance the way they share fingerprints?",
        a: "Buddy punching is far harder, because the record stores the actual frame the recognition came from. If a mark is disputed you look at the photograph of who walked through, rather than trusting that the right finger was on the reader.",
      },
    ],
    related: [
      "face-recognition-attendance-system",
      "factory-security",
      "ai-cctv-for-offices",
      "attendance-system-for-offices",
      "multi-site-cctv-monitoring",
    ],
    insights: [
      "why-biometric-attendance-machines-fail-at-the-factory-gate",
      "face-recognition-attendance-vs-biometric-machine",
      "is-ai-cctv-legal-in-india-dpdp-act",
      "aadhaar-based-attendance-and-aebas-explained",
      "attendance-records-law-india",
      "replace-attendance-register-with-camera",
    ],
  },
  {
    slug: "face-recognition-attendance-system",
    group: "attendance",
    navLabel: "Face recognition attendance",
    primaryKeyword: "face recognition attendance system",
    relatedKeywords: [
      "face attendance system",
      "attendance system using face recognition",
      "face id attendance system",
      "face detection attendance system",
      "camera based attendance system",
    ],
    title:
      "Face Recognition Attendance System for CCTV | PGAK",
    description:
      "No terminal to queue at: PGAK recognises enrolled faces on your existing entrance cameras and writes a photo-backed record as people walk in.",
    eyebrow: "Attendance",
    h1: "Face recognition attendance using existing CCTV",
    intro:
      "A face recognition attendance system replaces the queue at the fingerprint reader with a camera that simply watches people walk in. PGAK runs face recognition on the CCTV cameras already mounted at your entrances — each enrolled person is recognised at walking pace and logged with a timestamp and the exact frame, so the register fills itself and every entry carries its own proof.",
    painPoints: [
      "Two hundred workers, one biometric terminal, and a queue that eats twenty minutes of every shift.",
      "Wet, worn or dusty fingers that the reader rejects three times before giving up.",
      "Proxy punching — one person carrying two thumbs' worth of attendance.",
      "A machine at the main gate that never sees who came in through the side.",
      "Payroll disputes that come down to a spreadsheet cell nobody can prove.",
    ],
    sections: [
      {
        h2: "How face recognition attendance actually works",
        body: "The software uses compatible camera feeds. The assessment confirms camera placement, lighting and any on-site processing hardware needed.",
        points: [
          {
            h3: "Enrol each person once, from a phone",
            text: "A short guided face scan builds the reference. No enrolment hardware, no visit to an office — the scan can be done on the employee's own phone.",
          },
          {
            h3: "The entrance camera does the identification",
            text: "As people walk through, faces are matched against the enrolled list. Several people can enter together; each is logged separately, at normal walking pace, without stopping or touching anything.",
          },
          {
            h3: "Every record carries its frame",
            text: "Each attendance entry stores the exact image the recognition came from. A disputed half-day is settled by looking at the photograph, not by arguing about the register.",
          },
          {
            h3: "The log flows into shifts and payroll",
            text: "Late marks, half days and overtime are derived from the same camera-written log, so the hours actually worked are the hours paid — with no retyping in between.",
          },
        ],
      },
      {
        h2: "Face recognition vs a face attendance machine",
        body: "Wall-mounted face attendance machines fix the hygiene problem of fingerprints but keep every other limitation: one device, one door, one queue, and a per-door hardware cost every time you want to cover another entrance. Camera-based recognition inverts that — every camera you own is a potential check-in point, the side gate and loading bay included, and adding coverage is a software change rather than a purchase order.",
      },
      {
        h2: "What honest vendors admit about accuracy",
        body: "Face recognition needs a reasonably lit, reasonably front-on view. A camera mounted very high and looking at the tops of heads will not identify anyone reliably until it is repositioned — we check this during the free feasibility review rather than promising a blanket accuracy number. Indian sites also sit under the DPDP Act: employees must be told what is collected and why, and facial data must be kept no longer than payroll needs.",
      },
    ],
    stats: [
      { value: "0", label: "terminals to buy, mount or maintain" },
      { value: "Walk-through", label: "recognition at normal walking pace" },
      { value: "Every entrance", label: "any camera can mark attendance" },
      { value: "Photo-backed", label: "each record stores its own frame" },
    ],
    faqs: [
      {
        q: "How does a face recognition attendance system work?",
        a: "Employees are enrolled once with a short face scan. Software then matches faces seen by your entrance cameras against that enrolled list, and writes an attendance record — time, person and the camera frame — as each person walks in. No terminal, card or fingerprint is involved.",
      },
      {
        q: "Do we need special cameras for face recognition attendance?",
        a: "Usually not. The deciding factor is placement, not the camera's age: it needs a reasonably lit, roughly face-height view of the entrance. Most existing entrance cameras qualify, and the ones that don't typically just need remounting.",
      },
      {
        q: "Can face recognition attendance stop proxy attendance?",
        a: "It makes proxy attendance far harder than fingerprints or cards, because every record stores the photograph it came from. If a mark is questioned, you look at who actually walked through — there is no thumb or card to hand to a friend.",
      },
      {
        q: "Is a face recognition attendance system legal in India?",
        a: "Yes, with informed consent. Facial data is personal data under the Digital Personal Data Protection Act, so employees must be told what is collected, why, and for how long it is kept. A simple internal notice at rollout covers this; retention should match what payroll actually needs.",
      },
      {
        q: "What happens if someone is not recognised?",
        a: "Unrecognised faces are flagged for review rather than silently dropped — an admin sees the frame and can mark the person manually while the enrolment photo is improved. The system is designed so a miss costs a tap, not a day's wages.",
      },
    ],
    related: [
      "biometric-attendance",
      "factory-security",
      "ai-cctv-for-offices",
      "attendance-system-for-warehouses",
    ],
    insights: [
      "face-recognition-attendance-vs-biometric-machine",
      "why-biometric-attendance-machines-fail-at-the-factory-gate",
      "is-ai-cctv-legal-in-india-dpdp-act",
      "aadhaar-based-attendance-and-aebas-explained",
      "how-to-stop-proxy-attendance",
      "what-to-check-before-buying-attendance-system",
    ],
  },
  {
    slug: "cctv-installation-company",
    group: "platform",
    journey: "new-install",
    offer: {
      label: "Request a CCTV project assessment",
      note: "For a site with no cameras yet, or one being rebuilt. We work out what each area has to see, then quote it as itemised lines — cameras, cabling, recording, networking, processing, commissioning and support.",
    },
    navLabel: "CCTV installation",
    primaryKeyword: "CCTV installation company",
    relatedKeywords: [
      "cctv installation companies near me",
      "cctv companies near me",
      "camera installation service near me",
      "cctv camera providers near me",
      "cctv installation service",
    ],
    title:
      "CCTV Installation Company — Itemised Quotes | PGAK",
    description:
      "New factory, warehouse or office? A designed CCTV system with AI alerts, every line itemised. Availability and timelines are confirmed per project.",
    eyebrow: "Installation & service",
    h1: "A CCTV installation company for alerts, not just footage",
    intro:
      "Most CCTV installation companies wire up cameras, hand over a recorder password (sometimes not even that) and disappear. PGAK is a CCTV installation company with a different end state: when we leave, your cameras don't just record — they tell you, on your phone, when a person crosses a line they shouldn't. Installation availability, delivery arrangements and timelines are confirmed for your project before quotation.",
    painPoints: [
      "The last installer vanished after handover — four cameras have been dark for months.",
      "Nobody gave you the recorder's admin password, so you can't change anything.",
      "The quote was one bundled per-camera number, impossible to compare with anyone else's.",
      "Sixteen cameras record all day, and the first time anyone watches is after something goes wrong.",
      "\"Same day service\" turned out to mean same week, if the phone was answered at all.",
    ],
    sections: [
      {
        h2: "What our installation actually includes",
        body: "An install is a system, not a box count. Every PGAK installation is quoted with the parts itemised — cameras where needed, cabling and power runs, the recorder, storage sized to your real retention need — and handed over with you owning every password.",
        points: [
          {
            h3: "Reuse before replace",
            text: "If your existing cameras are serviceable, we keep them. The intelligence runs in software, so a working camera rarely needs to be thrown away to get modern alerts.",
          },
          {
            h3: "Placement designed for detection",
            text: "Cameras are positioned for what they must detect — the boundary wall, the loading bay, the entrance where attendance is marked — not just for coverage on a floor plan.",
          },
          {
            h3: "Two weeks of tuning after handover",
            text: "Detection zones, alert schedules and who-gets-notified are configured and then tuned against real traffic, so alerts stay trusted instead of getting muted in week one.",
          },
          {
            h3: "You own the system",
            text: "Admin passwords, camera credentials and recorder access are handed over in writing on day one. If we ever part ways, everything keeps working and everything is yours.",
          },
        ],
      },
      {
        h2: "Where we install",
        body: "PGAK is based in Ludhiana, Punjab, and takes installation enquiries from across India. Installation availability, delivery arrangements and timelines are confirmed for your project before quotation. Before you sign any installation contract — ours or anyone else's — ask who will carry out the work on site and who will answer the phone when a camera goes dark, and get both in writing.",
      },
      {
        h2: "Questions to ask any CCTV installation company",
        body: "Ask who owns the recorder password. Ask for the response time to a dead camera in hours, in writing. Ask for cabling and storage as separate line items. Ask what happens when the disk fills. And ask to see a live system they installed more than a year ago. We published our full checklist — including the answers we give — in our buying guide, because a customer who compares carefully tends to choose the installer who tunes and stays.",
      },
    ],
    stats: [
      { value: "Itemised", label: "cameras, cabling, storage and support quoted as separate lines" },
      { value: "Day one", label: "you own every password, in writing" },
      { value: "2 weeks", label: "of post-install tuning included" },
      { value: "AI alerts", label: "every install ships with detection, not just recording" },
    ],
    faqs: [
      {
        q: "What should a CCTV installation quotation include?",
        a: "Separate lines for cameras, cabling and power runs, the recorder, storage sized to how many days of footage you need, network equipment, AI setup, commissioning, handover and support — with what is included, what is optional and what is excluded. A single bundled per-camera figure makes proposals impossible to compare.",
      },
      {
        q: "We are building a new site. When should we plan the CCTV?",
        a: "Before the electrical and network cabling is finalised. Camera positions, cable routes, power points and where the recorder and processing unit sit are far cheaper to design into a new building than to add afterwards. Share drawings or a site walk-through early and the coverage plan can follow the layout.",
      },
      {
        q: "Do you install new CCTV cameras or only add software to existing ones?",
        a: "Both. If you have no cameras, we design and install the full system. If you already have cameras, we reuse every serviceable one and add the intelligence layer — most sites end up with a mix of kept cameras, a few repositioned ones, and new units only where coverage is genuinely missing.",
      },
      {
        q: "Which areas does your CCTV installation service cover?",
        a: "PGAK is based in Ludhiana, Punjab, and takes enquiries from across India. Installation availability, delivery arrangements and timelines are confirmed for your project before quotation — tell us the project city and we will say plainly whether and how we can deliver there.",
      },
      {
        q: "How much does CCTV installation cost?",
        a: "It depends on camera count, cable runs and storage needs, which is why we quote per site with every line itemised — cameras, cabling, power, recorder, storage and support listed separately so you can compare our quote against anyone's. The survey and quote are free.",
      },
      {
        q: "What makes PGAK different from a local CCTV installer?",
        a: "PGAK starts with the event you need to review, then checks whether the proposed cameras and configuration can support it. Agree any person or vehicle detection, boundary alerts, camera-health checks, notification route and tuning period in the written scope. At handover, check the selected functions and actual receipt separately; these features are not assumed to be included in every installation.",
      },
      {
        q: "Can you take over a CCTV system another company installed?",
        a: "Yes, and it is common. We audit what is installed, recover or reset access you should have been given, restore dead cameras where the cabling allows, and add the alerting layer on top of the estate you already paid for.",
      },
    ],
    related: [
      "factory-security",
      "ai-cctv-for-warehouses",
      "industrial-cctv",
      "anpr-number-plate-recognition",
      "ai-intruder-detection",
      "commercial-cctv",
    ],
    insights: [
      "how-to-choose-a-cctv-installation-company",
      "your-dvr-records-the-theft-it-doesnt-stop-it",
      "where-to-place-cctv-cameras-for-ai-detection",
      "ai-cctv-price-in-india-what-it-should-cost",
      "cctv-amc-what-should-it-include",
      "does-ai-cctv-work-without-internet",
    ],
  },
  {
    slug: "video-analytics-software",
    group: "platform",
    offer: {
      label: "Check which of my cameras can run PGAK analytics",
      note: "Send us your camera list or a few stream details. You get back which cameras can carry analytics as they stand, which need repositioning, and which cannot do the job whatever we run on them.",
    },
    navLabel: "Video analytics software",
    primaryKeyword: "video analytics software",
    relatedKeywords: [
      "video analytics solutions",
      "CCTV video analytics",
      "AI video analytics",
      "video analytics for CCTV cameras",
      "intelligent video analytics",
    ],
    title:
      "AI Video Analytics Software for Your Existing CCTV | PGAK",
    description:
      "Person and vehicle alerts, boundary detection, attendance and camera-health checks, evaluated on compatible CCTV. We check your own feeds first, then quote.",
    eyebrow: "Platform",
    h1: "AI video analytics software for existing CCTV cameras",
    intro:
      "Video analytics software is the difference between cameras that record and cameras that report. PGAK analyses compatible streams from your existing CCTV — classifying people and vehicles, watching the boundaries you draw, recognising enrolled faces for attendance — and turns the events that matter into alerts on your phone while there is still time to act.",
    painPoints: [
      "Footage is only ever reviewed after something has already gone wrong.",
      "The recorder's built-in motion detection cried wolf for a week, so it was muted.",
      "Nobody knows a camera has died until the day its footage is needed.",
      "Vendors promise '99% accuracy' but go quiet when asked about your cameras, your lighting, your mounting heights.",
    ],
    sections: [
      {
        h2: "What the software actually detects",
        body: "Every capability below runs on your existing camera estate — the same streams your recorder already receives.",
        points: [
          {
            h3: "Person & vehicle classification",
            text: "The foundation. A moving object is identified as a person, vehicle or animal before any rule fires — which is why a swaying branch or a stray dog doesn't wake you at 2am.",
          },
          {
            h3: "Boundary & zone intrusion",
            text: "Draw a line on a camera view — compound wall, loading bay, stock room door — and get an alert with a snapshot the moment the wrong class of object crosses it during the hours you chose.",
          },
          {
            h3: "Face-recognition attendance",
            text: "Enrolled employees are recognised at the entrance and logged with a photo-backed record, replacing the queue at the biometric machine entirely.",
          },
          {
            h3: "Camera health & tamper watch",
            text: "A lost connection, an obscured image and a changed camera view are different faults. Ask which the proposed equipment can report and which require a person to check. A disconnect/reconnect test does not establish obstruction or camera-movement detection; agree a separate representative check for each supported function and verify actual message receipt.",
          },
        ],
      },
      {
        h2: "Why analytics beats the motion detection you already muted",
        body: "Your DVR's motion detection compares pixels between frames, so rain, moths and headlights all fire it — which is why every site we visit has it switched off. Analytics classifies the object first and applies your rules second. The practical result is a system whose notifications people still read in month six, because the alerts have stayed worth reading.",
      },
      {
        h2: "Deployment, honestly described",
        body: "An edge device at your site (or a cloud connection where bandwidth allows) picks up the streams your cameras already produce — no rewiring, no camera replacement as a precondition. A free feasibility check first confirms which of your cameras can support which capability, because a camera mounted for general coverage sometimes needs repositioning before face recognition will work on it. You get that answer before any commitment, not after.",
      },
      {
        // The brand question, answered on the page where it is asked.
        //
        // Every line here restates something the site already publishes:
        // content/insights/does-ai-work-with-tapo-imou-qubo-cameras.md for the
        // tested brands and the stream paths, and the Ludhiana FAQ in
        // lib/locations.ts for the recorder families. Nothing is new, and the
        // tested / expected-to-work distinction is carried over intact —
        // collapsing it into "works with everything" would be the one change
        // that turns honest content into a claim we cannot stand behind.
        h2: "Will it work with the cameras you already have?",
        body: "Almost always, and the badge on the camera is not what decides it. Analysis reads the RTSP stream a camera or recorder already produces, so the real question is whether yours will hand one over — most mains-powered cameras will, and most battery ones will not, whatever the brand. The free assessment answers it camera by camera rather than in general.",
        points: [
          {
            h3: "Tested by us: Tapo, Prama and Qubo",
            text: "We have connected these three ourselves. Tapo needs a Camera Account created in the app first (Device Settings → Advanced Settings → Camera Account) — the TP-Link cloud login will not authenticate. Qubo is worth one check per model, because not every unit in the range exposes a stream.",
          },
          {
            h3: "Hikvision, Dahua and CP Plus recorders",
            text: "These use the two stream-path families a scan tries first, so cameras behind them are normally found automatically once the recorder's IP address and login are entered. Prama, which we tested directly, is the Hikvision line in India and uses that same path.",
          },
          {
            h3: "Imou: expected to work, not tested by us",
            text: "Imou is part of Dahua and uses the Dahua stream path, which is also tried early — so it should behave the same way. We have not connected one ourselves, and we would rather say that than imply we have.",
          },
          {
            h3: "What genuinely cannot be used",
            text: "Cloud-only cameras that talk to nothing but their own app, and most battery models, which sleep between events and so produce no continuous stream to read. That is not a limitation of this software in particular — there is nothing for any third-party system to open.",
          },
        ],
      },
    ],
    stats: [
      { value: "Existing cameras", label: "runs on the CCTV you already own" },
      { value: "Seconds", label: "from event to alert on your phone" },
      { value: "4-in-1", label: "intrusion, attendance, counting, camera health" },
      { value: "Free", label: "feasibility check on your actual cameras" },
    ],
    faqs: [
      {
        q: "How much does AI video analytics cost per camera in India?",
        a: "PGAK bills per camera per month on the cameras you choose to make intelligent, and quotes each site rather than publishing a rate — the number moves with how many cameras you enable, which analytics run on each, how many sites report into one account, and the on-site processing hardware the site needs. Ask any vendor, including us, for those four lines separately: a single bundled per-camera figure hides whether hardware, setup and support are included. Published market figures for 'AI CCTV in India' mix standalone AI cameras, AI recorders and software subscriptions, which is why they vary so widely.",
      },
      {
        q: "Can I see what it would do on my own cameras before buying?",
        a: "Yes. The free assessment is done on your own camera streams, and you get a written answer on which cameras can support which features — and what processing hardware is needed — before any quotation. Placement and lighting decide more than the software does, so it is worth knowing camera by camera rather than assuming.",
      },
      {
        q: "What is video analytics software?",
        a: "Software that analyses camera feeds automatically and raises an event when something specific happens — a person crossing a boundary, a vehicle stopping where it shouldn't, a camera going dark. It replaces the assumption that a human is watching the wall of screens, which on real sites is almost never true.",
      },
      {
        q: "Does video analytics software work with existing CCTV cameras?",
        a: "Yes — that is PGAK's entire model. The software consumes the RTSP streams your cameras and DVR/NVR already produce. The constraint is camera placement rather than camera age: a usable view of the area you care about matters far more than the year the camera was made.",
      },
      {
        q: "Does it work with Hikvision, CP Plus, Dahua, Tapo, Prama, Qubo or Imou cameras?",
        a: "Tapo, Prama and Qubo we have connected and tested ourselves. Hikvision, Dahua and CP Plus recorders use the two RTSP stream-path families a scan tries first, so cameras behind them are normally detected automatically once the recorder's IP address and login are entered — Prama is the Hikvision line in India and uses that same path. Imou we have not tested ourselves; it is part of Dahua and uses the Dahua path, so it is expected to behave the same way. Tapo needs a Camera Account created inside the Tapo app first, because the TP-Link cloud login will not authenticate. The brand is rarely the deciding factor: what matters is whether the camera hands over an RTSP stream.",
      },
      {
        q: "Which cameras genuinely cannot be used?",
        a: "Two kinds. Cloud-only cameras, which talk to nothing but the manufacturer's own app and never expose a stream — no third-party software can read those, because there is nothing to read. And most battery-powered models, which sleep between events to save power, so there is no continuous stream to analyse; a few work when hardwired and kept awake. Age and brand are not disqualifying on their own: a ten-year-old mains-powered camera that exposes RTSP can be used, and a new cloud-only one cannot.",
      },
      {
        q: "How do I check whether my camera supports RTSP?",
        a: "Open the camera or recorder's own settings and look for a section named RTSP, ONVIF, or sometimes Network or Advanced. If there is a way to enable RTSP or set a stream port — 554 is the usual one — the camera can hand over a stream. If the manufacturer's app is the only way to see the video and no such setting exists, it is cloud-only. The free assessment does this check for you across the whole estate and reports it camera by camera.",
      },
      {
        q: "Is video analytics the same as motion detection?",
        a: "No. Motion detection reacts to pixel changes, so weather and headlights trigger it constantly. Video analytics classifies what the object is before applying your rules, which is what keeps false alarms low enough that the alerts stay switched on.",
      },
      {
        q: "Can video analytics predict incidents before they happen?",
        a: "No software honestly can, and claims otherwise deserve suspicion. What analytics does reliably is detect defined behaviours — loitering in a zone, a boundary crossed after hours, a vehicle stopped at the gate — fast enough that a human can intervene while it still matters.",
      },
      {
        q: "What does video analytics software cost in India?",
        a: "Pricing is per camera per month and quoted per site, because camera count and the capabilities you enable drive the number. The feasibility check and quote are free, and there is no hardware licence or per-feature surcharge stacked on top.",
      },
    ],
    related: [
      "ai-intruder-detection",
      "smart-perimeter-protection",
      "anpr-number-plate-recognition",
      "face-recognition-attendance-system",
      "multi-site-cctv-monitoring",
    ],
    insights: [
      "what-is-video-analytics-software",
      "how-does-ai-intruder-detection-work",
      "1000-alerts-only-one-is-real",
      "add-ai-to-existing-cctv-cameras",
      // The brand-compatibility article was missing from this page, which is
      // exactly where the question gets asked.
      "does-ai-work-with-tapo-imou-qubo-cameras",
      "ai-cctv-vs-normal-cctv",
      "cctv-camera-offline-how-to-know",
    ],
  },
  {
    slug: "attendance-system-for-factories",
    group: "attendance",
    navLabel: "Factory attendance",
    primaryKeyword: "attendance system for factory",
    relatedKeywords: [
      "factory attendance management",
      "labour attendance system",
      "shift attendance for manufacturing",
      "gate attendance factory",
      "worker attendance system",
    ],
    title:
      "Factory Attendance System — Evaluate Your Gate | PGAK",
    description:
      "Assess camera-based factory attendance on your actual gates. Test missed records, shift rules and payroll exports before deciding on rollout.",
    eyebrow: "Attendance · Manufacturing",
    h1: "Evaluate factory attendance at your gate during shift change",
    intro:
      "Factory attendance should be judged during real shift changes. PGAK can evaluate camera-based records of enrolled workers on a suitable, tested setup. The assessment checks camera views, traffic, lighting, processing hardware and human correction. Attendance functions and any payroll connection must be demonstrated and agreed in writing before rollout.",
    painPoints: [
      "Queues or repeated scans delay arrivals at a busy entrance.",
      "Some workers need repeated attempts or manual attendance corrections.",
      "Different entrances leave gaps in the attendance record.",
      "Contractor changes are difficult to reconcile with the active worker list.",
      "Missing entries or disputed hours need a clear review process before payroll.",
    ],
    sections: [
      {
        h2: "What to measure before choosing factory attendance",
        body: "Start with the actual arrival pattern, the quality of existing records and the entrances used. Compare options on the same shifts and conditions before deciding which system fits your factory.",
        points: [
          {
            h3: "Peak arrival flow",
            text: "Record arrivals, waiting time, retries and missed entries during a representative shift change. No fixed throughput or queue reduction is established for your site until it has been tested.",
          },
          {
            h3: "Records that need correction",
            text: "Log failed reads and manual corrections in your present process. Use those cases in the comparison and agree how exceptions will be reviewed without disadvantaging a worker.",
          },
          {
            h3: "Every relevant entrance assessed",
            text: "List the labour entrance, contractor gate and loading bay. An existing camera is a candidate for assessment, not an approved attendance point; its stream, view and operating conditions must be tested.",
          },
        ],
      },
      {
        h2: "What a camera-based attendance pilot should establish",
        body: "Use authorised enrolment and a permissioned test group to evaluate agreed entrances and shifts. Compare the candidate records with a checked reference, record false and missed matches, and have a person resolve ambiguous events. No PGAK attendance performance is established by this guide.",
        points: [
          {
            h3: "Enrolment and leavers",
            text: "Demonstrate how permanent and temporary workers are enrolled, corrected and removed. Agree the authorised workflow and retention rules; do not assume a phone workflow or a fixed enrolment time.",
          },
          {
            h3: "Shifts and payroll checks",
            text: "Test overnight shifts, missing entries and approved corrections against sample records. Any export or integration must be demonstrated with the named payroll system and agreed in the written scope before payroll use.",
          },
          {
            h3: "Camera and recording responsibilities",
            text: "Confirm whether each existing view is suitable and whether a different camera position or processing device is needed. Check the impact on recording and other analytics as part of the technical scope.",
          },
        ],
      },
      {
        h2: "Confirm the setup before rollout",
        body: "Review the exact camera or recorder model, firmware, stream access, lighting, viewing angle and crowding. Include normal workwear and all relevant shifts in the test. Agree authorised enrolment, access, retention and the correction process with your team before a pilot. Keep the existing attendance process until the results and payroll checks meet written acceptance criteria.",
      },
    ],
    stats: [
      {
        value: "Site test",
        label: "measure results under your working conditions",
      },
      {
        value: "Gate by gate",
        label: "check each view and stream before use",
      },
      {
        value: "Human review",
        label: "agree how missing and disputed records are corrected",
      },
      {
        value: "Written scope",
        label: "confirm hardware, functions and payroll acceptance",
      },
    ],
    faqs: [
      {
        q: "What is the best attendance system for a factory?",
        a: "Choose a system using measured results from your entrances and shifts: waiting time, missed or incorrect records, correction effort and the complete cost. Camera-based attendance can be evaluated alongside readers or your current process; this page does not establish that it outperforms them.",
      },
      {
        q: "How do you handle contractor and temporary labour?",
        a: "Include temporary workers in a permissioned pilot and demonstrate enrolment, changes, review and removal before rollout. Agree who maintains the worker list and how records are retained. The enrolment method and time must be confirmed for the proposed setup.",
      },
      {
        q: "Will it work if workers wear helmets, masks or turbans?",
        a: "Include the helmets, masks, turbans and other workwear actually used at your site in a permissioned test. Evaluate false and missed matches in the relevant light, angles and traffic. Suitability cannot be assumed from the type of head covering alone.",
      },
      {
        q: "Can it replace our fingerprint machine entirely?",
        a: "Keep your existing attendance process during evaluation. Consider a change only after the proposed setup meets written acceptance criteria for all relevant entrances and shifts, and the team has verified corrections, fallback arrangements and payroll records.",
      },
      {
        q: "Does factory attendance integrate with payroll?",
        a: "Treat payroll export or integration as a requirement to demonstrate, not an assumed feature. Name the payroll product and version, agree required fields, and test overnight shifts, corrections and duplicate records. Confirm the result and any limitations in the written scope before using it for pay.",
      },
    ],
    related: [
      "biometric-attendance",
      "face-recognition-attendance-system",
      "factory-security",
      "attendance-system-for-construction-sites",
    ],
    insights: [
      "why-biometric-attendance-machines-fail-at-the-factory-gate",
      "fingerprint-attendance-system-why-it-fails",
      "face-recognition-attendance-vs-biometric-machine",
      "biometric-attendance-payroll-integration",
      "night-shift-attendance-tracking",
      "shift-management-attendance-india",
    ],
  },
  {
    slug: "attendance-system-for-warehouses",
    group: "attendance",
    navLabel: "Warehouse attendance",
    primaryKeyword: "attendance system for warehouse",
    relatedKeywords: [
      "warehouse workforce attendance",
      "godown attendance system",
      "logistics attendance tracking",
      "warehouse shift attendance",
      "loading bay attendance",
    ],
    title:
      "Warehouse Attendance System — Every Bay Covered | PGAK",
    description:
      "PGAK recognises staff on the cameras already covering your gates and bays, so pickers, loaders and contract crews are logged wherever they enter.",
    eyebrow: "Attendance · Logistics",
    h1: "Warehouse attendance for the loading bay, not just the office door",
    intro:
      "Warehouse attendance breaks in a specific way: the attendance machine is at the office entrance, but the people you most need to track come and go through loading bays and yard gates all day. PGAK marks warehouse attendance on the cameras already covering those openings, so pickers, loaders and contract crews are logged where they actually walk — and the same cameras keep watching your stock.",
    painPoints: [
      "Loaders enter through the bay, never past the office reader, so the log is fiction.",
      "Third-party logistics crews change constantly and are never enrolled in time.",
      "Night shift has nobody supervising the gate at all.",
      "You cannot reconcile who was on site against a shrinkage event.",
      "Two systems — one for attendance, one for cameras — and neither talks to the other.",
    ],
    sections: [
      {
        h2: "Why one reader cannot cover a warehouse",
        body: "A warehouse is not one door. It is an office entrance, two or three loading bays, a yard gate and often a separate driver entrance — each with different traffic and different people. Contact hardware forces you to choose which of them you pay to instrument.",
        points: [
          {
            h3: "The bays are where the workforce is",
            text: "Pickers and loaders spend their day at the dock. A reader at reception measures the people least relevant to your operation.",
          },
          {
            h3: "3PL and casual crews churn weekly",
            text: "By the time a temporary crew is enrolled on a machine, the contract has moved on.",
          },
          {
            h3: "Night shift has no supervision",
            text: "The hours you most need an objective record are the hours nobody is watching the gate.",
          },
        ],
      },
      {
        h2: "One estate for attendance and shrinkage",
        body: "The cameras that log attendance are the cameras watching stock movement. That overlap is the real advantage: when a discrepancy shows up in the morning, you can line up who was on site against what the bay camera saw, in the same system.",
        points: [
          {
            h3: "Every opening becomes a check-in point",
            text: "Bay, yard gate, office door — any camera with a usable view can log attendance.",
          },
          {
            h3: "Recognition at walking pace",
            text: "Nobody stops a trolley to punch in. Several people entering together are each logged separately.",
          },
          {
            h3: "Boundary alerts on the same feeds",
            text: "After-hours movement in the yard raises an alert on the same estate, so one subscription does both jobs.",
          },
        ],
      },
      {
        h2: "Honest constraints for a warehouse",
        body: "Bay cameras are often mounted high and angled for vehicles, which is excellent for loading oversight and poor for face recognition. Some repositioning is usually needed, and we identify exactly which cameras qualify during the free feasibility check. High-vis clothing and helmets are not a problem; anything covering the face is.",
      },
    ],
    stats: [
      { value: "Every bay", label: "attendance where staff actually enter" },
      { value: "One estate", label: "attendance and shrinkage on the same cameras" },
      { value: "Minutes", label: "to enrol a new 3PL crew" },
      { value: "Night shift", label: "objective record with nobody supervising" },
    ],
    faqs: [
      {
        q: "How do you track warehouse attendance across multiple loading bays?",
        a: "Any camera with a usable view of an opening can act as a check-in point, so bays, yard gates and office doors are all covered by the same system. There is no per-door hardware cost, which is what makes covering four openings practical rather than theoretical.",
      },
      {
        q: "Can it track third-party logistics or contract crews?",
        a: "Yes. Enrolment is a short face scan from a phone, so a new crew can be registered at the gate in minutes, and their records can be kept separate from permanent staff and purged when the contract ends.",
      },
      {
        q: "Does it help with warehouse shrinkage as well as attendance?",
        a: "That is the practical advantage of running both on one camera estate — you can align who was on site with what the bay cameras recorded. The same feeds also carry after-hours boundary alerts, so one system serves both purposes.",
      },
      {
        q: "What about drivers and visitors who are not employees?",
        a: "Unenrolled faces are logged as unknown rather than ignored, so you retain a record of movement without registering every visiting driver as staff.",
      },
      {
        q: "Do we need to replace our warehouse cameras?",
        a: "Rarely all of them. Bay cameras angled down at vehicles usually need repositioning before they can identify people, while most entrance cameras at normal height already qualify. The feasibility check tells you which is which before you commit.",
      },
    ],
    related: [
      "biometric-attendance",
      "ai-cctv-for-warehouses",
      "face-recognition-attendance-system",
      "attendance-system-for-factories",
    ],
    insights: [
      "best-ai-cctv-camera-for-warehouses-india",
      "fingerprint-attendance-system-why-it-fails",
      "nobody-can-watch-120-camera-feeds",
      "multi-location-attendance-management",
    ],
  },
  {
    slug: "attendance-system-for-offices",
    group: "attendance",
    navLabel: "Office attendance",
    primaryKeyword: "office attendance system",
    relatedKeywords: [
      "attendance machine for office",
      "office biometric machine",
      "employee attendance system",
      "staff attendance tracking",
      "office attendance software",
    ],
    title:
      "Office Attendance System — No Machine at Reception | PGAK",
    description:
      "Remove the reception queue and the punching machine: face recognition on your existing entrance camera logs staff in, and feeds payroll.",
    eyebrow: "Attendance · Office",
    h1: "An office attendance system with nothing to touch at reception",
    intro:
      "An office attendance system should be invisible. Most are not — there is a machine at reception, a small queue at 9:30, and a monthly ritual of fixing missed punches before payroll. PGAK removes the device entirely: the camera already covering your entrance recognises staff as they walk in, writes a photo-backed record, and passes hours straight through to payroll.",
    painPoints: [
      "A visible punching machine at reception that sets the tone for every visitor who walks past it.",
      "Missed punches discovered on payroll day, corrected from memory.",
      "Staff who forget their card, or share it.",
      "Hybrid and field staff whose attendance nobody can reconcile.",
      "An attendance tool and a payroll tool that never quite agree.",
    ],
    sections: [
      {
        h2: "Why offices outgrow the punching machine",
        body: "Office attendance is rarely a queue problem — it is an accuracy and admin problem. The machine records punches; it does not record intent, exceptions, or who was actually in the building. Everything between the punch and payroll is done by a person, and that is where the errors live.",
        points: [
          {
            h3: "Missed punches become memory work",
            text: "Every forgotten punch is reconstructed weeks later by someone guessing. A photo-backed log removes the guessing.",
          },
          {
            h3: "Cards get shared, faces do not",
            text: "Card-based systems record the card, not the person. Recognition records the person and stores the frame.",
          },
          {
            h3: "The machine is a bad first impression",
            text: "A reception with a queue at a beige box is a small thing that says something about the company to every candidate and client walking through it.",
          },
        ],
      },
      {
        h2: "What replaces it",
        body: "The entrance camera you already have. Staff walk in normally, the log fills itself, and exceptions surface for review rather than being silently wrong.",
        points: [
          {
            h3: "Enrol from a phone in a minute",
            text: "No enrolment desk, no cards to print or replace.",
          },
          {
            h3: "Exceptions flagged, not buried",
            text: "An unrecognised entry is raised for an admin to resolve while the memory is fresh, not on payroll day.",
          },
          {
            h3: "Straight into shifts and payroll",
            text: "Late marks, half days and overtime derive from the same log, so the number that reaches payroll was never retyped.",
          },
        ],
      },
      {
        h2: "Where an office needs to be careful",
        body: "Offices are the easiest environment for recognition — controlled lighting, a single main entrance, faces at a predictable height — but they are also the environment where privacy expectations are highest. Under the DPDP Act, staff must be told what is collected and why, and retention should match payroll need. We recommend publishing that notice at rollout; it takes an afternoon and prevents every later objection.",
      },
    ],
    stats: [
      { value: "No device", label: "nothing at reception to touch or maintain" },
      { value: "Photo-backed", label: "every entry carries its frame" },
      { value: "Minute", label: "to enrol a new joiner from a phone" },
      { value: "Payroll-ready", label: "hours flow through without retyping" },
    ],
    faqs: [
      {
        q: "What is the best attendance system for an office?",
        a: "For most offices, software on the existing entrance camera beats a wall-mounted machine — it removes the reception queue, cannot be shared like a card, and produces a photo-backed record that ends payroll-day disputes. A conventional machine remains perfectly adequate for very small teams with one door.",
      },
      {
        q: "How much does an office attendance machine cost versus this?",
        a: "Office attendance machines commonly list between Rs 6,000 and Rs 15,000 per door, plus installation, attendance software and annual maintenance. Camera-based attendance has no per-door hardware at all; it is billed per camera per month and quoted per site.",
      },
      {
        q: "Can it handle hybrid or field staff?",
        a: "On-site presence is captured automatically by the entrance camera. Field and hybrid staff are handled through the mobile app rather than the camera, so both populations end up in one attendance record.",
      },
      {
        q: "What happens when someone is not recognised?",
        a: "The entry is flagged as an exception for an admin to confirm, and the enrolment photo can be improved at the same time. A miss costs a tap, not a wrong payslip.",
      },
      {
        q: "Is face-based office attendance legal in India?",
        a: "Yes, with disclosure and consent. Facial data is personal data under the DPDP Act, so employees must be told what is collected, why, and how long it is retained — a short internal notice at rollout covers the requirement.",
      },
    ],
    related: [
      "biometric-attendance",
      "face-recognition-attendance-system",
      "ai-cctv-for-offices",
      "cctv-installation-company",
      "desk-tracking",
    ],
    insights: [
      "face-recognition-attendance-vs-biometric-machine",
      "biometric-attendance-machine-price-in-india",
      "is-ai-cctv-legal-in-india-dpdp-act",
      "attendance-leave-management-integration",
    ],
  },
  {
    slug: "desk-tracking",
    group: "attendance",
    navLabel: "Desk tracking",
    primaryKeyword: "desk tracking system",
    relatedKeywords: [
      "desk occupancy monitoring",
      "workstation occupancy",
      "unattended counter",
      "employee desk time",
    ],
    title: "Desk Tracking System — Desk & Post Occupancy on CCTV | PGAK",
    description:
      "Desk tracking from overhead CCTV: how long each desk or counter was occupied, and when a staffed post stood empty, hour by hour. No desk sensors needed.",
    eyebrow: "Offices, front desks & control rooms",
    h1: "A desk tracking system that runs on your existing CCTV",
    heroPhoto: {
      file: "desk-open-office",
      widths: [800, 1600],
      alt: "A bright open-plan office with rows of workstations divided by low glass partitions",
      credit: "Doan Thanh Binh",
      sourceUrl: "https://www.pexels.com/photo/modern-open-office-space-with-cubicles-36631700/",
    },
    intro:
      "A desk tracking system shows how long each desk, counter or post was actually occupied, and when a post that should be staffed stood empty. PGAK's works from overhead CCTV — a zone around each chair, no badges or desk sensors — and is tested on your own cameras first.",
    painPoints: [
      "The reception or billing counter is empty and nobody notices until a customer complains.",
      "A security post must be staffed all night, and the only check is a phone call.",
      "Desk sensors were quoted, and nobody wanted another device on every desk.",
    ],
    sections: [
      {
        h2: "How desk tracking works",
        body: "An installer draws a small zone around each chair on a ceiling camera's view. A seat counts as occupied once someone has sat there for a short time, so people walking past are ignored and a brief gap does not end the session. Sitting time adds up into hours per desk, per day.",
        points: [
          {
            h3: "One zone per chair",
            text: "Seat detection sees whether someone is in the seat, not who. An assigned seat's time is recorded against the employee it is assigned to.",
          },
          {
            h3: "No sensors on desks",
            text: "It uses camera views you already record.",
          },
          {
            h3: "No extra footage kept",
            text: "It stores sitting times, not more video.",
          },
        ],
        photo: {
          file: "desk-workstations-overhead",
          widths: [600, 1200],
          alt: "Two office workstations seen from directly above, with people typing at keyboards",
          credit: "Ron Lach",
          sourceUrl: "https://www.pexels.com/photo/people-at-work-8691827/",
        },
      },
      {
        h2: "Staffed posts: when was the counter empty?",
        body: "For a reception, billing counter, gate or security desk, it shows how much of the day the post was occupied, the total time nobody was seen there, how many gaps there were and the longest one, and a summary of which hours are routinely unmanned over recent weeks. A gap can also be time the camera was offline, so check long gaps against the recording; a post that recorded nothing all day is tagged 'no data' so you can check the camera and zone.",
        photo: {
          file: "desk-cubicle-rows",
          widths: [600, 1200],
          alt: "Rows of empty office cubicles with computer monitors under ceiling lights",
          credit: "Toàn Văn",
          sourceUrl: "https://www.pexels.com/photo/monitors-on-desks-in-office-20988575/",
        },
      },
      {
        h2: "Who sees what, and what it does not tell you",
        body: "The whole-office report is for admins only; an employee's access is limited to their own desk time. A seat can be assigned to a named employee, so under India's DPDP Act, 2023 these are personal records: tell staff in writing what is measured, why, who sees it and how long it is kept. Time at a desk is not productivity, and PGAK publishes no accuracy figures for desk tracking; it is tested on your own cameras.",
      },
    ],
    stats: [
      { value: "Per seat", label: "Occupied time for each desk, counter or post" },
      { value: "Overhead", label: "From ceiling cameras — no desk sensors" },
      { value: "Admins only", label: "The office report; staff access is limited to their own time" },
    ],
    faqs: [
      {
        q: "What is a desk tracking system?",
        a: "A system that records when each desk, counter or post is occupied and for how long. PGAK's does it from overhead CCTV, with a zone drawn around each chair — no sensors or badges.",
      },
      {
        q: "Does desk tracking use face recognition?",
        a: "Seat detection does not; it only checks whether a seat is occupied, not who is in it. A seat can be assigned to a named employee, and its time is then recorded against that person whoever sat there.",
      },
      {
        q: "Can it alert us when a counter is left unattended?",
        a: "Not as a live alert today. It reports unattended time per post, the longest gap and which hours are routinely uncovered, for review.",
      },
      {
        q: "Can it show how many desks our office uses?",
        a: "No. It records hours for each desk you draw, day by day; it does not give a whole-floor utilisation summary.",
      },
    ],
    related: [
      "attendance-system-for-offices",
      "ai-cctv-for-offices",
      "face-recognition-attendance-system",
      "remote-cctv-monitoring",
      "video-analytics-software",
    ],
    insights: [
      "night-shift-attendance-tracking",
      "attendance-records-law-india",
    ],
    alsoSee: [
      { href: "/features/guides/people-counting", label: "People counting and occupancy — how it works" },
    ],
  },

  {
    slug: "attendance-system-for-schools",
    group: "attendance",
    navLabel: "School attendance",
    primaryKeyword: "attendance system for school",
    relatedKeywords: [
      "student attendance system",
      "school biometric attendance",
      "staff attendance for schools",
      "college attendance system",
      "automated attendance school",
    ],
    title:
      "School & College Attendance System — Staff and Campus | PGAK",
    description:
      "PGAK recognises staff on existing campus cameras and logs entry automatically, while the same cameras keep watching gates and boundaries.",
    eyebrow: "Attendance · Education",
    h1: "School attendance without losing the first ten minutes of the day",
    intro:
      "A school attendance system has two jobs that rarely sit in one place: knowing which staff are on campus, and knowing who came through the gate. PGAK handles both from the cameras already installed on your campus — staff attendance is logged automatically at the entrance, and the same estate watches gates and boundaries during school hours.",
    painPoints: [
      "Teaching staff attendance is a register in the principal's office, filled in from memory.",
      "Substitute and visiting faculty are never on the biometric system at all.",
      "The gate has a camera and a guard, and no record connecting them.",
      "Parents ask who was on campus during an incident and nobody can answer precisely.",
      "Any biometric touching students raises consent questions nobody wants to get wrong.",
    ],
    sections: [
      {
        h2: "Start with staff, be careful with students",
        body: "This is the most important design decision in education, and we lead with it: PGAK's attendance is built for staff. Applying facial recognition to minors carries consent, retention and safeguarding obligations that most schools should not take on lightly, and we will tell you that before selling you anything.",
        points: [
          {
            h3: "Staff attendance is the clear win",
            text: "Teaching and non-teaching staff, permanent and substitute, logged automatically at the campus entrance with a photo-backed record.",
          },
          {
            h3: "Students: presence, not identification",
            text: "Where schools need campus-level safety, boundary and gate alerts answer whether someone left the campus without identifying individual children.",
          },
          {
            h3: "Consent obligations are real",
            text: "Under the DPDP Act, processing children's data carries stricter requirements including verifiable parental consent. Any vendor who waves this away is a risk to you, not a shortcut.",
          },
        ],
      },
      {
        h2: "What the same cameras do beyond attendance",
        body: "Campuses already run cameras for safety. Adding intelligence to that estate is what turns them from a recording archive into something that tells a human, during the school day, when something needs attention.",
        points: [
          {
            h3: "Gate and boundary alerts",
            text: "Movement over a boundary wall out of hours, or at the gate during class time, raises an alert with a snapshot.",
          },
          {
            h3: "Substitute faculty enrolled in a minute",
            text: "A guided face scan from a phone, so a visiting teacher is on the record the same morning.",
          },
          {
            h3: "Camera health monitoring",
            text: "Detecting when a campus camera goes dark, rather than discovering it when footage is needed, can be configured and tested at your site.",
          },
        ],
      },
      {
        h2: "Deployment on a campus, honestly",
        body: "Campus entrances are usually good recognition environments; corridors and playgrounds usually are not, and we do not pretend otherwise. The feasibility check identifies which cameras support staff recognition and which are only useful for boundary and gate alerting — and we will recommend against any student-facing biometric deployment that your consent framework cannot properly support.",
      },
    ],
    stats: [
      { value: "Staff-first", label: "attendance designed for teaching and support staff" },
      { value: "Gate alerts", label: "boundary and out-of-hours movement" },
      { value: "Minute", label: "to enrol a substitute teacher" },
      { value: "DPDP-aware", label: "children's data handled with stricter consent" },
    ],
    faqs: [
      {
        q: "Can schools use face recognition for student attendance in India?",
        a: "Technically yes, but it should be approached with real caution. The DPDP Act imposes stricter obligations for processing children's data, including verifiable parental consent and limits on retention. PGAK's attendance is designed for staff; for students we recommend campus safety features such as gate and boundary alerts, which do not identify individual children.",
      },
      {
        q: "How does staff attendance work on a school campus?",
        a: "Teaching and non-teaching staff are enrolled once with a short face scan. The camera at the staff entrance logs each person as they arrive, with a timestamp and the frame it came from, and the record flows into monthly attendance and payroll.",
      },
      {
        q: "Can substitute or visiting faculty be added quickly?",
        a: "Yes — enrolment takes about a minute from a phone, so a substitute arriving in the morning is on the record before first period.",
      },
      {
        q: "What campus safety features run on the same cameras?",
        a: "Boundary crossing alerts, out-of-hours gate movement, and camera-offline warnings. These operate on presence and movement rather than identifying individual students.",
      },
      {
        q: "Do we need new cameras for a school deployment?",
        a: "Usually only at the staff entrance if there is not one already. Existing gate and perimeter cameras generally work as-is for boundary alerting, which is the bulk of campus safety value.",
      },
    ],
    related: [
      "school-security",
      "biometric-attendance",
      "face-recognition-attendance-system",
      "cctv-installation-company",
    ],
    insights: [
      "is-ai-cctv-legal-in-india-dpdp-act",
      "where-to-place-cctv-cameras-for-ai-detection",
      "how-does-ai-intruder-detection-work",
    ],
  },
  {
    slug: "attendance-system-for-construction-sites",
    group: "attendance",
    navLabel: "Construction attendance",
    primaryKeyword: "attendance system for construction site",
    relatedKeywords: [
      "labour attendance system",
      "site attendance for contractors",
      "construction workforce attendance",
      "daily wage attendance",
      "contractor attendance tracking",
    ],
    title:
      "Construction Site Attendance for Daily-Wage Labour | PGAK",
    description:
      "Where the workforce changes daily: face recognition on a site camera logs labour at the gate, with no reader to install on a site that moves.",
    eyebrow: "Attendance · Construction",
    h1: "Construction attendance for a workforce that changes every week",
    intro:
      "Construction attendance is the hardest version of the problem: the workforce changes weekly, the hands are the worst possible case for fingerprint sensors, the site has no permanent structure to mount a machine on, and the whole thing relocates in six months. PGAK logs site attendance from a camera at the gate — enrolment takes a minute per worker, and nothing needs to be bolted to a wall that will not exist next year.",
    painPoints: [
      "Daily-wage labour turns over constantly and no biometric system keeps up.",
      "Site hands — cement, dust, cuts — are exactly the fingerprints readers reject.",
      "There is no permanent wall, power point or network to mount a reader on.",
      "The contractor's headcount and yours never match, and nobody can prove it.",
      "When the site moves, the hardware investment stays behind.",
    ],
    sections: [
      {
        h2: "Why fixed hardware loses on a construction site",
        body: "Every assumption a biometric machine makes — permanent mounting, stable power, a stable workforce, readable fingerprints — is false on a construction site. That is not a product flaw; it is the wrong tool for the environment.",
        points: [
          {
            h3: "The workforce is the churn",
            text: "A gang that arrives Monday and leaves Friday will never be properly enrolled on a device that takes admin time per person.",
          },
          {
            h3: "Site hands do not scan",
            text: "Cement, grit and cuts destroy ridge detail faster than any other trade. Failed scans become manual entries, and manual entries become disputes.",
          },
          {
            h3: "The site is temporary",
            text: "Hardware mounted, wired and maintained on a site with an eighteen-month life is money you write off at handover.",
          },
        ],
      },
      {
        h2: "What works instead",
        body: "A camera at the gate — often one you already run for site security — plus phone-based enrolment. The record is photo-backed, which matters more here than anywhere: labour payment disputes are the single most common friction on Indian sites, and a photograph ends them.",
        points: [
          {
            h3: "Enrol a gang in minutes",
            text: "Guided face scans from a phone at the gate on day one, with no office visit and no cards.",
          },
          {
            h3: "Contractor headcount you can verify",
            text: "Who was on site, when, with the frame to prove it — so billed headcount and actual headcount can finally be reconciled.",
          },
          {
            h3: "Moves with the site",
            text: "When the project ends, the cameras and the software relocate. Nothing is stranded in a wall.",
          },
        ],
      },
      {
        h2: "Practical limits on site",
        body: "Dust, glare and helmet shadow are real, and a gate camera pointed into afternoon sun will underperform. Placement matters more here than in any other vertical, which is why the free feasibility check is done against your actual gate rather than a brochure. Worker notice and consent under the DPDP Act apply to contract labour exactly as they do to permanent staff.",
      },
    ],
    stats: [
      { value: "Minutes", label: "to enrol an entire new gang" },
      { value: "No fixed hardware", label: "nothing bolted to a temporary site" },
      { value: "Photo-backed", label: "ends labour payment disputes" },
      { value: "Relocatable", label: "the system moves with the project" },
    ],
    faqs: [
      {
        q: "How do you track attendance for daily-wage construction labour?",
        a: "Workers are enrolled with a guided face scan from a phone at the gate — fast enough to register an entire gang on their first morning — and a camera at the entrance logs each person as they arrive. No cards, no reader, and no office enrolment step.",
      },
      {
        q: "Why do fingerprint systems fail on construction sites?",
        a: "Cement, grit, and cuts wear down fingerprint ridges faster than in any other trade, so scans fail routinely. Combined with weekly workforce churn and no permanent structure to mount a device on, contact hardware is a poor fit for the environment.",
      },
      {
        q: "Can it reconcile contractor-billed headcount against actual attendance?",
        a: "That is one of the main reasons sites adopt it. Each attendance record stores the frame it came from, so billed headcount can be checked against a photo-backed log of who actually passed the gate.",
      },
      {
        q: "What happens when the project finishes?",
        a: "The cameras and the software move to the next site. Because nothing is permanently installed as attendance hardware, there is no stranded investment at handover.",
      },
      {
        q: "Does it work in dust and strong sunlight?",
        a: "Placement decides this. A gate camera facing into direct afternoon sun will underperform, and dust reduces clarity over time. The feasibility check is done on your actual gate so you know the answer before committing rather than after.",
      },
    ],
    related: [
      "biometric-attendance",
      "attendance-system-for-factories",
      "smart-perimeter-protection",
      "cctv-installation-company",
      "ppe-kit-detection",
    ],
    insights: [
      "fingerprint-attendance-system-why-it-fails",
      "why-biometric-attendance-machines-fail-at-the-factory-gate",
      "biometric-attendance-machine-price-in-india",
      "attendance-system-for-contract-labour",
      "geofencing-attendance-field-staff",
    ],
  },
  {
    slug: "commercial-cctv",
    group: "security",
    navLabel: "Commercial CCTV",
    primaryKeyword: "commercial CCTV",
    relatedKeywords: [
      "commercial CCTV systems",
      "business CCTV",
      "office CCTV installation",
      "CCTV for commercial premises",
      "commercial security camera system",
    ],
    title: "Commercial CCTV Systems for Business Premises | PGAK",
    description:
      "Commercial CCTV that raises alerts instead of only recording — for offices, shops, clinics and mixed-use premises. Upgrade existing cameras or plan new.",
    eyebrow: "Commercial",
    h1: "Commercial CCTV that tells someone, instead of just recording it",
    intro:
      "Commercial CCTV in most Indian businesses does exactly one job: it records, so that after a loss there is footage to scroll through. That is worth something, but it is not security — nobody is watching at 2am, and the recorder's own motion detection was muted in week one because it fired at every passing headlight. PGAK adds detection to the commercial CCTV system you already own, so a person in the stock room after hours becomes a phone alert while there is still time to do something about it.",
    painPoints: [
      "The cameras were installed years ago and nobody has opened the app since the demo.",
      "After an incident, someone loses half a day scrubbing footage to find ninety seconds.",
      "Staff, cleaners, contractors and customers all come through the same door and none of it is logged.",
      "Three premises, three separate recorders, three different apps, no single view.",
    ],
    sections: [
      {
        h2: "What goes wrong in commercial premises specifically",
        body: "A commercial site is not a factory and not a home. The risk is concentrated in a few hours and a few doors, and most of it walks in through the front.",
        points: [
          {
            h3: "The out-of-hours window",
            text: "Almost every commercial loss happens when the premises is closed or nearly empty. That is a small, well-defined window — which is exactly what a time-bound detection rule is good at covering.",
          },
          {
            h3: "The back door nobody watches",
            text: "Fire exits, service corridors, terrace access and the shutter behind the building are where entry actually happens. They are also where cameras are most often pointed at a wall.",
          },
          {
            h3: "Internal shrinkage",
            text: "Stock rooms, cash points and store cupboards account for losses that never look like a break-in. A zone rule on a stock-room door during closed hours logs every entry without anyone being accused of anything.",
          },
          {
            h3: "Nobody owns the system",
            text: "In an office the CCTV belongs to admin, IT and the landlord simultaneously, which means it belongs to nobody. Alerts to a named phone fix the ownership problem faster than any policy does.",
          },
        ],
      },
      {
        h2: "Cameras, coverage and recording — the practical version",
        body: "The questions worth answering before anyone quotes you a camera count.",
        points: [
          {
            h3: "Coverage before count",
            text: "Entry points, cash handling, stock and the perimeter approach, in that order. A camera covering a corridor nobody enters is a camera not covering the loading shutter.",
          },
          {
            h3: "Resolution against distance",
            text: "Identification needs far more pixels on the subject than simply noticing that someone is there. A single camera trying to cover a whole floor usually delivers neither.",
          },
          {
            h3: "Retention that matches how you find out",
            text: "Commercial losses are often discovered at stock-take, not the next morning. Retention should outlast the gap between the event and the day you notice — which for many businesses is longer than the default fortnight.",
          },
          {
            h3: "IP or analogue, and why it matters less than you think",
            text: "Analytics runs on the stream, not the badge on the camera. A working analogue estate with a DVR is usually a starting point, not a reason to rip everything out.",
          },
        ],
      },
      {
        h2: "Remote viewing, alerts and who actually gets them",
        body: "Live view on a phone is table stakes and it is also the feature people stop using by month two, because opening an app to look at a quiet corridor has no reward. What keeps a commercial system alive is the reverse direction: the system contacts a named person when a rule it was given is broken, with a snapshot attached, and stays quiet otherwise. Routing matters as much as detection — a shop alert should reach the shop manager, and an after-hours alert at head office should reach whoever is actually willing to act at that hour.",
      },
      {
        h2: "Installation, maintenance and the part vendors skip",
        body: "A commercial install is judged eighteen months later, not on handover day. Cabling that was run loosely will fail in the first serious monsoon, and a camera knocked out of alignment by a delivery trolley will sit unnoticed for months unless something is watching camera health. Tamper and offline detection can be configured and tested at your site and confirmed in the written scope, because a common cause of 'the CCTV did not catch it' is not a clever thief — it is a camera that had quietly been dead for weeks. An annual maintenance arrangement should name what gets checked and how quickly a dead camera gets attention, in writing.",
      },
    ],
    stats: [
      { value: "Existing cameras", label: "no rip-and-replace as a precondition" },
      { value: "After hours", label: "rules that only apply when you are closed" },
      { value: "Camera health", label: "offline checks tested at your site" },
      { value: "Free", label: "feasibility check on your actual premises" },
    ],
    faqs: [
      {
        q: "What is a commercial CCTV system?",
        a: "A CCTV system specified for business premises rather than a home — typically more cameras, longer retention, multiple people needing access, and a requirement to hold up if footage is ever needed in a dispute or an insurance claim. The technical parts are similar; the obligations around access, retention and staff privacy are not.",
      },
      {
        q: "How many cameras does a commercial premises need?",
        a: "Fewer than most quotes assume, placed better. Start with entry and exit points, cash and stock, and the approach to the building. A survey that produces a camera count before anyone has walked the site is a price list, not a design.",
      },
      {
        q: "Can PGAK use our existing commercial CCTV cameras?",
        a: "In most cases yes — the analytics consumes the RTSP streams your cameras and DVR or NVR already produce. The real constraint is where cameras point rather than how old they are. The free feasibility check tells you which of your existing cameras can carry which capability before you commit to anything.",
      },
      {
        q: "Do we need to tell staff and customers that CCTV is recording?",
        a: "Yes. Visible signage at the entrance is expected practice in India, and workplace monitoring carries obligations around what you record, who can see it and how long you keep it. Covert recording of staff areas is a legal problem, not a security feature.",
      },
      {
        q: "What does commercial CCTV cost?",
        a: "It is quoted per site, because camera count, the capabilities you switch on and how much of your existing estate is reusable all move the number. PGAK quotes after a free survey rather than from a rate card, and the survey is not conditional on placing an order.",
      },
    ],
    related: [
      "ai-cctv-for-offices",
      "retail-shop-security",
      "cctv-installation-company",
      "video-analytics-software",
      "industrial-cctv",
      "anpr-number-plate-recognition",
    ],
    insights: [
      "cctv-blind-spots-where-thieves-look",
      "cctv-storage-how-many-days",
      "your-dvr-records-the-theft-it-doesnt-stop-it",
      "cctv-workplace-privacy-india",
      "cctv-signage-requirements-india",
      "cctv-amc-what-should-it-include",
      "ip-vs-analogue-cameras-india",
      "how-to-choose-a-cctv-installation-company",
    ],
  },
  {
    slug: "industrial-cctv",
    group: "security",
    proof: {
      eyebrow: "From our own test setup",
      heading: "Hot work flagged beside flammable storage",
      intro:
        "Eleven seconds of PGAK's own demonstration footage — a test setup, not a customer site. Two things are detected in the same frame: the grinding work, and what it is happening next to.",
      items: [
        {
          src: "/proof/hot-work-poster.webp",
          video: { src: "/proof/hot-work.mp4", durationSeconds: 11 },
          alt:
            "Plant camera view of a worker in a hard hat grinding a pipe and throwing a spray of sparks across the floor, with a red box labelled Hot Work Activity around him and a second red box labelled Flammable Material around three drums on a pallet to the right",
          width: 1920,
          height: 1080,
          title: "Two detections in one frame",
          caption:
            "A man in a hard hat runs an angle grinder along a pipe and the sparks carry several metres across the floor. One box marks the hot work. A second marks three drums on a pallet, two of them carrying flammable hazard diamonds. Neither detection is interesting on its own — a plant runs grinders all day, and drums sit on pallets all day. What a safety officer would want to be told is that the two are in the same frame at the same moment, which is the condition a hot work permit exists to control.",
          conditions:
            "The clip carries its own burned-in overlay: 18 February 2025, 15:24:40, Camera 01, from a fixed elevated view in daylight. The camera model, its distance from the work and the detection confidence figures are not published here yet — they are being confirmed, and this caption will be updated with them rather than estimated.",
          redaction:
            "The vessel identifier T-201A is legible in the background and has been left in, as this is PGAK's own test footage and not a customer's plant. No audio track.",
        },
      ],
      limits:
        "This detects an activity and a material class appearing together. It does not know whether a hot work permit was issued, does not measure the distance between the sparks and the drums, and is not a fire detection or suppression system. What it produces is a prompt for a person to go and look, which is worth only as much as the response behind it.",
      cta: {
        href: "/free-audit",
        label: "Ask what your own plant cameras could flag",
      },
    },
    navLabel: "Industrial CCTV",
    primaryKeyword: "industrial CCTV",
    relatedKeywords: [
      "industrial CCTV systems",
      "factory CCTV",
      "warehouse CCTV",
      "industrial security camera system",
      "CCTV for manufacturing plants",
      "cctv camera for warehouse",
      "security cameras for warehouse",
      "warehouse video surveillance",
      "camera setup for factory",
    ],
    title:
      "Industrial CCTV for Factories and Warehouses | PGAK",
    description:
      "Assess AI alerts for existing industrial cameras or scope a new factory or warehouse installation: camera suitability, site conditions and response.",
    eyebrow: "Industrial",
    h1: "Industrial CCTV for factory and warehouse workflows",
    intro:
      "An industrial site can have extensive CCTV coverage and still leave important events unseen until someone reviews the recording. AI Alerto by PGAK starts with a specific event at a boundary, gate or dispatch bay, then checks whether the camera view can support detection. Agree who receives an alert, how they respond and what a site trial must demonstrate before extending the setup. Camera count alone does not establish monitoring effectiveness.",
    painPoints: [
      "Many camera views, with limited time available for live review.",
      "Boundary areas with gaps between patrols and camera views.",
      "Dispatch questions that require both video evidence and operational records.",
      "Environmental and connection faults that need a defined inspection and maintenance plan.",
    ],
    sections: [
      {
        h2: "Four industrial areas to assess",
        body: "Start with the areas relevant to your operation. Define the event, camera view, permitted activity and response for each selected area.",
        points: [
          {
            h3: "The perimeter, after hours",
            text: "Select the boundary sections and hours that need attention. A crossing rule needs a usable view of the event; obstructions, darkness and gaps between cameras can leave uncovered areas. Evaluate detection and the agreed alert route on your own cameras, alongside the existing patrol and response plan.",
          },
          {
            h3: "The gate",
            text: "Decide whether the gate needs vehicle records, readable number plates, employee attendance or separate workflows. Each needs suitable camera placement and a defined review process. Attendance throughput, missed entries and any effect on queues must be measured during representative shift changes; a camera does not establish payroll-ready attendance on its own.",
          },
          {
            h3: "Dispatch and loading",
            text: "Start with a defined loading zone and operating schedule. Test whether activity outside those hours is detected and reaches the responsible person. Comparing a vehicle with an actual dispatch booking needs access to the relevant records and an agreed integration; video alone does not establish whether a dispatch is authorised.",
          },
          {
            h3: "The yard in between",
            text: "For scrap storage, finished-goods staging or parked trailers, define a zone and a dwell-time threshold worth reviewing. A prolonged-presence alert does not establish intent. Test ordinary work, obstructions and changing lighting so the response team can judge whether the alerts are useful.",
          },
        ],
      },
      {
        h2: "What industrial conditions do to cameras",
        body: "Heat, dust, weather and movement affect equipment and usable views. Specify the actual operating conditions and maintenance responsibilities before choosing hardware.",
        points: [
          {
            h3: "Dust and airborne particulates",
            text: "Dust can obscure a lens or housing and reduce useful detail. Select equipment for the actual environment and agree inspection and cleaning responsibilities. Check whether camera-health monitoring covers image obstruction as well as loss of connection; these are different failures.",
          },
          {
            h3: "Monsoon and cable runs",
            text: "Inspect exposed connectors, junction boxes, cable entries and routes for the site's weather conditions. Follow the equipment manufacturer's installation requirements and include accessible inspection points in the handover. A weather-rated camera does not establish that every connection is protected.",
          },
          {
            h3: "Distance and lighting at the boundary",
            text: "Perimeter cameras are asked to cover long, dark stretches. What matters is enough pixels on a human figure at the far end of the run to classify it as a person — which is a placement and lens question, settled by survey rather than by brochure.",
          },
          {
            h3: "Vibration and knocks",
            text: "Forklifts, shutters and trolleys move cameras out of alignment. A camera pointed at the sky is a blind spot that looks exactly like a working camera on the recorder.",
          },
        ],
      },
      {
        h2: "Running it across shifts, and across plants",
        body: "Define permitted activity and alert schedules for each shift, including overtime, maintenance and late collections. Confirm who updates those schedules; automatic roster synchronisation is a separate integration requirement. For multiple plants, scope supported feeds, network access, user permissions and site-specific alert ownership, then verify the agreed workflow in testing.",
      },
      {
        h2: "Plan installation around site operations",
        body: "Assess the cameras, recorder, stream access, processing, network and power before agreeing an installation plan. Suitable equipment may be reused; camera moves, additional hardware or cabling may be required for a particular event. Agree access, safe working arrangements and any interruption with the site team. A general yard view does not establish readable plates or faces, so document the required changes before quotation.",
      },
    ],
    stats: [
      { value: "Site scope", label: "camera views and events assessed" },
      { value: "Schedules", label: "hours and exceptions agreed" },
      { value: "Coverage", label: "selected zones and gaps checked" },
      { value: "Site plan", label: "hardware and access scoped" },
    ],
    faqs: [
      {
        q: "What is industrial CCTV and how is it different?",
        a: "Industrial CCTV is specified for the operating conditions and workflows of a factory, warehouse or plant. The design may need environmental protection, suitable boundary and gate views, recording retention and configured analytics. Recording, analytics and human response are separate parts of the plan; confirm what each existing device and proposed service supports.",
      },
      {
        q: "How many cameras does a factory or warehouse need?",
        a: "Camera count follows the required views and tasks. Review boundaries, entrances, loading areas, obstructions, lighting and the detail needed for each event. A site survey determines whether existing views are usable and where cameras should be moved or added; there is no fixed number or guaranteed reduction for every site.",
      },
      {
        q: "Will this work with the cameras and DVR we already have?",
        a: "Compatibility is assessed camera by camera. Share the camera and recorder models, available stream access, representative views and the event you want to detect. Firmware, stream settings, placement, lighting, processing capacity and network conditions can affect suitability. The assessment identifies what can be reused and any changes required before quotation.",
      },
      {
        q: "Does it work if the site has poor or no internet?",
        a: "It depends on the agreed deployment. A configured local processing device may continue detection while its cameras, local network and power remain available. Internet-dependent notifications, remote viewing and cloud services can be interrupted. Specify the local response, any backup connection and recovery behaviour, then test an outage before acceptance; do not assume every alert or recording is replayed automatically.",
      },
      {
        q: "Can one team see several plants at once?",
        a: "Multi-site viewing can be evaluated for a supported deployment. Confirm feed access, bandwidth, permissions, platform capacity and the response owner at each site. Test viewing and alert delivery under the agreed network conditions; see multi-site CCTV monitoring for the planning questions.",
      },
    ],
    alsoSee: [
      { href: "/ai-video-analytics", label: "Ai Alerto AI video analytics for multi-site enterprises" },
      { href: "/ai-video-analytics/safety", label: "Ai Alerto AI Safety: forklift and PPE alerts for plants" },
    ],
    related: [
      "factory-security",
      "ai-cctv-for-warehouses",
      "smart-perimeter-protection",
      "multi-site-cctv-monitoring",
      "commercial-cctv",
      "anpr-number-plate-recognition",
      "ppe-kit-detection",
    ],
    insights: [
      "nobody-can-watch-120-camera-feeds",
      "how-many-cctv-cameras-does-a-factory-need",
      "how-many-cameras-does-a-warehouse-need",
      "cctv-monsoon-failures",
      "cctv-cabling-corner-cutting",
      "camera-resolution-vs-distance",
      "does-ai-cctv-work-without-internet",
      "best-ai-cctv-camera-for-warehouses-india",
    ],
  },
  {
    slug: "remote-cctv-monitoring",
    group: "platform",
    navLabel: "Remote CCTV monitoring",
    primaryKeyword: "remote CCTV monitoring",
    relatedKeywords: [
      "remote video monitoring",
      "CCTV remote viewing",
      "monitor CCTV from mobile",
      "remote surveillance monitoring",
      "off-site CCTV monitoring",
    ],
    title: "Remote CCTV Monitoring That Contacts You First | PGAK",
    description:
      "Remote CCTV monitoring where the system raises the alert: live view and phone alerts with snapshots, with camera-health checks evaluated at your site.",
    eyebrow: "Platform",
    h1: "Remote CCTV monitoring that calls you, not the other way round",
    intro:
      "Remote CCTV monitoring is usually sold as an app that lets you look at your cameras from anywhere, and that is genuinely useful for about three weeks. Then it stops being opened, because looking at a quiet corridor has no reward and nobody can watch at 3am anyway. PGAK's approach inverts it: the system analyses continuously and contacts a named person when a rule is broken, with a snapshot attached — so remote monitoring stops depending on somebody remembering to look. Which rules, alerts and recipients apply is confirmed in the written scope.",
    painPoints: [
      "The app was installed during the demo and has not been opened since.",
      "Watching live feeds is somebody's job in theory and nobody's job in practice.",
      "By the time anyone looks, the event is hours old and the footage is all that is left.",
      "The connection drops and nobody knows whether the system is still doing anything.",
    ],
    sections: [
      {
        h2: "Two kinds of remote monitoring, and only one of them lasts",
        body: "The difference is direction: who initiates. It decides whether the system is still in use a year later.",
        points: [
          {
            h3: "Pull — you open the app",
            text: "Useful for checking in on a delivery, confirming a shutter is down, or settling a question. It depends entirely on someone choosing to look, which is why usage decays quickly after installation.",
          },
          {
            h3: "Push — the system contacts you",
            text: "A rule is broken, an alert arrives with a snapshot, a person decides what to do. This is the mode that still works in month twelve, because it costs the recipient nothing until something actually happens.",
          },
          {
            h3: "Routing to a named person",
            text: "An alert sent to a group nobody owns is an alert nobody acts on. Routing per site and per shift to a specific phone is the difference between a notification and a response.",
          },
          {
            h3: "Verification before escalation",
            text: "The snapshot attached to the alert lets the recipient judge in seconds whether this is a stray dog or a person on the wrong side of the fence, before anyone is called out.",
          },
        ],
      },
      {
        h2: "What it takes to work on an Indian connection",
        body: "Bandwidth and reliability are the practical constraints, and most remote monitoring pitches quietly assume neither is a problem.",
        points: [
          {
            h3: "Detection runs at the site",
            text: "Local detection may continue during a broadband outage if the agreed processing device, cameras, local network and power remain available. Internet-dependent notifications, remote viewing and cloud services can be interrupted. Specify any local response and backup connection, then verify message receipt and recovery separately in an agreed site test.",
          },
          {
            h3: "Streams are not uploaded continuously",
            text: "Sending every camera to the cloud around the clock is neither affordable nor necessary on most Indian connections. Alerts carry snapshots and clips; full live view is pulled on demand when someone opens it.",
          },
          {
            h3: "Live view without re-encoding",
            text: "Streams are passed through rather than transcoded where the camera's format allows it, which is what keeps live view usable without a server doing expensive work per viewer.",
          },
          {
            h3: "Knowing when it is blind",
            text: "Ask whether the proposed equipment supports reporting a lost camera connection or site link, and which faults remain outside that check. Confirm the event, notification route and recipient in the written scope. PGAK has no published camera-health demonstration yet; use an agreed site test to establish the supported behaviour, actual message receipt and recovery result.",
          },
        ],
      },
      {
        h2: "Who watches, and being honest about it",
        body: "PGAK provides the detection, the alerting and the tooling — the system watches continuously and tells a named person at your organisation. It is not a manned guarding service with an operator viewing your cameras on your behalf, and it should not be confused with one. For many businesses the automated version is the better fit: it analyses every connected camera at once rather than whichever feed the operator happens to have open, and it does not get tired at 4am. Whether it suits your site, and what it costs against overnight staffing, is worked out per site.",
      },
      {
        h2: "Keeping remote access under control",
        body: "Remote viewing is a privacy surface as much as a convenience. Access should be per person and revocable rather than one shared password that outlives three employees, and it should be visible who has access to what. Where a system holds footage of staff areas, the DPDP obligations around access, purpose and retention apply to remote viewing exactly as they do to the recorder in the office.",
      },
    ],
    stats: [
      { value: "Push, not pull", label: "the system contacts you first" },
      { value: "Site-dependent", label: "check local power, network and notification dependencies" },
      { value: "Snapshot", label: "attached to every alert for verification" },
      { value: "Per-person", label: "revocable access, not a shared password" },
    ],
    faqs: [
      {
        q: "What is remote CCTV monitoring?",
        a: "Watching or being alerted about your CCTV from somewhere other than the site. In practice there are two versions: you open an app and look, or the system detects something and contacts you. The second is what keeps working long-term, because it does not rely on anyone remembering to check.",
      },
      {
        q: "Does PGAK monitor my cameras for me with staff?",
        a: "No — and it is worth being clear about that. PGAK provides detection and alerting so the system monitors continuously and notifies your people. It is not a manned guarding service. The automated approach analyses every connected camera at once, rather than whichever feed an operator watching a video wall has open.",
      },
      {
        q: "Will remote monitoring work if our internet is slow or drops?",
        a: "It depends on the agreed configuration and the failed connection. Local processing may continue while its cameras, local network and power remain available; internet-dependent notifications, remote viewing and cloud services can be interrupted. Confirm any local response and backup connection, then test the planned outage and recovery with the site team. Automatic alert replay or history catch-up must be demonstrated before it is included in the scope.",
      },
      {
        q: "How much bandwidth does it use?",
        a: "Far less than continuously uploading every camera, which is what makes cloud-only approaches impractical on many Indian connections. Alerts carry snapshots and short clips, and full live streams are only sent when someone actually opens a view.",
      },
      {
        q: "Can I monitor several locations from one place?",
        a: "Yes, and that is the usual requirement past the second site — one view across locations with alerts routed to whoever is responsible for each. See multi-site CCTV monitoring for how that is set up.",
      },
    ],
    related: [
      "multi-site-cctv-monitoring",
      "video-analytics-software",
      "ai-intruder-detection",
      "commercial-cctv",
    ],
    insights: [
      "does-ai-cctv-work-without-internet",
      "nobody-can-watch-120-camera-feeds",
      "cctv-camera-offline-how-to-know",
      "ai-cctv-vs-security-guard-cost",
      "1000-alerts-only-one-is-real",
      "cctv-camera-tampering-detection",
      "cctv-workplace-privacy-india",
    ],
  },
  {
    slug: "multi-site-cctv-monitoring",
    group: "platform",
    navLabel: "Multi-site monitoring",
    primaryKeyword: "multi-site CCTV monitoring",
    relatedKeywords: [
      "centralised CCTV monitoring",
      "multi-location CCTV",
      "CCTV for multiple branches",
      "centralized surveillance system",
      "multi-site security monitoring",
    ],
    title:
      "Multi-Site CCTV Monitoring — Every Branch, One Screen | PGAK",
    description:
      "Every branch, plant and godown in one view, with alerts routed to whoever runs each site — instead of one app and password per location. Free site check.",
    eyebrow: "Platform",
    h1: "Every site on one screen, instead of one app per location",
    intro:
      "Multi-site CCTV monitoring usually arrives by accident. Each location buys its own recorder from whichever local vendor turned up, and by the fourth site head office is holding four apps, four passwords and no way to answer a simple question across all of them. PGAK presents every location in a single view with alerts routed to the person who actually runs each site, so the estate behaves like one system rather than four unrelated ones that happen to share a logo.",
    painPoints: [
      "Four locations, four DVR brands, four apps, four passwords held by four people.",
      "Head office cannot see a branch without phoning someone to read out a login.",
      "An alert from the Jaipur godown goes to a group chat and everyone assumes someone else is handling it.",
      "When a manager leaves, nobody is certain what they still have access to.",
    ],
    sections: [
      {
        h2: "What changes when the estate is treated as one system",
        body: "The gain is not a prettier dashboard. It is that questions spanning sites become answerable at all.",
        points: [
          {
            h3: "One view, many locations",
            text: "Cameras from every site in a single wall, grouped by location, without logging into each recorder in turn. A regional manager sees their sites; head office sees all of them.",
          },
          {
            h3: "Alerts routed per site",
            text: "A boundary alert at one plant reaches the person responsible for that plant, not a group of forty. Routing is the part that turns notifications into responses.",
          },
          {
            h3: "The same rules everywhere",
            text: "After-hours detection on the dispatch bay means the same thing at every location, rather than depending on which vendor configured which recorder and what they happened to switch on.",
          },
          {
            h3: "Access you can actually revoke",
            text: "Per-person access granted per site, removable in one place when someone leaves — instead of a shared DVR password that has been circulating since 2022.",
          },
        ],
      },
      {
        h2: "Mixed hardware, which is what every real estate looks like",
        body: "Nobody standardises across sites on purpose; it happens over years and acquisitions.",
        points: [
          {
            h3: "Brand does not have to match",
            text: "Sites are connected by consuming the streams each existing recorder already produces, so a Hikvision DVR at one location and a different NVR at another can sit in the same view.",
          },
          {
            h3: "Each site keeps detecting on its own",
            text: "An edge device per location means a site continues detecting and alerting even if its link to head office is down. The estate does not depend on one central connection staying up.",
          },
          {
            h3: "Connections that survive Indian networks",
            text: "Sites on consumer broadband, including IPv6-only connections that defeat a lot of standard remote-access setups, are handled at the network layer rather than by asking you to buy static IPs.",
          },
          {
            h3: "Adding a site is configuration, not a project",
            text: "New locations join the same view without rebuilding anything, which matters most for businesses opening branches faster than they can standardise hardware.",
          },
        ],
      },
      {
        h2: "Scale and what is honest about it",
        body: "PGAK runs live camera walls at estate scale — accounts in the region of ninety-plus cameras across locations — and the practical limit is rarely the software. It is the upstream bandwidth at each site and, more often, the site recorder itself: many DVRs and NVRs will only serve a handful of simultaneous streams before they start refusing connections, which is a hardware constraint no platform can argue its way around. Honest scoping checks the recorder's session limits during the survey, because that is the ceiling that determines how many feeds a site can actually present at once.",
      },
      {
        h2: "Attendance and reporting across locations",
        body: "Once sites are on one system the same logic extends past security. Attendance across locations becomes a single roll rather than a spreadsheet per branch, which matters for organisations moving staff between sites or running contractors across several. Gate and vehicle records become searchable across the estate rather than per notebook.",
      },
    ],
    stats: [
      { value: "One view", label: "every location, grouped by site" },
      { value: "Per-site alerts", label: "routed to whoever runs that location" },
      { value: "Mixed brands", label: "recorders do not have to match" },
      { value: "Per-person access", label: "revocable in one place" },
    ],
    faqs: [
      {
        q: "What is multi-site CCTV monitoring?",
        a: "Managing CCTV across several locations as one system — a single view of all cameras, consistent detection rules, alerts routed per site and access controlled centrally — instead of a separate recorder, app and password for every branch.",
      },
      {
        q: "Do all our sites need the same cameras and recorders?",
        a: "No. Sites are connected by consuming the streams each existing recorder already produces, so mixed brands and generations across locations are normal and expected. Standardising hardware first would be the expensive way to solve a software problem.",
      },
      {
        q: "How many cameras can be shown at once?",
        a: "The software handles estates in the ninety-plus camera range across sites. The practical limit is usually the site recorder rather than the platform — many DVRs and NVRs refuse connections past a handful of simultaneous streams, which is checked during the survey because it sets the real ceiling.",
      },
      {
        q: "What happens if one site loses internet?",
        a: "That site keeps detecting and alerting locally, because each location runs its own edge device. Its feeds drop out of the central view until the link returns, and history syncs afterwards. One site's outage does not affect the others.",
      },
      {
        q: "Can regional managers see only their own locations?",
        a: "Yes. Access is granted per person per site, so a branch manager sees their branch, a regional head sees their region, and head office sees everything — and access can be removed centrally when someone changes role or leaves.",
      },
    ],
    related: [
      "remote-cctv-monitoring",
      "industrial-cctv",
      "video-analytics-software",
      "commercial-cctv",
    ],
    insights: [
      "nobody-can-watch-120-camera-feeds",
      "multi-location-attendance-management",
      "does-ai-cctv-work-without-internet",
      "cctv-camera-offline-how-to-know",
      "dvr-vs-nvr-which-do-you-have",
      "attendance-system-for-contract-labour",
    ],
  },
  {
    slug: "anpr-number-plate-recognition",
    group: "security",
    proof: {
      heading: "The camera, and the screen the guard actually uses",
      intro:
        "Two photographs from a PGAK gate installation. They show where the camera actually sits and what the guard actually sees — the part a buyer can check against their own gate. They prove a fitting and a working console, not a read rate.",
      items: [
        {
          src: "/proof/anpr-camera-mount.webp",
          alt: "A small bullet camera on a bracket fixed to an existing gate pillar, mounted at about 1.5 metres and angled along the lane",
          width: 1000,
          height: 1501,
          title: "Mounted on the pillar that was already there",
          caption:
            "This installation uses a bullet camera on a bracket fixed to the existing gate pillar, with no new pole or civil work and one cable run. The available mounting point, cabling and capture view need checking separately at your gate.",
          conditions:
            "This photograph shows one installation, mounted at about 1.5 metres and aimed along the lane in daylight. The height and angle annotations describe this setup; the image wording about roof height is not a universal mounting rule. Your camera, capture distance, approach angle, lighting and software need to be assessed together and tested on representative vehicle passages.",
        },
        {
          src: "/proof/anpr-gate-console.webp",
          alt: "The PGAK gate console listing vehicle reads with approve and deny buttons, allow-list labels and per-read diagnostics, with all number plates blurred",
          width: 1440,
          height: 1000,
          title: "Every read is a decision someone makes",
          caption:
            "The console a gate operator works from. Each arrival is a card to approve or deny, allow-listed vehicles are marked as staff or contractor, and every read shows its own working — how many frames agreed, the margin, and how many pixels wide the plate was. As shown, each read waits for the operator's decision; any automatic admission is something a site may configure and test, not a default.",
          redaction:
            "Number plates are blurred here. A registration number identifies a person, so it is removed before anything is published — including in a screenshot used to sell the product.",
        },
      ],
      limits:
        "These show one gate, one camera position and one set of lighting conditions. They are evidence that the system has been fitted and operated, not a measurement of how it would read plates at your site — that depends on your gate, your lighting and your lane, and it is tested on your own footage before anything is quoted.",
    },
    navLabel: "ANPR system",
    primaryKeyword: "ANPR system",
    relatedKeywords: [
      "number plate recognition system",
      "ANPR camera",
      "automatic number plate recognition",
      "licence plate recognition",
      "ANPR camera system India",
      "automatic number plate recognition gate",
      "vehicle logging system",
      "licence plate recognition for factories",
    ],
    title:
      "ANPR Camera & Number Plate Recognition System | PGAK",
    description:
      "ANPR camera and automatic number plate recognition for factory and warehouse gates: plate, time and snapshot in a searchable log, tested at your gate.",
    eyebrow: "Vehicles",
    h1: "An ANPR system that makes your gate register searchable",
    intro:
      "An ANPR system can help a gate team find recorded vehicle movements by plate or time. AI Alerto by PGAK assesses the capture view, vehicle approach and operating conditions before defining a searchable log and its review workflow. Plates can be missed or misread, so the pilot compares captured records with observed traffic and keeps an agreed fallback. This page covers project scope across real gates; the vehicle and number plate recognition page explains the capability.",
    painPoints: [
      "The gate register is a paper notebook, filled in inconsistently, and unreadable after a month.",
      "Material left on a truck and reconciling which one took three weeks and never fully resolved.",
      "Resident and staff vehicles stop at the gate every single day for a check nobody actually performs.",
      "You need to confirm plate readability across all intended lanes before accepting an ANPR proposal.",
    ],
    sections: [
      {
        h2: "Where searchable vehicle records can help",
        body: "The value is concentrated in a few situations. Outside them, plate recognition is an expensive way to produce a log nobody reads.",
        points: [
          {
            h3: "Dispatch and material movement",
            text: "Factories and warehouses can compare captured vehicle records with dispatch records when investigating a movement. Confirm the fields and timestamps available, measure missed or incorrect reads, and agree any after-hours alert separately.",
          },
          {
            h3: "Gates with heavy repeat traffic",
            text: "Housing societies, office parks and campuses can assess registered-vehicle lists and visitor records. Any barrier action requires compatible hardware, agreed operating rules, a tested safety workflow and a manual fallback; a plate read alone is not permission to admit a vehicle.",
          },
          {
            h3: "Contractor and fleet oversight",
            text: "Sites where vehicles belong to other people. Arrival and departure times become evidence for billing disputes rather than a matter of recollection.",
          },
          {
            h3: "Multi-gate estates",
            text: "Large sites where a vehicle entering gate one and leaving gate three is currently two unrelated notebook entries. One searchable record across gates is the whole point.",
          },
        ],
      },
      {
        h2: "The camera is the project",
        body: "A usable plate image depends on the approach, field of view, exposure, lighting and vehicle speed. The survey checks these conditions and the intended software and processing setup together, then the pilot measures performance on actual traffic.",
        points: [
          {
            h3: "Plate height, not general coverage",
            text: "A wide overview image may show a vehicle without enough detail to read its plate. Assess mounting position, capture distance, angle and the plate size in the image; a dedicated capture view may be needed.",
          },
          {
            h3: "Enough pixels across the plate",
            text: "The plate must occupy enough of the frame to resolve characters. This is a lens, distance and angle calculation done at survey — not something a better model rescues later.",
          },
          {
            h3: "Test coverage across every intended lane",
            text: "Camera count depends on lane geometry, plate size in the image, approach angle, occlusion, speed and lighting. Some gates need a dedicated camera for each lane; confirm the layout and test all intended lanes before specifying hardware.",
          },
          {
            h3: "Headlights, rain and night",
            text: "Headlight glare, rain, shadows and changing light can affect plate capture. Include representative daytime and night traffic in the pilot, and record where exposure or illumination changes are needed.",
          },
        ],
      },
      {
        h2: "Test the plates and traffic your gate receives",
        body: "Test the plate formats and conditions your gate actually receives, including motorcycles, trucks, damaged plates and partial obstruction where present. Measure correct reads, incorrect reads and missed vehicles against an independent traffic record. Retain the agreed snapshot and manual review workflow; a difficult image is a reason to record uncertainty, not invent a plate number.",
      },
      {
        h2: "Sizing the hardware, honestly",
        body: "Processing requirements depend on the selected cameras, resolution, frame rate, number of streams and enabled analytics. Size the intended deployment and test it under the expected traffic load before quotation. Confirm whether processing hardware, camera changes, installation and barrier integration are included as separate items.",
      },
    ],
    stats: [
      { value: "Per lane", label: "coverage and processing assessed for each" },
      { value: "Indian plates", label: "tested at your gate, not assumed" },
      { value: "Snapshot kept", label: "every logged plate keeps its image" },
      { value: "Searchable", label: "across gates, instead of per notebook" },
    ],
    faqs: [
      {
        q: "Which ANPR camera is best for a factory gate?",
        a: "Choose the camera after checking capture distance, mounting angle, plate detail, approach speed and day/night lighting. A general overview camera may not provide a suitable plate image. Assess existing equipment and confirm any camera changes, coverage limits and test criteria before quotation.",
      },
      {
        q: "What is an ANPR system?",
        a: "Automatic Number Plate Recognition uses cameras and software to read visible registration plates and create searchable records. Confirm which vehicle details, direction, timestamps and snapshots the proposed workflow captures. It can support a gate register, but missed or incorrect reads still need a review process.",
      },
      {
        q: "How accurate is ANPR on Indian number plates?",
        a: "PGAK has not published a read rate. Measure correct reads, incorrect reads and missed vehicles at your gate against observed traffic, including representative daylight and night conditions. Camera setup, plate condition, approach and the recognition workflow all matter. Agree the acceptance criteria and fallback before rollout.",
      },
      {
        q: "Can ANPR run on our existing gate camera?",
        a: "Possibly, if the camera provides a suitable stream and a readable plate image under the intended operating conditions. The survey checks mounting, distance, angle, resolution, speed and lighting. Repositioning or a dedicated capture camera may be required; the assessment records any limitations before quotation.",
      },
      {
        q: "Do we need one camera for each lane?",
        a: "Not as a universal rule. Assess every intended lane for plate detail, angle, occlusion, speed and lighting. Some layouts require dedicated cameras per lane; other layouts need a different arrangement. Confirm camera count through the site survey and a representative gate test.",
      },
      {
        q: "Can ANPR open a boom barrier automatically?",
        a: "Automatic barrier opening is something a site may configure and test, not a PGAK default: recognition of a registered vehicle can trigger an action at the gate only where suitable barrier hardware is in place and can accept a trigger. Barrier supply and its electricals are a separate scope from recognition, so it is worth confirming what your gate already has before assuming automation is included.",
      },
    ],
    alsoSee: [
      { href: "/ai-video-analytics/security", label: "Ai Alerto AI Security: gate and intrusion analytics across every site" },
      { href: "/ai-video-analytics/dispatch", label: "Ai Alerto AI Dispatch: vehicle time at loading bays" },
    ],
    related: [
      "factory-security",
      "ai-cctv-for-warehouses",
      "industrial-cctv",
      "smart-perimeter-protection",
      "multi-site-cctv-monitoring",
      "residential-security",
    ],
    insights: [
      "anpr-number-plate-recognition-when-it-works",
      "where-to-place-cctv-cameras-for-ai-detection",
      "camera-resolution-vs-distance",
      "cctv-footage-legal-evidence-india",
      "how-many-cctv-cameras-does-a-factory-need",
      "what-to-do-day-after-a-theft",
    ],
  },
  {
    slug: "ai-cctv-software-uae",
    group: "security",
    proof: {
      eyebrow: "From a working PGAK gate install in India",
      heading: "What the gate operator actually works from",
      intro:
        "A screenshot from a working PGAK gate installation. It is from a site in India rather than the Emirates — PGAK has no UAE install to photograph yet, and this page is not going to imply one. What it shows is the software a gate operator uses, which is the same software a UAE site would get.",
      items: [
        {
          src: "/proof/anpr-gate-console.webp",
          alt: "The PGAK gate console listing vehicle reads with approve and deny buttons, allow-list labels and per-read diagnostics, with all number plates blurred",
          width: 1440,
          height: 1000,
          title: "Every read is a decision someone makes",
          caption:
            "The console a gate operator works from. Each arrival is a card to approve or deny, allow-listed vehicles are marked as staff or contractor, and every read shows its own working — how many frames agreed, the margin, and how many pixels wide the plate was. As shown, each read waits for the operator's decision; any automatic admission is something a site may configure and test, not a default.",
          redaction:
            "Number plates are blurred here. A registration number identifies a person, so it is removed before anything is published — including in a screenshot used to sell the product.",
        },
      ],
      limits:
        "This is one gate, one camera position and one set of lighting conditions, at a site in India. It is evidence the system has been fitted and operated, not a measurement of how it would read plates at a gate in Dubai or Sharjah — that is tested on your own footage before anything is quoted.",
    },
    navLabel: "UAE",
    primaryKeyword: "AI CCTV software UAE",
    relatedKeywords: [
      "video analytics UAE",
      "CCTV software Dubai",
      "existing camera AI retrofit UAE",
      "multi-site camera monitoring Emirates",
    ],
    title: "AI CCTV Software in the UAE for Existing Cameras | PGAK",
    description:
      "Software that adds detection and attendance to the cameras a UAE site already runs. Delivered remotely, no new hardware.",
    eyebrow: "United Arab Emirates",
    h1: "AI on the cameras a UAE site already has",
    heroPhoto: {
      file: "desk-open-office",
      widths: [800, 1600],
      alt: "A modern open-plan office floor with cubicles, of the kind that fills a Business Bay or DIFC tower",
      credit: "Doan Thanh Binh",
      sourceUrl: "https://www.pexels.com/photo/modern-open-office-space-with-cubicles-36631700/",
    },
    intro:
      "Cameras are not the gap in the Emirates. Walk any warehouse in Jebel Ali, any tower in Business Bay, any shop in a Sharjah industrial area and the cameras are already up, usually Hikvision or Dahua, usually recent. What is missing is anything that watches them. PGAK is software that runs on that existing estate and turns it into something that raises an alert, logs who came through the gate, and answers a question later without anyone scrubbing footage.",
    painPoints: [
      "The cameras are good and nobody has looked at the recorder since it was commissioned.",
      "Contracted facilities, security and cleaning staff are billed against hours nobody can verify.",
      "Four sites across three emirates, four separate apps, no single view.",
      "An incident means somebody sitting with a recorder for an afternoon.",
    ],
    sections: [
      {
        h2: "The installed base is the opportunity",
        body: "Search behaviour in the UAE says this plainly: the terms with volume are camera brands and camera prices, not analytics. The market has spent years buying hardware. That is the condition PGAK is built for, because the software is a layer on what is already mounted rather than a reason to re-cable a building. If a site has IP cameras and a recorder, the question is not what to buy — it is whether the existing feeds can carry detection, which is what the free audit answers before anything is quoted.",
      },
      {
        h2: "Contracted workforces and the hours nobody can check",
        body: "A large share of the labour on a UAE site arrives through an agency, and the invoice is a number of hours the client has no independent record of. Face recognition at the entrance produces that record as a by-product of people coming to work: arrival and departure, by person, in their own group, separate from the headline staff list. It is the same mechanism whether the entrance is a warehouse personnel gate, a tower service lobby or a site hut.",
      },
      {
        h2: "Several sites, one view",
        body: "Operators here are rarely single-site. A retail group runs across malls in two emirates; a logistics operator runs yards in Jebel Ali and Dubai South; a facilities contractor covers buildings it does not own. Where each site has its own recorder and its own app, nobody sees the estate. Alerts and entry records from every site can land in one place instead, which is usually the first thing that changes when a multi-site operator stops relying on per-site apps.",
      },
      {
        h2: "How PGAK delivers in the UAE",
        body: "PGAK serves UAE sites remotely, and for software that is the faster arrangement rather than a lesser one. The audit runs on your own feeds within days instead of waiting on a site visit, configuration is done for your cameras, and the fortnight of tuning afterwards is carried out against your real footage in your own working hours. Business here runs in English, so nothing is lost in translation. You give access to the recorder; physical camera work — repositioning a camera, a new cable run — stays with your existing installer, as it would with any software vendor.",
      },
      {
        h2: "Three very different buildings, one estate",
        photo: {
          file: "desk-cubicle-rows",
          widths: [600, 1200],
          alt: "Rows of monitors on desks in an office",
          credit: "Toàn Văn",
          sourceUrl: "https://www.pexels.com/photo/monitors-on-desks-in-office-20988575/",
        },
        body: "An operator here rarely runs one kind of property, and the detections that matter change completely between them. Setting the same rules across all three is the usual reason a system ends up muted.",
        points: [
          {
            h3: "The Jebel Ali or Dubai South warehouse",
            text: "A yard, a dock and a personnel gate. The questions are which vehicle came in, whether anything moved in the yard outside operating hours, and which of the contracted crew were actually on shift. Plate logging at the vehicle gate and a line across the yard answer the first two; the personnel gate answers the third.",
          },
          {
            h3: "The Business Bay or DIFC tower floor",
            text: "No yard and no perimeter — the whole problem is the door and the lift lobby. Here the useful record is who entered outside office hours and whether the cleaning and maintenance contractors attended when the invoice says they did.",
          },
          {
            h3: "The Sharjah or Ajman industrial unit",
            text: "Older stock, more mixed lighting, and a gate that doubles as the loading point. Detection is more constrained by what the existing cameras captured, which is exactly what the audit measures before anything is promised.",
          },
          {
            h3: "Why one rule set fails all three",
            text: "A dwell threshold that is sensible on a tower floor produces constant alerts in a working yard. Thresholds are set per position and per site, and the fortnight after go-live is spent settling them against each building's own traffic.",
          },
        ],
      },
      {
        h2: "What it will not do",
        body: "Boundaries worth setting before a trial. Detection is bounded by what the sensor captured, so a camera facing a glare source at noon stays a camera facing a glare source. Retention is the recorder's job and does not change. Access control stays whatever hardware already governs the door. And an alert is information, not intervention — it buys the minutes between something happening and somebody knowing, which is the only thing it promises.",
      },
    ],
    stats: [
      { value: "0", label: "New cameras needed on most sites" },
      { value: "7", label: "Emirates served from one dashboard" },
      { value: "2", label: "Weeks of tuning on your own footage" },
    ],
    faqs: [
      {
        q: "Do we have to replace our Hikvision or Dahua cameras?",
        a: "No, and that is the point. The software runs alongside the cameras and recorder already installed. Whether your specific feeds can carry a given detection is what the free audit establishes, before any commitment.",
      },
      {
        q: "How do you support a UAE site from outside the country?",
        a: "Remotely, and in practice that is quicker. The audit, configuration and the tuning period all run against your own feeds, so there is no waiting for an engineer to be scheduled or flown in. Physical camera work stays with your installer. PGAK does not keep an office in the Emirates and does not claim one.",
      },
      {
        q: "Can one dashboard cover sites in different emirates?",
        a: "Yes. Alerts and entry records from several sites come into one place regardless of which emirate each one sits in. That is usually the main reason a multi-site operator moves off per-site recorder apps.",
      },
      {
        q: "Does it work for the contracted staff, not just our own employees?",
        a: "Yes, and that is normally where it earns its place. Agency and contracted workers can be enrolled in their own group, so their hours are recorded independently of the invoice you receive.",
      },
    ],
    related: [
      "remote-cctv-monitoring",
      "multi-site-cctv-monitoring",
      "ai-cctv-software-saudi-arabia",
      "ai-cctv-software-qatar",
      "commercial-cctv",
    ],
    insights: [
      "add-ai-to-existing-cctv-cameras",
      "your-dvr-records-the-theft-it-doesnt-stop-it",
    ],
  },
  {
    slug: "ai-cctv-software-saudi-arabia",
    group: "security",
    proof: {
      eyebrow: "From PGAK's own test setup in India",
      heading: "Hot work flagged beside flammable storage",
      intro:
        "Eleven seconds of PGAK's own demonstration footage — a test setup in India, not a customer site and not a Saudi one. It is here because it shows the thing a continuous-process plant actually needs: two detections judged together rather than separately.",
      items: [
        {
          src: "/proof/hot-work-poster.webp",
          video: { src: "/proof/hot-work.mp4", durationSeconds: 11 },
          alt:
            "Plant camera view of a worker in a hard hat grinding a pipe and throwing a spray of sparks across the floor, with a red box labelled Hot Work Activity around him and a second red box labelled Flammable Material around three drums on a pallet to the right",
          width: 1920,
          height: 1080,
          title: "Two detections in one frame",
          caption:
            "A man in a hard hat runs an angle grinder along a pipe and the sparks carry several metres across the floor. One box marks the hot work. A second marks three drums on a pallet, two of them carrying flammable hazard diamonds. Neither detection is interesting on its own — a plant runs grinders all day, and drums sit on pallets all day. What a safety officer would want to be told is that the two are in the same frame at the same moment, which is the condition a hot work permit exists to control.",
          conditions:
            "The clip carries its own burned-in overlay: 18 February 2025, 15:24:40, Camera 01, from a fixed elevated view in daylight. The camera model, its distance from the work and the detection confidence figures are not published here yet — they are being confirmed, and this caption will be updated with them rather than estimated.",
          redaction:
            "The vessel identifier T-201A is legible in the background and has been left in, as this is PGAK's own test footage and not a customer's plant. No audio track.",
        },
      ],
      limits:
        "Demonstration footage from a test setup proves the detection runs, not that it will run at your rates on your plant. Jubail and Yanbu lighting, camera positions and permit rules are their own problem, settled on your own feeds during the audit.",
    },
    navLabel: "Saudi Arabia",
    primaryKeyword: "AI CCTV software Saudi Arabia",
    relatedKeywords: [
      "video analytics Saudi Arabia",
      "CCTV software Riyadh",
      "construction site camera monitoring KSA",
      "contractor attendance Saudi Arabia",
    ],
    title: "AI CCTV Software in Saudi Arabia: Existing Cameras | PGAK",
    description:
      "Detection and workforce records on cameras a Saudi site already runs. Configured and tuned remotely, on existing hardware.",
    eyebrow: "Saudi Arabia",
    h1: "AI CCTV software for sites across Saudi Arabia",
    heroPhoto: {
      file: "construction-sandy-site",
      widths: [800, 1600],
      alt: "Two workers in hard hats and high-visibility vests on a sandy construction site, with rebar foundations behind them",
      credit: "Mikael Blomkvist",
      sourceUrl: "https://www.pexels.com/photo/people-with-hard-hard-standing-on-the-construction-site-8961260/",
    },
    intro:
      "Saudi sites tend to be large, far apart, and staffed by a workforce that rotates. Those three facts shape the security problem more than anything about cameras: the distance makes every site visit expensive, the scale makes manual watching impossible, and the rotation makes any record that depends on recognising faces by memory worthless. PGAK adds detection and a workforce record to cameras a site already runs, without a visit.",
    painPoints: [
      "Sites hours apart, and any change means someone drives there.",
      "A contracted workforce that turns over faster than anyone can learn it.",
      "Material and plant walking off a site that is still under construction.",
      "Recorders that hold the evidence and tell nobody at the time.",
    ],
    sections: [
      {
        h2: "Distance is the cost nobody prices in",
        body: "A site in Jubail, a second in Riyadh and a third on a highway between them is a normal shape here, and the ordinary way of tuning a detection system — an engineer on site adjusting thresholds until the alerts settle — does not survive that geography. Doing the audit and the tuning against the feeds instead of in person is not a compromise in this market; it is the only version that scales past the second site.",
      },
      {
        h2: "Construction sites and the workforce question",
        photo: {
          file: "ppe-vests-helmets-rack",
          widths: [600, 1200],
          alt: "Orange high-visibility vests and blue safety helmets hanging on a rack",
          credit: "Carsten Ruthemann",
          sourceUrl: "https://www.pexels.com/photo/orange-safety-vests-and-blue-helmets-hanging-34442873/",
        },
        body: "A site that is still being built has two problems at once: plant and material leaving it, and a labour force whose hours reach the client as a figure on a subcontractor's invoice. The same cameras answer both. A line across the material yard raises an alert outside working hours; the personnel gate produces an arrival and departure record per person. Neither needs a device at a desk, which matters on a site where the office is a cabin that moves.",
      },
      {
        h2: "Industrial estates and the gate that never closes",
        body: "Jubail and Yanbu run processes that do not stop, which makes the personnel gate and the vehicle gate the two points where a day is actually measured. Plate logging at the vehicle gate turns a dispatch question into a search; face recognition at the personnel gate turns a shift into a record. Neither asks anyone to stop at a desk, which is what makes it survive a site running around the clock.",
      },
      {
        h2: "How PGAK delivers in Saudi Arabia",
        body: "PGAK serves Saudi sites remotely from India, and across this geography that is the advantage rather than the compromise: a site in Jubail and a site outside Riyadh are configured and tuned in the same week, with no travel between them and no waiting for an engineer to be routed. The software goes onto the cameras and recorder already installed; the audit that decides what those cameras can carry runs on your feeds before anything is committed. Camera work on the ground stays with whoever installed the system.",
      },
      {
        h2: "Who owns the cameras on a project site",
        body: "On a giga-project or a large contract, the camera estate often belongs to someone other than the organisation that needs the record — and that question decides more about a deployment here than any technical detail.",
        points: [
          {
            h3: "Client-owned estate, contractor workforce",
            text: "The cameras belong to the principal, the people arriving each morning work for a chain of subcontractors. The record that matters is hours by group, and it has to be produced without handing the subcontractor control of the system that measures them.",
          },
          {
            h3: "Contractor-owned, temporary estate",
            text: "Cameras put up for the duration of the build and removed afterwards. Here the value is almost entirely in the material yard and the plant compound, and the configuration should assume the estate moves as the site progresses.",
          },
          {
            h3: "Shared sites with several contractors at once",
            text: "Where multiple firms work the same site, a single gate record that separates them by group is usually more valuable than any detection, because it ends the monthly argument about attendance without anyone keeping a manual roster.",
          },
          {
            h3: "Handover",
            text: "A site that becomes an operating asset keeps the same cameras and needs different rules: the build-phase yard alerts stop making sense the day the building opens. Reconfiguring for that is a change of thresholds, not a new system.",
          },
        ],
      },
      {
        h2: "Limits worth knowing first",
        body: "Three things to settle before a Kingdom-wide rollout rather than after the first site.",
        points: [
          {
            h3: "Connectivity decides everything",
            text: "A remote site on an unreliable link will have gaps in what reaches you. The recorder keeps recording locally, but nothing is sent until the connection is back. On desert and industrial sites this is the first item on the audit, not an afterthought.",
          },
          {
            h3: "Lighting sets the ceiling",
            text: "Night detection depends on what the camera sensor recorded. No processing afterwards recovers detail that was never captured, and gate lighting is often the cheapest fix available.",
          },
          {
            h3: "Arabic is not covered",
            text: "The interface is English. For a project team working in Arabic that is a genuine constraint, and better weighed now than after a pilot.",
          },
        ],
      },
    ],
    stats: [
      { value: "0", label: "Site visits required to deploy" },
      { value: "24×7", label: "Gate cover for continuous-process sites" },
      { value: "2", label: "Weeks of tuning on your own footage" },
    ],
    faqs: [
      {
        q: "Our sites are hundreds of kilometres apart. Does that change the deployment?",
        a: "It changes it in your favour, because none of the configuration or tuning requires a visit. The audit runs on your feeds, and the fortnight of tuning afterwards is done against your own footage rather than by someone standing on site.",
      },
      {
        q: "Can it record hours for subcontracted labour?",
        a: "Yes. Workers can be enrolled in their own group so that arrivals and departures are recorded independently of the hours a subcontractor invoices for.",
      },
      {
        q: "Is there an Arabic version of the product or this page?",
        a: "Not at present. This page and the product interface are in English, and we would rather say so than imply otherwise. For a project that needs Arabic, that is a genuine limitation to weigh.",
      },
      {
        q: "What if a remote site loses its connection?",
        a: "Alerts stop until it returns, while the recorder keeps recording locally if it has power. On remote sites a reliable link matters more than any detection setting, and it is the first thing the audit looks at.",
      },
    ],
    related: [
      "ai-cctv-software-uae",
      "industrial-cctv",
      "remote-cctv-monitoring",
      "multi-site-cctv-monitoring",
      "ai-cctv-software-qatar",
    ],
    insights: [
      "add-ai-to-existing-cctv-cameras",
      "1000-alerts-only-one-is-real",
    ],
  },
  {
    slug: "ai-cctv-software-qatar",
    group: "security",
    proof: {
      eyebrow: "Recorded by PGAK on an existing line camera in India",
      heading: "Bare hands flagged on a line, no camera added",
      intro:
        "Fourteen seconds from a camera that was already fitted above a vehicle chassis line, playing at about twice real speed. The reason it is on a Qatar page: it was recorded on existing hardware, which is the whole deployment model here.",
      items: [
        {
          src: "/proof/ppe-gloves-poster.webp",
          video: { src: "/proof/ppe-gloves.mp4", durationSeconds: 14 },
          alt: "Assembly line camera view with detection boxes drawn on workers' hands and a confidence figure beside each label",
          width: 1280,
          height: 720,
          title: "Bare hands flagged, with the model's confidence on each box",
          caption:
            "Bare hands are flagged on an assembly line. The box is drawn on the hand rather than the person, and the figure beside each label is the model's confidence, which changes from frame to frame. Low figures are left in deliberately: they are the sort of detection a supervisor should be checking, not one a system should act on by itself.",
          conditions:
            "Recorded on an existing overhead line camera at a site in India; the clip's burned-in overlay reads 01-04-2023, 16:57. No camera was added for this.",
        },
      ],
      limits:
        "One line, one camera, one lighting condition, in another country. It shows the detection working on hardware that was already there — not a measurement of what a venue or facilities estate in Doha would get, which is what the audit establishes.",
    },
    navLabel: "Qatar",
    primaryKeyword: "AI CCTV software Qatar",
    relatedKeywords: [
      "video analytics Qatar",
      "CCTV software Doha",
      "venue security analytics Qatar",
      "facilities workforce attendance Doha",
    ],
    title: "AI CCTV Software in Qatar for Existing Cameras | PGAK",
    description:
      "Alerts and entry records on the cameras a Doha site already runs, set up and tuned remotely on existing hardware.",
    eyebrow: "Qatar",
    h1: "AI CCTV software for sites in Qatar",
    heroPhoto: {
      file: "desk-cubicle-rows",
      widths: [600, 1200],
      alt: "Rows of monitors on desks in an office, of the kind a facilities team staffs on shifts",
      credit: "Toàn Văn",
      sourceUrl: "https://www.pexels.com/photo/monitors-on-desks-in-office-20988575/",
    },
    intro:
      "Qatar is unusual among the markets on this site: almost the whole country is within an hour of Doha, and the building stock is newer and better specified than most. That changes what is worth saying. The multi-site argument that matters in Saudi Arabia barely applies here, and the camera-quality problem that limits older estates mostly does not. What is left is the plain one — a well-built camera system that records everything and tells nobody anything.",
    painPoints: [
      "A recent, well-specified camera estate that nobody watches in real time.",
      "Venues and facilities with large contracted workforces on rotating shifts.",
      "Reviewing an incident still means someone and a recorder and an afternoon.",
      "Access and entry logs kept on paper beside a very modern building.",
    ],
    sections: [
      {
        h2: "Good cameras, no attention",
        body: "Where an estate is new, the usual blockers are absent: resolution is adequate, placement is deliberate, lighting was designed rather than inherited. That makes Qatar one of the easier markets for a software layer to work well in, because the detections a camera can carry are mostly limited by what the camera saw, and here it saw enough. The audit is correspondingly short.",
      },
      {
        h2: "Venues, facilities and the shift workforce",
        photo: {
          file: "desk-workstations-overhead",
          widths: [600, 1200],
          alt: "An overhead view of people working at rows of desks",
          credit: "Ron Lach",
          sourceUrl: "https://www.pexels.com/photo/people-at-work-8691827/",
        },
        body: "A large part of the operating estate here is venues and the facilities organisations that run them, staffed on rotating shifts by contracted teams. The recurring question is not who broke in; it is who was actually on site during a shift, and whether the hours invoiced match. Reading faces at the staff entrance answers that without a device at a desk and without anyone maintaining a roster by hand.",
      },
      {
        h2: "One country, one metro",
        body: "Because the populated part of Qatar is effectively a single metropolitan area, an operator with several locations is usually dealing with a short drive rather than a regional estate. That makes the centralised-view argument weaker than elsewhere and the real-time alerting argument stronger: the value is in knowing now, not in collapsing distance.",
      },
      {
        h2: "How PGAK delivers in Qatar",
        body: "PGAK serves Qatari sites remotely, which on a modern estate is close to frictionless: the audit reads your feeds, configuration follows, and the tuning period runs against your own footage. Business here is conducted in English, and because the cameras are generally well specified the setup is shorter than on an older estate. Physical camera work remains with your existing installer.",
      },
      {
        h2: "Who holds the record when an FM contractor runs the building",
        body: "Much of the operating estate here is run day to day by facilities management companies on behalf of an owner, which makes one question worth settling before deployment: whose record is it.",
        points: [
          {
            h3: "The owner wants assurance",
            text: "An owner is buying evidence that the building is staffed and attended as contracted. That is an entry and attendance record, reviewed periodically rather than watched live.",
          },
          {
            h3: "The FM contractor wants operations",
            text: "The contractor needs the live alerts — a door held open, someone in a plant room out of hours — because they are the party who responds. Same cameras, different output, and both can run at once.",
          },
          {
            h3: "Venues change shape by the week",
            text: "An estate built around events runs a skeleton crew most of the time and a large temporary workforce on event days. Enrolling that temporary population by group, for a defined period, is the normal pattern rather than the exception.",
          },
        ],
      },
      {
        h2: "What it does not claim",
        body: "A new estate removes most of the usual caveats, which makes the remaining ones worth stating clearly. Nothing here intervenes in an incident; it raises an alert with a clip so a person can. Nothing here replaces the access-control hardware on a door or the guard at a desk. And a short audit is still an audit — a building being new is a good reason to expect the cameras will carry detection, not a reason to assume it.",
      },
    ],
    stats: [
      { value: "0", label: "New hardware on a modern estate" },
      { value: "1", label: "Hour: most of the country from Doha" },
      { value: "2", label: "Weeks of tuning on your own footage" },
    ],
    faqs: [
      {
        q: "Our building is new and the cameras are good. Is there anything to gain?",
        a: "Usually more than on an older estate, because the cameras can already carry the detections. A good camera system that nobody watches has the same blind spot as a poor one; the difference is that here the software has decent material to work with from day one.",
      },
      {
        q: "We only have sites in and around Doha. Does the multi-site capability matter?",
        a: "Honestly, less than it would elsewhere. In Qatar the stronger argument is real-time alerting rather than collapsing distance between sites, and it is worth buying for the reason that actually applies to you.",
      },
      {
        q: "Can it track hours for a contracted facilities team?",
        a: "Yes. Staff are enrolled in their own group and arrivals and departures are recorded at the entrance, which gives an independent record against what is invoiced.",
      },
      {
        q: "Who installs it?",
        a: "Nobody needs to travel. Configuration and the tuning period are done remotely against your feeds. Anything physical stays with the installer who put the cameras in.",
      },
    ],
    related: [
      "ai-cctv-software-uae",
      "ai-cctv-software-saudi-arabia",
      "commercial-cctv",
      "remote-cctv-monitoring",
    ],
    insights: [
      "add-ai-to-existing-cctv-cameras",
      "ai-cctv-false-alarms-how-to-reduce",
    ],
  },
  {
    slug: "ai-cctv-software-mexico",
    group: "security",
    proof: {
      eyebrow: "From a working PGAK install in India",
      heading: "Counting what crosses the line at the dock",
      intro:
        "Sixteen seconds from a PGAK camera at a loading bay during an evening unload. It is a site in India, not Mexico — but the dock is the dock, and this is the mechanism a dispatch dispute turns on.",
      items: [
        {
          src: "/proof/dock-count-poster.webp",
          video: { src: "/proof/dock-count.mp4", durationSeconds: 16 },
          alt: "Night CCTV of a truck backed onto a loading bay, with a vertical counting line drawn across the dock entrance and in and out counters displayed beside it",
          width: 1400,
          height: 787,
          title: "The count climbing during an unload",
          caption:
            "This 16-second edited extract shows one loading-bay counting line, detection labels and a running counter. Sampled overlays read three, six and seven, while the burned-in timestamps span 19:43:21 to 19:44:14 on 19 December 2022. This is not a real-time throughput measurement or an independently verified complete-unload count. At a proposed site, compare the recording and counter against an authorised manual event log and dispatch document; record missed, duplicate and unresolved passages before relying on the result.",
          conditions:
            "Recorded 19 December 2022, 19:43, on an existing dock camera with one counting line. Confidence for each detection is shown on its box — the ones here sit around 0.84 to 0.90. Counting depends on the line being crossed cleanly: two people through the gap shoulder to shoulder, or a load carried back out and in again, are the cases to test on your own bay before relying on the figure.",
          redaction:
            "The transport company's name and telephone numbers, painted along the side of the lorry, are blurred for the whole clip. They belong to a third party and are not ours to publish. The clip carries no audio track.",
        },
      ],
      limits:
        "The model is trained on a sack, and it counts sacks crossing a line. It is not an inventory system and it does not reconcile against a stock ledger. On a maquiladora dock the item type and the bay geometry are different again, and both are tested on your own footage before anything is quoted.",
    },
    navLabel: "Mexico",
    primaryKeyword: "AI CCTV software Mexico",
    relatedKeywords: [
      "video analytics Mexico",
      "camera software for maquiladora",
      "shift attendance manufacturing Mexico",
      "AI retrofit existing CCTV Mexico",
    ],
    title: "AI CCTV Software in Mexico for Existing Cameras | PGAK",
    description:
      "Detection and shift records on cameras a Mexican plant already runs \u2014 no new hardware, no local AI team needed.",
    eyebrow: "Mexico",
    h1: "AI CCTV software for plants and sites in Mexico",
    heroPhoto: {
      file: "ppe-gloved-hands",
      widths: [600, 1200],
      alt: "Gloved hands holding metal fasteners on a production line",
      credit: "Ron Lach",
      sourceUrl: "https://www.pexels.com/photo/person-wearing-protective-gloves-holding-silver-screws-8821014/",
    },
    intro:
      "Mexico buys cameras at a scale few markets match. Search demand for security cameras here runs into the hundreds of thousands of queries a month, and the result is an enormous installed base sitting in plants, yards and shops across the country, recording continuously and watched by nobody. The constraint is not hardware and has not been for years. It is that making those cameras useful has, until now, meant hiring people who are genuinely scarce here.",
    painPoints: [
      "An installed camera estate nobody has the staff to watch.",
      "Shift and contracted labour whose hours reach payroll as a number nobody verified.",
      "Material shrinkage found at stocktake rather than when it happened.",
      "Analytics projects that stalled because the specialists to run them were not available.",
    ],
    sections: [
      {
        h2: "The skills gap is the actual barrier",
        body: "Industry analyses of the Mexican surveillance market keep landing on the same obstacle: a shortage of AI, computer-vision and cybersecurity specialists makes implementation hard. That is worth naming because it is precisely the thing this product is shaped around. Nobody at your end has to build, train or maintain a model. The detections are configured against your feeds and tuned for your site, and the expertise required to keep them running stays with us rather than being a role you have to fill in a tight labour market.",
      },
      {
        h2: "Manufacturing shifts and the gate",
        photo: {
          file: "ppe-supervisor-helmet-vest",
          widths: [800, 1600],
          alt: "A supervisor in a hard hat and high-visibility vest holding a clipboard",
          credit: "RDNE Stock project",
          sourceUrl: "https://www.pexels.com/photo/a-man-in-yellow-hard-hat-holding-a-clipboard-8293670/",
        },
        body: "The border manufacturing belt and the Bajío run on shift patterns and a substantial contracted workforce. Attendance in that environment fails in a specific way: the record exists, but it is produced by a device somebody can present a colleague's credential to, and the hours reach payroll unverifiable. Reading faces at the personnel gate produces the record as a by-product of arriving, and contracted crews can be counted in their own group separately from direct staff.",
      },
      {
        h2: "Yards, docks and the hours when nothing should move",
        body: "A plant's losses usually happen at the boundary and the dock rather than inside, and usually at hours when the site is supposed to be still. A line drawn across a yard with a schedule attached distinguishes the forklift at two in the afternoon from the same movement at two in the morning. Vehicles at the gate can be logged by plate so that a dispatch question later is a search rather than an argument.",
      },
      {
        h2: "Serving Mexican operations from day one",
        body: "A Mexican plant does not have to wait for anyone to open an office locally. PGAK takes the site on remotely: the audit reads your existing feeds, the detections are configured for your gates, yards and docks, and the tuning runs against your own footage over the following fortnight. The product interface is in English, which suits plant managers and multinational operators working in English; for a team working wholly in Spanish that is worth raising early, and it is answered plainly in the questions below.",
      },
      {
        h2: "The dock, the dispatch dispute and the plate",
        body: "In an IMMEX or maquiladora operation the expensive disagreements are rarely about intruders. They are about what left the dock, on whose truck, and when — and they surface days later when paperwork and stock stop agreeing.",
        points: [
          {
            h3: "Which truck, at what time",
            text: "Plate logging at the vehicle gate turns a dispatch question into a search. Instead of someone scrubbing an afternoon of footage, the record says which plate entered, when it left, and attaches the clip.",
          },
          {
            h3: "Cross-border shift patterns",
            text: "Border plants run shifts timed around crossing times, which means gates are busiest in concentrated bursts. Attendance that depends on people queuing at a device fails precisely in those bursts; reading faces as people walk the gate does not.",
          },
          {
            h3: "Contracted crews counted separately",
            text: "Where a portion of the floor arrives through an agency, the hours reaching payroll are the agency's figure. Enrolling those crews as their own group produces an independent count without changing how anyone clocks in.",
          },
          {
            h3: "Night and weekend movement",
            text: "A yard line with a schedule separates the forklift at two in the afternoon from the same movement at two on a Sunday morning. That single distinction is usually what turns a camera estate from a recording device into something anyone bothers to act on.",
          },
        ],
      },
      {
        h2: "What it does not do",
        body: "It does not sell or replace cameras, and it does not rescue a camera that was mounted facing the wrong way. It does not stop theft; it shortens how long it takes to know. It needs power and a connection at the site to send anything. And what your particular cameras can carry is settled by looking at your feeds, not by a specification sheet.",
      },
    ],
    stats: [
      { value: "0", label: "AI specialists you have to hire" },
      { value: "0", label: "New cameras needed in most plants" },
      { value: "2", label: "Weeks of tuning on your own footage" },
    ],
    faqs: [
      {
        q: "Do we need an AI or data team to run this?",
        a: "No, and that is deliberate. The shortage of computer-vision specialists is one of the documented obstacles to analytics adoption in Mexico, so nothing here asks you to hire for it. Configuration and tuning are done against your feeds by us.",
      },
      {
        q: "Will it work with the cameras the plant already has?",
        a: "That is the normal case. The software runs on an existing camera and recorder estate. Which detections your specific feeds can support is what the free audit establishes before anything is quoted.",
      },
      {
        q: "Is the product available in Spanish?",
        a: "Not at present \u2014 the interface and this page are in English. For a site whose team works entirely in Spanish, that is a genuine limitation and worth raising early rather than discovering later.",
      },
      {
        q: "Can it separate contracted crews from our own employees?",
        a: "Yes. Contracted workers are enrolled in their own group, so their hours are recorded independently and can be checked against what the agency invoices.",
      },
    ],
    related: [
      "ai-cctv-software-colombia",
      "industrial-cctv",
      "commercial-cctv",
      "remote-cctv-monitoring",
    ],
    insights: [
      "add-ai-to-existing-cctv-cameras",
      "your-dvr-records-the-theft-it-doesnt-stop-it",
    ],
  },
  {
    slug: "ai-cctv-software-colombia",
    group: "security",
    proof: {
      eyebrow: "From a working PGAK gate install in India",
      heading: "How the camera actually gets fitted",
      intro:
        "A photograph from a working PGAK gate installation, at a site in India rather than Colombia. It is here because the most common question from a new market is a practical one: what physically has to happen at the gate.",
      items: [
        {
          src: "/proof/anpr-camera-mount.webp",
          alt: "A small bullet camera on a bracket fixed to an existing gate pillar, mounted at about 1.5 metres and angled along the lane",
          width: 1000,
          height: 1501,
          title: "Mounted on the pillar that was already there",
          caption:
            "A bullet camera on a bracket fixed to the existing gate pillar — no new pole, no civil work, one cable run. That is the normal shape of a fitting, and it is why a site in Bogotá or Medellín can usually be brought up without rebuilding anything.",
          conditions:
            "This photograph shows one installation, mounted at about 1.5 metres and aimed along the lane in daylight. The height and angle describe this setup rather than a universal mounting rule. Your camera, capture distance, approach angle, lighting and software need to be assessed together and tested on representative vehicle passages.",
        },
      ],
      limits:
        "One gate, one pillar, one lane, photographed in another country. It shows what a fitting looks like, not what your gate needs — the available mounting point, the cable route and the capture view are checked at your own site first.",
    },
    navLabel: "Colombia",
    primaryKeyword: "AI CCTV software Colombia",
    relatedKeywords: [
      "video analytics Colombia",
      "CCTV software Bogot\u00e1",
      "camera analytics Medell\u00edn",
      "warehouse camera monitoring Colombia",
    ],
    title: "AI CCTV Software in Colombia for Existing Cameras | PGAK",
    description:
      "Alerts and entry records on cameras a Colombian site already runs, configured remotely with no new hardware.",
    eyebrow: "Colombia",
    h1: "AI CCTV software for sites in Colombia",
    heroPhoto: {
      file: "desk-workstations-overhead",
      widths: [600, 1200],
      alt: "An overhead view of people working at rows of desks",
      credit: "Ron Lach",
      sourceUrl: "https://www.pexels.com/photo/people-at-work-8691827/",
    },
    intro:
      "Colombia concentrates its commercial activity into a handful of very distinct cities rather than spreading it evenly, and each of them produces a different version of the same problem. Bogot\u00e1 is corporate and logistics-heavy; Medell\u00edn has built a genuine technology and manufacturing identity; Cali and Barranquilla sit on different trade routes again. What they share is an installed camera base that records faithfully and raises nothing.",
    painPoints: [
      "Cameras in every unit and no one watching any of them live.",
      "Entry records kept in a notebook at a gate nobody audits.",
      "Several premises in different cities, each with its own recorder.",
      "Incidents reconstructed days later from footage, if it is still there.",
    ],
    sections: [
      {
        h2: "A few cities, each with its own problem",
        body: "Because activity concentrates rather than spreads, an operator here is usually in two or three cities at most, and those cities are genuinely unalike. A Bogot\u00e1 distribution centre is a dock and a vehicle gate problem. A Medell\u00edn plant is a shift and boundary problem. Treating them as one estate with one set of alert rules is the usual mistake; the detections are set per site, against each site's own footage and its own working hours.",
      },
      {
        h2: "The gate record nobody can audit",
        body: "Where entry is written down, the record exists only in the sense that paper exists. It cannot be searched, it is filled in by the person least able to refuse someone, and it is uncheckable afterwards. Face and plate recognition at the entrance replaces it with something timestamped and searchable, which usually changes the conversation about contracted staff and deliveries more than any alert does.",
      },
      {
        h2: "Running it from outside Colombia",
        body: "PGAK is based in India with no presence in Colombia, and this page will not imply otherwise. The reason that is workable is that the deployment does not need local hands: the audit reads your feeds, configuration is remote, and tuning runs against your own footage over the following fortnight. What does need someone local is physical camera work, and that stays with your installer.",
      },
      {
        h2: "Serving Colombian sites remotely",
        body: "Distance is not the obstacle it looks like. The audit, the per-site configuration and the fortnight of tuning all run against your own footage, so a Bogotá distribution centre and a Medellín plant can be brought up in the same week without anyone travelling between them. The interface is in English, which fits corporate and multinational teams; a site operating wholly in Spanish should weigh that, and the questions below say so directly.",
      },
      {
        h2: "Bogotá, Medellín and the coast want different things",
        photo: {
          file: "desk-open-office",
          widths: [800, 1600],
          alt: "A modern open-plan office floor with cubicles",
          credit: "Doan Thanh Binh",
          sourceUrl: "https://www.pexels.com/photo/modern-open-office-space-with-cubicles-36631700/",
        },
        body: "Colombia concentrates commercial activity into a few cities that are genuinely unalike, and the detections worth running differ enough that treating them as one estate is the common mistake.",
        points: [
          {
            h3: "Bogotá: docks, vehicles and volume",
            text: "The capital's distribution estate is a vehicle-gate and dock problem above all. Plate logging and a yard schedule carry most of the value; perimeter alerting matters less inside an industrial park than it does on an isolated site.",
          },
          {
            h3: "Medellín: shifts and the boundary",
            text: "A manufacturing and technology base with a more settled workforce, where the recurring questions are shift attendance at the personnel gate and movement at the boundary outside working hours.",
          },
          {
            h3: "Cali and Barranquilla: trade routes",
            text: "Sites oriented around moving goods rather than making them, where who entered and which vehicle carried what is the record that gets asked for, often weeks afterwards.",
          },
          {
            h3: "Why rules are set per site",
            text: "Detections are configured against each site's own footage and its own working hours. A rule tuned for a Bogotá dock produces noise on a Medellín boundary, and a system producing noise gets ignored within a month.",
          },
        ],
      },
      {
        h2: "Limits",
        body: "Said once, plainly. What a camera recorded is the ceiling on what can be detected from it, so placement and light are decided before software is. An alert needs the premises online to leave the building. Footage retention stays a property of the recorder you already own. And none of this intervenes — it tells somebody, with a clip, earlier than they would otherwise have found out.",
      },
    ],
    stats: [
      { value: "0", label: "Travel between cities to deploy" },
      { value: "3", label: "Main commercial cities covered" },
      { value: "2", label: "Weeks of tuning on your own footage" },
    ],
    faqs: [
      {
        q: "We have sites in Bogot\u00e1 and Medell\u00edn. Can the rules differ per site?",
        a: "They should. Those two cities produce quite different patterns, and detections are configured per site against that site's own footage and working hours rather than applied as one estate-wide rule.",
      },
      {
        q: "Can we keep our existing cameras and recorder?",
        a: "Yes, that is the normal deployment. The audit establishes which detections your current feeds can carry before anything is quoted or changed.",
      },
      {
        q: "Is anything available in Spanish?",
        a: "Not currently. The interface and this page are English-only, which suits English-speaking corporate teams and does not suit a site working entirely in Spanish. Worth settling before a trial rather than after.",
      },
      {
        q: "Who comes to the site?",
        a: "Nobody from our side. The audit, configuration and tuning are remote. Physical work on the cameras stays with whoever installed them.",
      },
    ],
    related: [
      "ai-cctv-software-mexico",
      "commercial-cctv",
      "industrial-cctv",
      "multi-site-cctv-monitoring",
    ],
    insights: [
      "add-ai-to-existing-cctv-cameras",
      "1000-alerts-only-one-is-real",
    ],
  },
];

export function getSolution(slug: string): Solution | undefined {
  return SOLUTIONS.find((s) => s.slug === slug);
}

export const SOLUTION_SLUGS = SOLUTIONS.map((s) => s.slug);

/**
 * Country pages kept live for visitors but out of Google's index.
 * Owner, 2 Dec 2026 ("Yes, start with those"): PGAK has no install, office or
 * partner in these countries yet, so near-identical per-country pages read as
 * doorway pages. They drew 1-12 impressions each in 90 days. The pages render
 * with robots "noindex, follow", and the sitemap and llms.txt leave them out.
 * Take a slug off this list only when that country has a real local install
 * or partner to write about.
 */
export const NOINDEX_SOLUTION_SLUGS: ReadonlySet<string> = new Set([
  "ai-cctv-software-uae",
  "ai-cctv-software-saudi-arabia",
  "ai-cctv-software-qatar",
  "ai-cctv-software-mexico",
  "ai-cctv-software-colombia",
]);

/** Solutions that belong in the sitemap and llms.txt. */
export const INDEXED_SOLUTIONS = SOLUTIONS.filter((s) => !NOINDEX_SOLUTION_SLUGS.has(s.slug));

/** Solutions bucketed by nav group, in display order. */
export const SOLUTIONS_BY_GROUP: { group: SolutionGroup; items: Solution[] }[] = (
  ["security", "attendance", "platform"] as SolutionGroup[]
).map((group) => ({ group, items: SOLUTIONS.filter((s) => s.group === group) }));

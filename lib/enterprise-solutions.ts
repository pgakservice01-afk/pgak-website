/**
 * The five Ai Alerto solutions. Kept apart from lib/enterprise.ts so the
 * client-side enquiry form can import this short list without bundling every
 * page's copy into the browser.
 */
export type Solution = {
  slug: "dispatch" | "safety" | "security" | "productivity" | "quality";
  name: string;
  /** The customer's pain, in their words (owner's sheet). */
  pain: string;
  tile: string;
  /** "demo" = live demonstration available today; "pilot" = pilot programme only. */
  status: "demo" | "pilot";
};

export const SOLUTIONS: Solution[] = [
  {
    slug: "dispatch",
    name: "AI Dispatch",
    pain: "Wrong shipments, theft at the dock and loading delays",
    tile: "Watch loading bays and dispatch areas: items counted across a line, vehicles timed at the bay, activity flagged outside agreed hours.",
    status: "demo",
  },
  {
    slug: "safety",
    name: "AI Safety",
    pain: "Forklift risks and PPE violations",
    tile: "Flag people too close to moving forklifts, missing PPE and entry into machine zones, for a supervisor to act on.",
    status: "demo",
  },
  {
    slug: "security",
    name: "AI Security",
    pain: "Intrusion and unauthorised access",
    tile: "After-hours intrusion and restricted-area alerts, plus a searchable number-plate log at your gates.",
    status: "demo",
  },
  {
    slug: "productivity",
    name: "AI Productivity",
    pain: "Operational bottlenecks",
    tile: "People counts, occupancy and waiting time at bays, counters and stations, so delays show up as numbers.",
    status: "demo",
  },
  {
    slug: "quality",
    name: "AI Quality",
    pain: "Manufacturing defects",
    tile: "Visual defect checks at a line station. Offered as a pilot programme, scoped product by product.",
    status: "pilot",
  },
];

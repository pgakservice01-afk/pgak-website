import Link from "next/link";

import BuyerPage, { BuyerCTA } from "@/components/b2b/Page";
import PrintButton from "@/components/PrintButton";
import { faqSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

/**
 * Warehouse and forklift safety checklist (25 Dec 2026).
 *
 * Why: the Semrush US gap (protex.ai, voxelai.com, intenseye.com) showed
 * "warehouse safety checklist" (260 a month, KD 6) and "forklift safety
 * checklist" (210, KD 16) with no page here, and Google India adds "safety
 * audit checklist" (320). The people who search them run warehouses and
 * EHS teams: the buyers of AI Safety.
 *
 * Like the scope worksheet, it is printed and filled in by hand. Nothing typed
 * or ticked here is sent anywhere.
 */

const PATH = "/resources/warehouse-safety-checklist";

export const metadata = pageMeta({
  title: "Warehouse Safety Checklist and Forklift Pre-Use Check | Ai Alerto",
  description:
    "A printable warehouse safety checklist: a daily forklift pre-use check and a weekly walk-through of aisles, racking, docks, fire exits, PPE and charging areas.",
  path: PATH,
  keywords: [
    "warehouse safety checklist",
    "forklift safety checklist",
    "forklift pre use checklist",
    "forklift daily checklist",
    "safety audit checklist",
    "warehouse safety inspection checklist",
  ],
});

const FORKLIFT_CHECKS = [
  "Data plate fitted and readable; rated capacity known for the attachment in use",
  "Forks: no cracks, bends or heavy heel wear; locking pins in place",
  "Mast, chains and rollers: no damage, no loose or kinked links",
  "Hydraulic hoses and cylinders: no leaks, no puddles under the truck",
  "Tyres or wheels: no cuts, chunks missing or flat spots",
  "Overhead guard and load backrest: fitted, not bent or cracked",
  "Seat belt or operator restraint: fitted and working",
  "Horn, lights, reversing alarm and any warning light: working",
  "Service brake and parking brake: hold the truck",
  "Steering: no excess play, returns normally",
  "Lift, tilt and lower controls: smooth, labelled, return to neutral",
  "Battery and connector (electric) or cylinder, hoses and valve (gas): secure, no damage, no smell of gas",
  "Fire extinguisher, where fitted: present and in date",
];

const WALK_THROUGH: { area: string; items: string[] }[] = [
  {
    area: "Aisles and traffic routes",
    items: [
      "Pedestrian walkways marked and clear of stock and pallets",
      "Pedestrians and forklifts kept apart where possible, with marked crossing points",
      "Mirrors or warning lights at blind corners and doorways",
      "Speed limits and one-way routes signed and followed",
      "Doors used by vehicles have vision panels, and pedestrian doors are separate",
    ],
  },
  {
    area: "Racking and storage",
    items: [
      "No damaged uprights, beams or bracing; damage reported and the bay emptied if serious",
      "Beam locks in place and floor fixings present",
      "Load signs visible; no bay loaded beyond its rated capacity",
      "No pallets overhanging the beams, no broken pallets in use",
      "Heavy items stored low; nothing stacked against the racking",
    ],
  },
  {
    area: "Loading docks",
    items: [
      "Wheel chocks or vehicle restraints used for every trailer being loaded",
      "Dock edges marked; dock doors closed when no vehicle is at the bay",
      "Dock levellers and plates in good condition and rated for the load",
      "Drivers kept in a safe waiting area away from the loading zone",
    ],
  },
  {
    area: "Housekeeping",
    items: [
      "Floors free of spills, shrink-wrap, strapping and loose debris",
      "Spill kit stocked and easy to reach",
      "Waste and empty pallets removed to their marked area",
    ],
  },
  {
    area: "Fire and emergency",
    items: [
      "Exit routes and fire doors unobstructed, signed and not locked from inside",
      "Extinguishers in place, visible and in date",
      "Stock kept clear of sprinkler heads, alarm call points and electrical panels",
      "Emergency lighting working",
      "Assembly point signed, and the evacuation drill held when it was due",
    ],
  },
  {
    area: "PPE",
    items: [
      "Hi-vis worn in every area where vehicles move",
      "Safety footwear worn on the warehouse floor",
      "Required PPE signed at the entry to each zone",
      "Visitors and drivers given PPE before entering vehicle areas",
    ],
  },
  {
    area: "Battery charging and fuel",
    items: [
      "Charging area ventilated, signed and kept free of ignition sources",
      "Eyewash and the PPE for handling batteries available at the charging point",
      "Gas cylinders stored upright, secured, outside or in a ventilated cage",
    ],
  },
  {
    area: "People and records",
    items: [
      "Every forklift operator trained and authorised under the site's rules",
      "Pre-use checks done and signed for every truck in use this week",
      "Near misses reported this week, and the actions from them closed or in progress",
      "Defects found on the last walk-through fixed",
    ],
  },
];

const FAQ = [
  {
    q: "How often should a forklift be checked?",
    a: "Good practice is a check by the operator before each shift the truck is used, on a written checklist like this one. In the US, OSHA requires powered industrial trucks to be examined before being placed in service, daily, or after each shift where trucks run around the clock. A truck with a defect that affects safety stays out of use until it is repaired.",
  },
  {
    q: "What should a warehouse safety checklist include?",
    a: "Traffic routes and pedestrian separation, racking condition, loading docks, housekeeping, fire exits and extinguishers, PPE, battery charging and fuel areas, and the records behind them: operator training, pre-use checks and near-miss reports.",
  },
  {
    q: "Who should carry out the warehouse walk-through?",
    a: "A supervisor or safety officer who knows the site, ideally with someone from the shift being inspected. Rotating who walks it brings fresh eyes to the same aisles.",
  },
];

function CheckTable({ rows, caption }: { rows: string[]; caption?: string }) {
  return (
    <div className="buyer-table-wrap">
      <table className="buyer-table">
        {caption && <caption>{caption}</caption>}
        <thead>
          <tr>
            <th scope="col">Check</th>
            <th scope="col">OK</th>
            <th scope="col">Not OK</th>
            <th scope="col">N/A</th>
            <th scope="col">Note or action</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r}>
              <th scope="row" style={{ width: "48%" }}>{r}</th>
              <td>☐</td>
              <td>☐</td>
              <td>☐</td>
              <td>&nbsp;</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Page() {
  return (
    <BuyerPage
      title="Warehouse and forklift safety checklist"
      intro="A daily pre-use check for each forklift and a weekly walk-through of the warehouse floor. Print it, fill it in by hand, and keep it with the site's safety records."
      path={PATH}
      eyebrow="SAFETY CHECKLIST"
      schema={[faqSchema(FAQ)]}
    >
      <div className="evidence-meta">
        <span>Print or save as PDF</span>
        <span>Adapt it to your site&apos;s own risk assessment and rules</span>
      </div>
      <PrintButton />

      <section>
        <h2>1. Forklift pre-use check (each truck, each shift)</h2>
        <p>
          Truck number ________ &nbsp; Shift ________ &nbsp; Date ________ &nbsp; Operator ____________ &nbsp;
          Hour meter ________
        </p>
        <CheckTable rows={FORKLIFT_CHECKS} />
        <p>
          <strong>Any &ldquo;Not OK&rdquo; that affects braking, steering, lifting or warning devices:</strong> the
          truck is tagged out of use and reported to the supervisor before the shift starts.
        </p>
        <p>Operator signature ____________ &nbsp; Supervisor ____________</p>
      </section>

      <section>
        <h2>2. Weekly warehouse walk-through</h2>
        <p>
          Area or building ____________ &nbsp; Week of ________ &nbsp; Walked by ____________
        </p>
        {WALK_THROUGH.map((g) => (
          <div key={g.area}>
            <h3>{g.area}</h3>
            <CheckTable rows={g.items} />
          </div>
        ))}
      </section>

      <section>
        <h2>3. Actions</h2>
        <div className="buyer-table-wrap">
          <table className="buyer-table">
            <thead>
              <tr>
                <th scope="col">What was found</th>
                <th scope="col">Action</th>
                <th scope="col">Owner</th>
                <th scope="col">Due</th>
                <th scope="col">Closed</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <tr key={i}>
                  <td>&nbsp;</td>
                  <td></td>
                  <td></td>
                  <td></td>
                  <td>☐</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2>Questions</h2>
        {FAQ.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </section>

      <section>
        <h2>What a walk-through misses</h2>
        <p>
          A walk-through shows the warehouse as it is for an hour a week. The people walking
          through forklift aisles, the missing hi-vis and the trips into roped-off zones happen on
          the other shifts, in front of CCTV cameras nobody is watching.
        </p>
        <p>
          Ai Alerto AI Safety watches the cameras you already have for the conditions you choose: a
          person too close to a moving forklift, a missing helmet or hi-vis vest in a mandatory zone,
          a person inside a restricted or machine zone. Each alert goes to the area supervisor with
          the clip, and each rule is tested on your own camera views in a pilot before rollout. See{" "}
          <Link href="/ai-video-analytics/safety" className="text-link">AI Safety</Link>, or work out your{" "}
          <Link href="/calculators/safety-incident-rate" className="text-link">TRIR and LTIFR</Link>.
        </p>
      </section>

      <BuyerCTA label="Book a free enterprise assessment" href="/enterprise-assessment" />
    </BuyerPage>
  );
}

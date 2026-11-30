/**
 * Ai Alerto ELV consulting: content for /elv-consulting and its two system
 * pages, rendered by components/elv/ElvPage.tsx.
 *
 * Owner's decisions (29 Nov 2026), which this copy must keep to:
 *   - Systems: CCTV, networking and Wi-Fi, structured cabling and fibre. Nothing
 *     else (no access control, intrusion, intercom, PA, ANPR, Civil 3D, GIS).
 *   - Services: concept and schematic design, CCTV coverage / blind-spot study,
 *     3D model from PDF drawings, shop-drawing review. Remote, site visits on
 *     request.
 *   - No client project is mentioned anywhere, and no past-project claims.
 *   - No price (priced by floor area after a scope review), no turnaround
 *     promises, no standards cited, no software named, no team names.
 *   - Brand: Ai Alerto. Designs may recommend Ai Alerto analytics, disclosed as
 *     our own software, and kept within lib/b2b/claims.ts (no function is
 *     presented as proven here).
 *   - Handover: DWG drawings, 3D model file, PDF coverage report, Excel camera
 *     schedule.
 */

export type ElvCard = { title: string; body: string; href?: string; linkText?: string };
export type ElvFaq = { q: string; a: string };

export type ElvBlock =
  | { type: "cards"; id: string; heading: string; lede?: string; cols?: 2 | 3; numbered?: boolean; tint?: boolean; items: ElvCard[] }
  | { type: "steps"; id: string; heading: string; lede?: string; tint?: boolean; items: string[] }
  | { type: "demo"; id: string; heading: string; lede: string; tint?: boolean }
  | { type: "bands"; id: string; heading: string; lede: string; note: string; tint?: boolean }
  | { type: "text"; id: string; heading: string; paragraphs: string[]; links?: { href: string; text: string }[]; tint?: boolean };

export type ElvPageData = {
  path: string;
  /** <title>: 50–60 characters. */
  metaTitle: string;
  /** Meta description: 155 characters or fewer. */
  description: string;
  keywords: string[];
  breadcrumb: string;
  serviceName: string;
  serviceType: string;
  eyebrow: string;
  /** The one H1: under 70 characters. */
  h1: string;
  lede: string;
  trustline: string;
  blocks: ElvBlock[];
  faqs: ElvFaq[];
  related: { href: string; text: string }[];
};

export const ELV_HUB = "/elv-consulting";
export const ELV_CCTV = "/elv-consulting/cctv-design";
export const ELV_NETWORK = "/elv-consulting/network-cabling-design";

const TRUSTLINE =
  "Delivered remotely from your drawings, with site visits on request. Priced by floor area after a scope review.";

/** Shared: what the handover contains. */
const HANDOVER: ElvCard[] = [
  { title: "DWG drawings", body: "System layouts on your floor plans, editable in CAD by your team and the contractor." },
  { title: "3D model file", body: "The editable building and camera model the coverage study was run on." },
  { title: "PDF coverage report", body: "Findings floor by floor: blind areas, overlaps, views into private rooms, and what was changed to fix them." },
  { title: "Excel camera schedule", body: "One row per camera: location, mounting height, lens, view direction and how far each level of image detail reaches." },
];

/** Shared: the analytics disclosure. Keep it within lib/b2b/claims.ts. */
const ANALYTICS: ElvBlock = {
  type: "text",
  id: "analytics",
  heading: "Where Ai Alerto analytics fits",
  paragraphs: [
    "Ai Alerto ELV consulting is run by PGAK, the company that makes Ai Alerto video analytics software for compatible IP cameras. Where a project needs analytics on its cameras, we may recommend Ai Alerto, and the design says so plainly.",
    "The design then allows for what analytics depends on: clear camera views of the areas that matter, stream access, network capacity and processing. Which functions suit a building is confirmed on its own footage first, never assumed from a brochure.",
  ],
  links: [{ href: "/platform/capabilities", text: "See what Ai Alerto has demonstrated, and what it has not" }],
};

export const ELV_PAGES: Record<string, ElvPageData> = {
  [ELV_HUB]: {
    path: ELV_HUB,
    metaTitle: "ELV Design Consulting: CCTV, Network & Cabling | Ai Alerto",
    description:
      "ELV design for CCTV, networking and structured cabling, with camera coverage tested on a 3D model of your building. Remote, priced by floor area.",
    keywords: ["ELV consultant", "ELV design consultancy", "ELV design", "CCTV design consultant", "structured cabling design", "low voltage system design"],
    breadcrumb: "ELV consulting",
    serviceName: "ELV design consulting",
    serviceType: "ELV design consultancy",
    eyebrow: "Ai Alerto ELV consulting",
    h1: "ELV design consulting for CCTV, networks and cabling",
    lede:
      "We design a building's extra-low-voltage systems at concept and schematic stage: CCTV, networking and Wi-Fi, and structured cabling and fibre. A model-based coverage study helps identify potential blind spots and views into private areas, with drawing assumptions and site checks recorded for review.",
    trustline: TRUSTLINE,
    blocks: [
      {
        type: "cards",
        id: "systems",
        heading: "What we design",
        lede: "Three systems that share one model, one camera schedule and one set of comms rooms.",
        items: [
          {
            title: "CCTV",
            body: "Camera positions, mounting heights, lenses and views, tested for coverage and image detail on a 3D model. Private rooms are kept out of view.",
            href: ELV_CCTV,
            linkText: "CCTV design and coverage study",
          },
          {
            title: "Networking and Wi-Fi",
            body: "Switch locations, power over Ethernet, video bandwidth and recording storage, and access point positions for Wi-Fi.",
            href: ELV_NETWORK,
            linkText: "Network and cabling design",
          },
          {
            title: "Structured cabling and fibre",
            body: "Outlet positions, cable routes and containment, comms rooms and racks, and the fibre backbone between floors and buildings.",
            href: ELV_NETWORK,
            linkText: "Network and cabling design",
          },
        ],
      },
      {
        type: "cards",
        id: "services",
        heading: "What we do",
        cols: 2,
        numbered: true,
        tint: true,
        items: [
          {
            title: "Concept and schematic design",
            body: "System layouts on your architectural drawings, the design intent behind them, and the schedules a contractor needs to price and detail the work.",
          },
          {
            title: "CCTV coverage and blind-spot study",
            body: "Camera views are reviewed against the walls, columns and doors represented in the model. Potential blind areas, overlaps and views into private rooms are marked, with proposed changes and unresolved assumptions recorded before the design is issued.",
          },
          {
            title: "3D model from your PDF drawings",
            body: "No CAD or BIM model yet? We rebuild the floors in 3D from PDF or image drawings, so the design and the study can start from what you already have.",
          },
          {
            title: "Shop-drawing review",
            body: "We check the installer's drawings against the design: camera positions and angles, cable routes, rack layouts, and any change that opens a gap in coverage.",
          },
        ],
      },
      {
        type: "demo",
        id: "model",
        heading: "Try the coverage model on a sample building",
        lede:
          "Rotate the building, click a camera to see what it sees and how image detail falls with distance, then compare the layout before and after a coverage review. The building is made up for this page, and every figure in it is worked out live from its walls and cameras.",
      },
      {
        type: "cards",
        id: "who",
        heading: "Who we work with",
        tint: true,
        items: [
          {
            title: "Architects and lead consultants",
            body: "You need the ELV part of the design done by a specialist and coordinated with your drawings, without taking on a separate design team.",
          },
          {
            title: "MEP consultants",
            body: "You carry the ELV scope and want the CCTV, network and cabling design produced under your package, in files your team can edit.",
          },
          {
            title: "Contractors and integrators",
            body: "You need a coverage check before cameras are bought, a design to work from, or an independent look at a layout before it is installed.",
          },
        ],
      },
      {
        type: "steps",
        id: "process",
        heading: "How a project runs",
        items: [
          "Send your drawings: PDF, image or DWG floor plans, and a note on what the building is for.",
          "Scope call: we agree the systems, the areas to cover and the outputs, and confirm the fee by floor area.",
          "Model and design: we build the 3D model, lay out the systems and run the coverage study.",
          "Review with your team: you comment on the layouts and findings, and we revise.",
          "Handover: editable files that your team and the contractor can work from.",
        ],
      },
      { type: "cards", id: "handover", heading: "What you receive", cols: 2, tint: true, items: HANDOVER },
      ANALYTICS,
    ],
    faqs: [
      {
        q: "What is ELV design?",
        a: "ELV stands for extra-low voltage: the building systems that run on low-voltage power and data, such as CCTV, networks, Wi-Fi and the cabling that connects them. ELV design decides where each device goes, how it is cabled and powered, and what it has to achieve.",
      },
      { q: "Which systems do you design?", a: "CCTV, networking and Wi-Fi, and structured cabling and fibre." },
      {
        q: "Can you work from PDF drawings?",
        a: "Yes. If there is no CAD or BIM model, we rebuild the floors in 3D from PDF or image drawings, then design and test on that model.",
      },
      {
        q: "Do you visit the site?",
        a: "The work is done remotely from your drawings. Site visits can be arranged on request and are quoted separately.",
      },
      {
        q: "How is the fee worked out?",
        a: "By floor area, after a scope review of your drawings and the systems you need. We do not publish a rate because the scope changes from one building to the next.",
      },
      {
        q: "How long does a design take?",
        a: "The programme is agreed for each project at the scope stage, once the drawings, systems and outputs are known.",
      },
      {
        q: "Do you recommend particular equipment brands?",
        a: "Cameras and network equipment are specified by what they must achieve, such as resolution, lens and the image detail needed at a given distance. Where a project needs video analytics we may recommend Ai Alerto, which is our own software, and we say so in the design.",
      },
      {
        q: "Can you review an installer's drawings?",
        a: "Yes. Shop-drawing review checks the installer's drawings against the design before work starts, including any change that affects camera coverage.",
      },
    ],
    related: [
      { href: ELV_CCTV, text: "CCTV design and blind-spot study" },
      { href: ELV_NETWORK, text: "Network, Wi-Fi and structured cabling design" },
    ],
  },

  [ELV_CCTV]: {
    path: ELV_CCTV,
    metaTitle: "CCTV Design and Blind-Spot Study on a 3D Model | Ai Alerto",
    description:
      "CCTV design tested on a 3D model of your building: camera positions, lenses, image detail by distance, blind spots and privacy zones. Remote delivery.",
    keywords: ["CCTV design consultant", "CCTV coverage study", "CCTV blind spot analysis", "CCTV layout design", "camera coverage 3D model", "pixel density CCTV design"],
    breadcrumb: "CCTV design",
    serviceName: "CCTV design and coverage study",
    serviceType: "CCTV system design",
    eyebrow: "Ai Alerto ELV consulting · CCTV",
    h1: "CCTV design and blind-spot study on a 3D model",
    lede:
      "We place cameras on a 3D model built from your drawings and review their expected views. The study highlights potential obstructions, image-detail limits and views into private rooms, with proposed changes and assumptions to verify against the installed camera views.",
    trustline: TRUSTLINE,
    blocks: [
      {
        type: "cards",
        id: "covers",
        heading: "What the CCTV design covers",
        items: [
          {
            title: "Camera positions and heights",
            body: "Each camera placed on the drawings with its mounting height and view direction, for the areas the brief says must be covered.",
          },
          {
            title: "Lenses and views",
            body: "A lens chosen for what each camera has to achieve at the distance it works at, rather than one lens for every location.",
          },
          {
            title: "Image detail by distance",
            body: "Illustrative pixel-density bands show how image-detail estimates change with distance. The required task, such as reviewing a face or a plate, still needs a suitable view and a check of representative recorded footage.",
          },
          {
            title: "Privacy zones",
            body: "Toilets, changing rooms and other private rooms are marked. A view into one is redesigned or given a privacy mask, and the report says which.",
          },
          {
            title: "Camera schedule",
            body: "One row per camera: location, height, lens, direction and reach at each level of image detail, ready for the contractor to price.",
          },
          {
            title: "Bandwidth and storage",
            body: "Estimated video bandwidth and recording storage for the camera count, carried into the network design.",
            href: ELV_NETWORK,
            linkText: "Network and cabling design",
          },
        ],
      },
      {
        type: "demo",
        id: "model",
        heading: "See a coverage study on a sample building",
        lede:
          "Click a camera to see its view and how far each level of image detail reaches. Switch between the first layout and the layout after review to see blind areas close and a view into the toilets get masked. The building is made up for this page.",
        tint: true,
      },
      {
        type: "bands",
        id: "bands",
        heading: "The four levels of image detail",
        lede:
          "The sample uses the planning values commonly cited for CCTV design, in pixels per metre at the subject: 25, 62.5, 125 and 250. Coverage in the sample is judged at the Observe level. The distances below use a 2560-pixel-wide image and a 90° horizontal field of view; they are geometric estimates for this example.",
        note:
          "Lighting, focus, motion, viewing angle and compression affect usable detail. Confirm the required task on representative recorded footage, and verify proposed privacy masks in the live and recorded views. These example bands do not establish analytics performance.",
      },
      {
        type: "steps",
        id: "study",
        heading: "How the coverage study works",
        tint: true,
        items: [
          "Build the 3D model from your drawings: CAD, BIM, or PDF and image plans.",
          "Mark the areas that must be covered, the areas out of scope, and the privacy zones.",
          "Place the cameras, as drawn or as our first layout, and test every view against walls, columns and doors.",
          "Report blind areas, areas seen by only one camera, and any view into a private room.",
          "Add or move cameras and test again until the brief is met.",
          "Hand over the model, the report, the camera schedule and the drawings.",
        ],
      },
      {
        type: "text",
        id: "shop-drawings",
        heading: "Shop-drawing review",
        paragraphs: [
          "When the installer issues shop drawings, we check camera positions, heights and angles against the study. A camera moved to clear a duct or a beam can open a blind spot, so each change is tested on the model before it is approved.",
        ],
      },
      ANALYTICS,
    ],
    faqs: [
      {
        q: "What is a CCTV blind-spot study?",
        a: "A review of camera views against the walls, columns and doors represented in the building model, highlighting potential blind areas and single-camera coverage. Proposed changes can be reviewed before installation, with design revisions and any site work agreed in scope.",
      },
      {
        q: "What do identify, recognise, observe and detect mean?",
        a: "They are levels of image detail at the subject, in pixels per metre. The commonly cited planning values are 25 to detect that someone is there, 62.5 to observe clothing and actions, 125 to recognise a known person and 250 to identify a person or read a plate. The numbers alone do not establish face or plate legibility, identification or analytics performance; agree the required task and verify it on representative recorded footage.",
      },
      {
        q: "Can you check a camera layout that is already drawn?",
        a: "Yes. We model the building, place the cameras as drawn and report blind areas, overlaps and views into private rooms, with the changes that fix them.",
      },
      {
        q: "How do you keep cameras out of private rooms?",
        a: "Toilets, changing rooms and other private rooms are marked as privacy zones on the model. Any camera that can see into one, even through a doorway, is moved, re-aimed or given a privacy mask, and the report records which.",
      },
      {
        q: "Do you choose the camera brand?",
        a: "We specify performance: resolution, lens and the image detail needed at each position. Where analytics are needed we may recommend Ai Alerto, our own software, and the design says so.",
      },
      {
        q: "What do we receive at the end?",
        a: "DWG drawings, the 3D model file, a PDF coverage report and an Excel camera schedule.",
      },
    ],
    related: [
      { href: ELV_HUB, text: "ELV design consulting: all systems" },
      { href: ELV_NETWORK, text: "Network, Wi-Fi and structured cabling design" },
    ],
  },

  [ELV_NETWORK]: {
    path: ELV_NETWORK,
    metaTitle: "Network, Wi-Fi and Structured Cabling Design | Ai Alerto",
    description:
      "Concept design for a building's network, Wi-Fi and structured cabling: switches, PoE, video bandwidth and storage, cable and fibre routes, comms rooms.",
    keywords: ["structured cabling design", "network design consultant", "fibre backbone design", "comms room design", "PoE budget", "CCTV network design"],
    breadcrumb: "Network and cabling design",
    serviceName: "Network, Wi-Fi and structured cabling design",
    serviceType: "Network and structured cabling design",
    eyebrow: "Ai Alerto ELV consulting · Network and cabling",
    h1: "Network, Wi-Fi and structured cabling design",
    lede:
      "We design the network and cabling that a building's cameras, Wi-Fi and other systems run on: where switches and racks go, how copper and fibre are routed, and how much bandwidth, power and storage the system needs.",
    trustline: TRUSTLINE,
    blocks: [
      {
        type: "cards",
        id: "covers",
        heading: "What the design covers",
        items: [
          {
            title: "Network concept",
            body: "Core and edge switch locations, links between floors and buildings, and camera traffic kept separate from office traffic.",
          },
          {
            title: "Power over Ethernet",
            body: "A power budget for each switch, covering the cameras, access points and other devices it feeds.",
          },
          {
            title: "Video bandwidth and storage",
            body: "Bandwidth per switch and uplink, and recording storage for the camera count and the number of days you need to keep.",
          },
          {
            title: "Wi-Fi",
            body: "Access point positions planned on the 3D model by room use and wall layout. A survey after fit-out confirms the coverage.",
          },
          {
            title: "Structured cabling",
            body: "Outlet positions, horizontal cable routes and containment, with copper runs kept within their distance limits.",
          },
          {
            title: "Fibre backbone and comms rooms",
            body: "Fibre routes between comms rooms, floors and buildings, and the position and size of the racks in each comms room.",
          },
        ],
      },
      {
        type: "steps",
        id: "with-cctv",
        heading: "How it fits with the CCTV design",
        tint: true,
        items: [
          "The camera schedule from the coverage study gives the device count, power and video bandwidth.",
          "Comms rooms are placed so that cable runs stay within their limits.",
          "Switches, power budgets and uplinks are sized floor by floor.",
          "Cable and fibre routes are drawn on the floor plans.",
          "The installer's shop drawings are checked against the design before work starts.",
        ],
      },
      {
        type: "cards",
        id: "handover",
        heading: "What you receive",
        cols: 2,
        items: [
          { title: "DWG drawings", body: "Network, Wi-Fi and cabling layouts on your floor plans: device and outlet positions, routes and comms rooms." },
          { title: "Design figures", body: "Bandwidth, power over Ethernet and recording storage, worked out from the camera schedule and your retention period." },
          { title: "Excel camera schedule", body: "The same schedule the CCTV design uses, so camera counts and power figures match across both designs." },
          { title: "3D model file", body: "The building model shared with the CCTV study, for coordination with the rest of the design team." },
        ],
      },
      {
        type: "text",
        id: "storage",
        heading: "Check a storage figure yourself",
        paragraphs: [
          "Recording storage depends on camera count, resolution, frame rate, compression and how many days you keep. Our calculator works through the same inputs the design uses.",
        ],
        links: [{ href: "/resources/storage-bandwidth", text: "CCTV storage and bandwidth calculator" }],
        tint: true,
      },
      ANALYTICS,
    ],
    faqs: [
      {
        q: "Is the network designed for cameras only?",
        a: "No. The concept covers the cameras, Wi-Fi access points and the other devices the building's systems need on the network.",
      },
      {
        q: "How do you work out CCTV storage?",
        a: "From the camera count, resolution, frame rate, compression and the number of days of recording you need to keep. The figures are set out in the design.",
      },
      {
        q: "Can the design guarantee Wi-Fi coverage?",
        a: "No design can guarantee Wi-Fi without measuring the finished building. Access points are planned on the model by room use and wall layout, and a survey after fit-out confirms the coverage.",
      },
      {
        q: "Can you review the cabling contractor's drawings?",
        a: "Yes. Shop-drawing review covers cable routes, rack layouts and outlet positions against the design.",
      },
      {
        q: "Do you work remotely?",
        a: "Yes, from your drawings. Site visits can be arranged on request and are quoted separately.",
      },
    ],
    related: [
      { href: ELV_HUB, text: "ELV design consulting: all systems" },
      { href: ELV_CCTV, text: "CCTV design and blind-spot study" },
    ],
  },
};

export function getElvPage(path: string): ElvPageData {
  const p = ELV_PAGES[path];
  if (!p) throw new Error(`No ELV page for ${path}`);
  return p;
}

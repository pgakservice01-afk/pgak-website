/**
 * Ai Alerto glossary (Dec 2026).
 *
 * Why it exists: in the Semrush keyword gap of 20 Dec 2026 (Google India),
 * viact.ai earned most of its organic traffic from a safety glossary, and the
 * largest terms competitors rank for that pgak.co.in does not were glossary
 * terms (LOTO, LTI, near miss, HAZOP, ePTW, MEWP, line of fire, vision AI).
 * The words here are our own; only the page type is borrowed.
 *
 * Batch 2 (24 Dec 2026) comes from a second Semrush pull, Google India first:
 * HIRA, PPE, EHS/HSE, JSA/JHA, confined space, hierarchy of controls, unsafe
 * act, work at height, helmet colour code, BBS, MHE, CCTV, PTZ, footfall,
 * pilferage, OTIF and AQL. Volumes are in the owner's report
 * (enterprise model/competitors/semrush-traffic-content-2026-12-24.md).
 *
 * Batch 3 (25 Dec 2026) comes from the Semrush US keyword gap against
 * protex.ai, voxelai.com and intenseye.com: muster point, hi-vis, intelligent
 * video analytics, and TRIR and DART rate, which link to the new incident-rate
 * calculator (enterprise model/competitors/semrush-us-gap-2026-12-25.md).
 *
 * Two kinds of entry:
 *  - `page`: the term has its own page at /glossary/<slug>.
 *  - `href`: the site already explains the term elsewhere, so the glossary
 *    links there instead of publishing a second page that would compete
 *    with it in search.
 *
 * Rules every entry follows (checked by lib/glossary.test.ts): no prices, no
 * accuracy or detection rates, no savings or customer results, no partner
 * money terms. Claims about Ai Alerto stay inside what the solution pages
 * already say: alerts are for a supervisor to act on and are tested on the
 * customer's own cameras in a pilot.
 */

export type GlossaryCategory = "Workplace safety" | "Video analytics and security" | "Operations and quality";

export type GlossarySection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  /** Render the list as numbered steps. */
  ordered?: boolean;
  /** A closing line shown after the list. */
  note?: string;
};

export type GlossaryLink = { href: string; text: string };

export type GlossaryPage = {
  metaTitle: string;
  metaDescription: string;
  /** Searches this page is written for (Semrush, Google India). */
  keywords: string[];
  sections: GlossarySection[];
  /** Where cameras and Ai Alerto fit, stated within what is offered today. */
  fit: { heading: string; paragraphs: string[]; link: GlossaryLink };
  faqs: { q: string; a: string }[];
  /** Other glossary slugs. */
  related: string[];
};

export type GlossaryTerm = {
  slug: string;
  term: string;
  /** "LOTO stands for lockout/tagout." Shown under the H1 when present. */
  fullForm?: string;
  category: GlossaryCategory;
  /** One plain answer, written to stand alone as a search snippet. */
  definition: string;
  page?: GlossaryPage;
  href?: string;
};

export const GLOSSARY_PATH = "/glossary";

const SAFETY: GlossaryLink = {
  href: "/ai-video-analytics/safety",
  text: "AI Safety: forklift, PPE and machine-zone alerts",
};

export const GLOSSARY: GlossaryTerm[] = [
  // ---------------------------------------------------------------- safety
  {
    slug: "near-miss",
    term: "Near miss",
    category: "Workplace safety",
    definition:
      "A near miss is an unplanned event at work that could have caused injury, ill health or damage, but did not. A pallet that drops where someone stood a moment earlier, or a forklift that stops just short of a worker, is a near miss.",
    page: {
      metaTitle: "What Is a Near Miss? Meaning, Examples, Reporting | Ai Alerto",
      metaDescription:
        "A near miss is an unplanned event that could have hurt someone but did not. Meaning, examples, what a good report holds, and where CCTV analytics fits.",
      keywords: ["near miss", "near miss meaning", "near miss in safety", "near miss example", "near miss reporting"],
      sections: [
        {
          heading: "Near miss, unsafe act, unsafe condition and incident",
          list: [
            "Unsafe condition: a hazard that exists before anything happens, such as oil on an aisle or a missing machine guard.",
            "Unsafe act: something a person does that raises the risk, such as walking under a suspended load.",
            "Near miss: an event took place, but nobody was hurt and nothing was damaged.",
            "Incident or accident: the event caused injury, ill health or damage.",
          ],
        },
        {
          heading: "Why near misses are worth recording",
          paragraphs: [
            "A near miss and an injury usually share a cause. What separates them is chance: where someone happened to be standing, or how fast a vehicle was going. Recording near misses lets a site remove that cause before it hurts someone.",
            "Most near misses are never reported. People are busy, the event feels minor, or they fear blame. Reporting that takes a minute, can be anonymous, and leads to visible action brings in more reports.",
          ],
        },
        {
          heading: "What a useful near-miss report contains",
          list: [
            "Date, time and exact location",
            "What happened, in plain words",
            "People, vehicles and equipment involved",
            "The immediate cause and the conditions that contributed",
            "The action agreed, an owner and a due date",
            "Photos or footage, where your policy allows",
          ],
        },
      ],
      fit: {
        heading: "Where cameras and video analytics fit",
        paragraphs: [
          "Many near misses happen in front of a CCTV camera nobody is watching. Video analytics can flag some of them as they happen, such as a person inside an agreed distance of a moving forklift or someone entering a marked machine zone, and send the clip to a supervisor.",
          "It does not replace people reporting what they see. It adds the events nobody reported, with a clip of what happened. Which events are flagged is agreed and tested on your own cameras in a pilot.",
        ],
        link: SAFETY,
      },
      faqs: [
        {
          q: "What is an example of a near miss?",
          a: "A forklift reversing out of a rack aisle stops just short of a worker walking behind it. Nobody is hurt and nothing is damaged, but a second later it would have been an injury.",
        },
        {
          q: "Is a near miss the same as an unsafe condition?",
          a: "No. An unsafe condition is a hazard that exists before anything happens, such as a blocked fire exit. A near miss is an event that took place and could have caused harm.",
        },
        {
          q: "Who should report a near miss?",
          a: "Anyone who sees one. Sites get more reports when reporting is quick, can be anonymous where needed, and is followed by visible action.",
        },
      ],
      related: ["lost-time-injury-lti", "line-of-fire", "safety-management-system", "forklift-proximity-alert"],
    },
  },
  {
    slug: "lost-time-injury-lti",
    term: "Lost time injury (LTI)",
    fullForm: "LTI stands for lost time injury.",
    category: "Workplace safety",
    definition:
      "A lost time injury (LTI) is a work-related injury that keeps the injured person off work after the day or shift on which it happened. Companies count LTIs and use them to work out a lost time injury frequency rate (LTIFR).",
    page: {
      metaTitle: "LTI Full Form: Lost Time Injury Meaning and LTIFR | Ai Alerto",
      metaDescription:
        "LTI stands for lost time injury: a work injury that keeps someone off work after the day it happened. Meaning, the LTIFR formula and what LTI misses.",
      keywords: ["lti full form", "lti meaning", "lost time injury", "ltifr", "lti in safety"],
      sections: [
        {
          heading: "LTI full form and meaning",
          paragraphs: [
            "LTI stands for lost time injury. What counts as lost time varies between companies. A common rule is any work injury that stops the person working their next full scheduled shift.",
            "Legal reporting thresholds are set separately, by the law and rules that apply to your site. Check those with your safety adviser rather than assuming your internal LTI definition matches them.",
          ],
        },
        {
          heading: "How LTIFR is calculated",
          paragraphs: ["The lost time injury frequency rate compares the number of LTIs with the hours worked in the same period."],
          list: [
            "LTIFR = number of LTIs × 1,000,000 ÷ total hours worked",
            "Some companies use 200,000 hours as the base instead of 1,000,000. State the base whenever you compare figures between sites or companies.",
            "If you count contractors' injuries, count contractors' hours too.",
          ],
        },
        {
          heading: "What LTI numbers miss",
          paragraphs: [
            "LTI is a lagging indicator: it counts harm after it has happened. Serious events are rare, so a few lucky months can look like good performance while the risk stays the same.",
            "A focus on the LTI count can also push injuries out of sight, for example by moving injured people to light duties so the day is not lost. Pair LTI with leading indicators such as near misses reported, inspections completed and corrective actions closed.",
          ],
        },
      ],
      fit: {
        heading: "Where cameras and video analytics fit",
        paragraphs: [
          "Cameras do not change how LTIs are counted. They help on the leading side. Video analytics can flag unsafe events, such as people close to moving forklifts or missing PPE in a marked zone, so a supervisor can act before the event becomes an injury.",
        ],
        link: SAFETY,
      },
      faqs: [
        {
          q: "What is the full form of LTI in safety?",
          a: "Lost time injury: a work injury that keeps the person off work after the day or shift in which it happened.",
        },
        {
          q: "What is the difference between LTI and LTIFR?",
          a: "An LTI is a single injury. LTIFR is a rate: the number of LTIs per million hours worked, or per 200,000 hours if that is the base a company uses.",
        },
        {
          q: "Is a first-aid case an LTI?",
          a: "Usually not. A first-aid case where the person goes back to normal work is normally recorded separately. Check the definitions in your own reporting procedure.",
        },
      ],
      related: ["near-miss", "safety-management-system", "line-of-fire"],
    },
  },
  {
    slug: "lockout-tagout-loto",
    term: "Lockout/tagout (LOTO)",
    fullForm: "LOTO stands for lockout/tagout.",
    category: "Workplace safety",
    definition:
      "Lockout/tagout (LOTO) is a procedure that cuts a machine off from its energy sources and locks and tags each isolation point, so the machine cannot start or release stored energy while someone services, cleans or repairs it.",
    page: {
      metaTitle: "LOTO Full Form: Lockout Tagout Meaning and Steps | Ai Alerto",
      metaDescription:
        "LOTO stands for lockout/tagout: isolating, locking and tagging a machine's energy sources before maintenance. Meaning, steps and where it fails.",
      keywords: ["loto full form", "loto", "lockout tagout", "loto meaning", "loto procedure"],
      sections: [
        {
          heading: "LOTO full form",
          paragraphs: [
            "LOTO stands for lockout/tagout. The lock physically stops an isolation point, such as a switch, valve or breaker, from being operated. The tag says who applied it and why.",
            "A tag on its own only warns. It does not stop anyone switching the machine back on, so a lock is used wherever the isolation point can take one.",
          ],
        },
        {
          heading: "Energy sources LOTO covers",
          list: [
            "Electrical",
            "Mechanical: moving parts, flywheels and springs",
            "Hydraulic and pneumatic pressure",
            "Thermal: hot or very cold surfaces and fluids",
            "Chemical",
            "Gravity: raised loads, platforms or rams that can fall",
          ],
        },
        {
          heading: "Typical LOTO steps",
          ordered: true,
          list: [
            "Prepare: identify every energy source for the machine from its written procedure.",
            "Tell everyone affected that the machine is being shut down.",
            "Shut the machine down with its normal controls.",
            "Isolate each energy source at its isolation point.",
            "Fit a personal lock and tag to every isolation point.",
            "Release or restrain stored energy: bleed pressure, block raised parts, discharge capacitors.",
            "Verify: try to start the machine and test for zero energy before work begins.",
            "Do the work.",
            "Remove tools, refit guards, warn people, remove locks and tags, then restore energy.",
          ],
        },
        {
          heading: "Where LOTO commonly fails",
          list: [
            "One energy source is missed, often stored pressure or gravity",
            "Locks or keys are shared, so one person's removal exposes another",
            "The try-out step is skipped after isolation",
            "Contractors work under the site's locks instead of their own",
            "A shift changes with work in progress and no formal handover",
          ],
        },
      ],
      fit: {
        heading: "Where cameras and video analytics fit",
        paragraphs: [
          "A camera cannot confirm that a machine is at zero energy, so video analytics is not a LOTO control. It can watch the area around the machine instead: flagging a person entering a marked machine zone, for example, so a supervisor can check the right isolation is in place.",
          "Any zone alert of this kind is scoped and tested on your own cameras in a pilot.",
        ],
        link: SAFETY,
      },
      faqs: [
        {
          q: "What is the difference between lockout and tagout?",
          a: "Lockout uses a physical lock to hold an isolation point in the safe position. Tagout attaches a warning tag. Only the lock prevents re-energising, which is why lockout is preferred wherever the device can take a lock.",
        },
        {
          q: "Who removes a LOTO lock?",
          a: "As a rule, the person who applied it. Sites need a written, controlled procedure for the rare case when that person is not available.",
        },
        {
          q: "Does LOTO apply to cleaning and clearing jams?",
          a: "Yes, whenever cleaning, clearing a jam or making an adjustment exposes someone to moving parts or stored energy.",
        },
      ],
      related: ["permit-to-work", "line-of-fire", "hazop"],
    },
  },
  {
    slug: "hazop",
    term: "HAZOP (hazard and operability study)",
    fullForm: "HAZOP stands for hazard and operability study.",
    category: "Workplace safety",
    definition:
      "A HAZOP, or hazard and operability study, is a structured team review of a process design. Section by section, the team uses guide words such as 'no', 'more' and 'less' to find ways the process could depart from its intent, and what each departure would cause.",
    page: {
      metaTitle: "HAZOP Full Form: Hazard and Operability Study | Ai Alerto",
      metaDescription:
        "HAZOP stands for hazard and operability study: a structured team review of a process design using guide words. How it works, who takes part, and its output.",
      keywords: ["hazop full form", "hazop", "hazop study", "hazop meaning", "hazop guide words"],
      sections: [
        {
          heading: "HAZOP full form",
          paragraphs: [
            "HAZOP stands for hazard and operability study. It is used most in chemical, pharmaceutical, oil and gas and other process plants: once the detailed design exists, and again before major changes. The international standard for the method is IEC 61882.",
          ],
        },
        {
          heading: "How a HAZOP works",
          ordered: true,
          list: [
            "The design, usually the piping and instrumentation diagrams, is split into sections called nodes.",
            "For each node, the team states the design intent: what should flow where, at what pressure and temperature.",
            "Guide words are combined with process parameters to suggest deviations, such as no flow, more pressure, less temperature or reverse flow.",
            "For each credible deviation, the team records its causes, its consequences and the safeguards already in place.",
            "Where the safeguards are not enough, the team records an action and an owner.",
          ],
        },
        {
          heading: "Who takes part",
          paragraphs: [
            "A facilitator who knows the method, a scribe, and people who know the process: process and design engineers, operations, instrumentation, maintenance and safety. A HAZOP is only as good as the people in the room.",
          ],
        },
        {
          heading: "HAZOP compared with other studies",
          list: [
            "HAZID: a broader, earlier hazard identification, often before the detailed design exists",
            "What-if analysis: a less structured review built around 'what if' questions",
            "FMEA: works through how each component can fail and the effect of each failure",
          ],
        },
      ],
      fit: {
        heading: "Where cameras and video analytics fit",
        paragraphs: [
          "A HAZOP is done on paper, during design. Cameras play no part in it. Its actions sometimes call for watching a specific area or activity, such as entry into a hazardous zone. Video analytics on existing CCTV can support some of those actions, scoped and tested in a pilot.",
        ],
        link: SAFETY,
      },
      faqs: [
        { q: "What is the full form of HAZOP?", a: "Hazard and operability study." },
        {
          q: "When should a HAZOP be done?",
          a: "When the detailed process design is available, and again before significant changes to the process, equipment or operating conditions.",
        },
        {
          q: "What are HAZOP guide words?",
          a: "Short prompts for deviations, such as no, more, less, as well as, part of, reverse and other than. They are combined with parameters like flow, pressure, temperature and level.",
        },
      ],
      related: ["safety-management-system", "permit-to-work", "lockout-tagout-loto"],
    },
  },
  {
    slug: "permit-to-work",
    term: "Permit to work (PTW and ePTW)",
    fullForm: "PTW stands for permit to work; ePTW is an electronic permit to work.",
    category: "Workplace safety",
    definition:
      "A permit to work (PTW) is a formal written system that controls high-risk, non-routine jobs such as hot work, confined-space entry, work at height and electrical isolation. It records the job, its hazards and precautions, and who authorised it, and it is closed only when the area is handed back safe.",
    page: {
      metaTitle: "Permit to Work (PTW) and ePTW: Meaning and Types | Ai Alerto",
      metaDescription:
        "A permit to work controls high-risk jobs such as hot work, confined spaces and work at height. Meaning, common permit types, what a permit records, and ePTW.",
      keywords: ["permit to work", "eptw", "ptw full form", "permit to work system", "hot work permit"],
      sections: [
        {
          heading: "Common permit types",
          list: [
            "Hot work: welding, cutting, grinding or anything else that can ignite material",
            "Confined space entry: tanks, vessels, pits and ducts",
            "Work at height",
            "Electrical isolation and live work",
            "Excavation",
            "General maintenance in hazardous areas",
          ],
        },
        {
          heading: "What a permit records",
          list: [
            "The exact job, location and equipment",
            "The hazards and the precautions required",
            "Isolations in place, linked to the lockout/tagout record",
            "Gas tests and other checks, with results and times",
            "Who issued, who accepted and who authorised the permit",
            "How long it is valid, and the shift handover",
            "Closure: the area inspected and handed back",
          ],
        },
        {
          heading: "PTW and ePTW",
          paragraphs: [
            "An ePTW (electronic permit to work) runs the same process in software. It can block conflicting permits on the same equipment, keep a searchable record and show which permits are open at a glance.",
            "It does not change what a good permit needs: a competent issuer, a visit to the job and a real handover.",
          ],
        },
      ],
      fit: {
        heading: "Where cameras and video analytics fit",
        paragraphs: [
          "A permit sets out the precautions that should be in place. Cameras can help check some of them on the ground: AI Safety can flag missing PPE or entry into a marked zone on existing CCTV, for a supervisor to act on.",
          "Hot-work monitoring has been demonstrated only in a limited pilot, under the conditions listed on the capabilities page. None of this replaces the issuer's visit to the job.",
        ],
        link: SAFETY,
      },
      faqs: [
        { q: "What is the full form of PTW?", a: "Permit to work." },
        {
          q: "What does ePTW mean?",
          a: "Electronic permit to work: the permit-to-work process run in software instead of on paper.",
        },
        {
          q: "Is a permit needed for routine work?",
          a: "Usually not. Permits are for high-risk or non-routine work. Routine tasks are normally controlled by standard operating procedures and training.",
        },
      ],
      related: ["lockout-tagout-loto", "hazop", "safety-management-system", "ppe-detection"],
    },
  },
  {
    slug: "line-of-fire",
    term: "Line of fire",
    category: "Workplace safety",
    definition:
      "In workplace safety, the line of fire is any path where a moving object, released energy or a vehicle could strike, crush or catch a person. Standing behind a reversing forklift, under a suspended load or in front of a pressurised hose puts someone in the line of fire.",
    page: {
      metaTitle: "Line of Fire in Safety: Meaning and Examples | Ai Alerto",
      metaDescription:
        "Line of fire means standing in the path of a moving object, vehicle or released energy. Meaning, examples at plants and warehouses, and how sites control it.",
      keywords: ["line of fire", "line of fire safety", "line of fire meaning", "line of fire hazards"],
      sections: [
        {
          heading: "Common line-of-fire hazards",
          list: [
            "Moving vehicles: forklifts, reach trucks and trucks at docks",
            "Suspended loads from cranes, hoists and slings",
            "Pinch points between moving and fixed parts, or between a vehicle and a wall",
            "Pressurised lines and hoses that can whip or spray",
            "Tensioned cables, straps and springs",
            "Objects falling from racking or from work overhead",
            "Rotating equipment such as shafts, rollers and conveyors",
          ],
        },
        {
          heading: "How sites reduce line-of-fire risk",
          list: [
            "Separate people from vehicles with marked walkways, barriers and crossing points",
            "Exclusion zones under lifts and around reversing areas",
            "Guards on pinch points and rotating parts",
            "Isolate and release stored energy before work (see lockout/tagout)",
            "Positioning rules: never behind, under or between",
            "A line-of-fire check in the briefing for every non-routine job",
          ],
        },
      ],
      fit: {
        heading: "Where cameras and video analytics fit",
        paragraphs: [
          "Many line-of-fire events involve vehicles in shared aisles and docks, which cameras already cover. AI Safety can flag a person inside an agreed distance of a moving forklift, or someone entering a marked zone, so a supervisor sees the pattern and fixes the layout or the rule.",
          "Alerts are tuned and tested on your own cameras in a pilot.",
        ],
        link: SAFETY,
      },
      faqs: [
        {
          q: "What does line of fire mean in safety?",
          a: "Being in the path of something that can move or release energy and hit, crush or catch you, such as a vehicle, a load or a pressurised line.",
        },
        {
          q: "Is line of fire only about vehicles?",
          a: "No. It also covers suspended loads, pinch points, stored energy and falling objects.",
        },
        {
          q: "How do you spot line-of-fire risk on a job?",
          a: "For each step, ask what could move or be released, which way it would go, and whether anyone is standing there.",
        },
      ],
      related: ["near-miss", "lockout-tagout-loto", "mewp", "forklift-proximity-alert"],
    },
  },
  {
    slug: "mewp",
    term: "MEWP (mobile elevating work platform)",
    fullForm: "MEWP stands for mobile elevating work platform.",
    category: "Workplace safety",
    definition:
      "A MEWP, or mobile elevating work platform, is a machine that lifts people on a platform to work at height, such as a scissor lift, a boom lift or a vehicle-mounted platform. It combines work at height with a moving machine, so it needs trained operators and a planned rescue.",
    page: {
      metaTitle: "MEWP Full Form: Mobile Elevating Work Platform | Ai Alerto",
      metaDescription:
        "MEWP stands for mobile elevating work platform: scissor lifts, boom lifts and similar machines. Meaning, groups and types, main hazards and basic controls.",
      keywords: ["mewp full form", "mewp", "mobile elevating work platform", "mewp meaning", "mewp safety"],
      sections: [
        {
          heading: "MEWP groups and types",
          paragraphs: ["ISO 16368 classifies MEWPs by group and by type."],
          list: [
            "Group A: the platform stays within the machine's tipping lines, as on most scissor lifts",
            "Group B: the platform can reach beyond the tipping lines, as on boom lifts",
            "Type 1: can travel only when stowed",
            "Type 2: travel while raised is controlled from the chassis",
            "Type 3: travel while raised is controlled from the platform",
          ],
        },
        {
          heading: "Main MEWP hazards",
          list: [
            "Tip-over on soft ground, slopes, kerbs or holes",
            "Falls from the platform",
            "Operators trapped or crushed against overhead structures",
            "Contact with overhead power lines",
            "Collision with vehicles or people at ground level",
            "Overloading the platform",
          ],
        },
        {
          heading: "Basic controls",
          list: [
            "Trained, authorised operators and a pre-use check every shift",
            "A ground and overhead survey before set-up",
            "Harness and lanyard where the machine type requires one",
            "An exclusion zone at ground level",
            "A rescue plan, with someone at ground level who can use the ground controls",
          ],
        },
      ],
      fit: {
        heading: "Where cameras and video analytics fit",
        paragraphs: [
          "A MEWP working in a busy aisle shares the space with forklifts and people on foot. AI Safety can flag people walking into a marked exclusion zone or too close to moving forklifts, for a supervisor to act on. It does not replace the operator's checks.",
        ],
        link: SAFETY,
      },
      faqs: [
        { q: "What is the full form of MEWP?", a: "Mobile elevating work platform." },
        {
          q: "What is the difference between a scissor lift and a boom lift?",
          a: "A scissor lift raises its platform straight up and stays over its base. A boom lift reaches up and out on an arm, so the platform can go beyond the base.",
        },
        {
          q: "Who can operate a MEWP?",
          a: "A person trained and authorised for that category of machine, who has done the pre-use check for the shift.",
        },
      ],
      related: ["line-of-fire", "permit-to-work", "near-miss"],
    },
  },
  {
    slug: "safety-management-system",
    term: "Safety management system (SMS)",
    category: "Workplace safety",
    definition:
      "A safety management system (SMS) is the organised way a company manages health and safety risk: its policy, how hazards are found and controlled, who is responsible, how incidents are reported and learned from, and how the system is checked and improved. ISO 45001 is the international standard for one.",
    page: {
      metaTitle: "Safety Management System (SMS): Meaning, Elements | Ai Alerto",
      metaDescription:
        "A safety management system is how a company organises health and safety: policy, risk control, roles, reporting and review. Its elements, and ISO 45001.",
      keywords: ["safety management system", "sms in safety", "safety management system elements", "iso 45001"],
      sections: [
        {
          heading: "Core elements",
          list: [
            "Policy and leadership commitment",
            "Hazard identification and risk assessment",
            "Controls: engineering, procedures, permits and PPE",
            "Roles, responsibilities and competence",
            "Incident and near-miss reporting and investigation",
            "Contractor management",
            "Emergency preparedness",
            "Inspections, audits and management review",
          ],
        },
        {
          heading: "Leading and lagging indicators",
          paragraphs: [
            "Lagging indicators count harm that has already happened: injuries, lost time injuries, damage. Leading indicators measure the work that prevents it: near misses reported, inspections done, corrective actions closed on time, training completed. A system that watches only lagging indicators learns too late.",
          ],
        },
        {
          heading: "SMS and ISO 45001",
          paragraphs: [
            "ISO 45001 sets out requirements for an occupational health and safety management system, built on a plan-do-check-act cycle. Certification is optional. Many companies use the standard as a framework without certifying.",
          ],
        },
      ],
      fit: {
        heading: "Where cameras and video analytics fit",
        paragraphs: [
          "A safety management system depends on knowing what actually happens on the floor. Video analytics on existing CCTV can add a steady record of leading indicators, such as forklift-proximity events, missing PPE in marked zones and entry into machine zones, each with a clip, so EHS reviews work from records rather than recollection.",
          "What gets flagged is agreed and tested in a pilot.",
        ],
        link: SAFETY,
      },
      faqs: [
        {
          q: "What is the difference between an SMS and ISO 45001?",
          a: "An SMS is the system a company runs. ISO 45001 is a standard that describes what such a system should contain, and a company can be certified against it.",
        },
        {
          q: "What are leading indicators in safety?",
          a: "Measures of preventive work, such as near misses reported, inspections completed and corrective actions closed on time.",
        },
        {
          q: "Who owns the safety management system?",
          a: "Top management is accountable for it. The EHS team usually runs it day to day, but line managers own the risks in their own areas.",
        },
      ],
      related: ["near-miss", "lost-time-injury-lti", "hazop"],
    },
  },
  // ------------------------------------------- batch 2 (Semrush India, 24 Dec 2026)
  {
    slug: "hira",
    term: "HIRA (hazard identification and risk assessment)",
    fullForm: "HIRA stands for hazard identification and risk assessment.",
    category: "Workplace safety",
    definition:
      "HIRA, short for hazard identification and risk assessment, is the process of listing the hazards in each job or area, judging how likely and how severe the harm from each could be, and deciding the controls that bring the risk down to an acceptable level.",
    page: {
      metaTitle: "HIRA Full Form: Hazard Identification and Risk Assessment | Ai Alerto",
      metaDescription:
        "HIRA stands for hazard identification and risk assessment. What HIRA means in safety, the steps, a simple risk matrix, and how it differs from a JSA.",
      keywords: ["hira", "hira full form", "what is hira in safety", "hira meaning", "hazard identification and risk assessment"],
      sections: [
        {
          heading: "HIRA full form and meaning",
          paragraphs: [
            "HIRA stands for hazard identification and risk assessment. Indian plants, construction sites and EHS teams use the term for the register that lists every significant hazard in an activity or area, rates its risk and records the controls.",
            "A hazard is anything that can cause harm, such as a moving forklift, a hot surface or a fragile roof. Risk combines how likely the harm is with how bad it would be. A HIRA deals with both.",
          ],
        },
        {
          heading: "HIRA steps",
          ordered: true,
          list: [
            "Divide the site into activities or areas, including routine, non-routine and emergency work.",
            "List the hazards in each: machinery, vehicles, electricity, chemicals, fire, heat, noise, manual handling and work at height.",
            "Note who could be harmed: employees, contractors, drivers and visitors.",
            "Rate the risk before controls, usually as likelihood multiplied by severity on a simple scale.",
            "Choose controls in the order of the hierarchy of controls, from elimination down to PPE.",
            "Rate the risk that remains with those controls in place.",
            "Give each new control an owner and a due date.",
            "Review the HIRA after an incident or near miss, and whenever a process, machine or layout changes.",
          ],
        },
        {
          heading: "A simple risk matrix",
          paragraphs: [
            "Many sites score likelihood and severity from 1 to 5 each and multiply them, so every hazard gets a score between 1 and 25. The scores fall into bands such as low, medium and high, and each band has a rule: a high score might need a permit, a supervisor present, or the work stopped until a control is in place.",
            "Your site chooses the bands and the actions. Everyone who fills in the HIRA should use the same scale, or scores from different areas cannot be compared.",
          ],
        },
        {
          heading: "HIRA, JSA and HAZOP",
          list: [
            "HIRA covers an area or activity and is kept as a register for the whole site.",
            "A job safety analysis (JSA) splits one task into steps and lists the hazards and controls for each step.",
            "HAZOP is a structured team study of a process design, used mainly in chemical and process plants.",
          ],
        },
      ],
      fit: {
        heading: "Where cameras and video analytics fit",
        paragraphs: [
          "A HIRA lists controls that people are meant to follow on the floor: keep out of the forklift lane, wear a helmet in the yard, stay out of the machine zone while it runs. Video analytics can watch some of those controls on the CCTV you already have and flag breaches for a supervisor to review. The flagged events also give the next HIRA review real cases to look at.",
          "Which controls a camera can check depends on the view, so it is tested on your own footage in a pilot.",
        ],
        link: SAFETY,
      },
      faqs: [
        {
          q: "What is the full form of HIRA in safety?",
          a: "Hazard identification and risk assessment. It is the process, and the register, a site uses to list its hazards, rate their risk and record the controls for each.",
        },
        {
          q: "What is the difference between HIRA and JSA?",
          a: "A HIRA looks at a whole area or activity and is kept as a site register. A JSA takes one task, splits it into steps and lists the hazards and controls for each step. Many sites use both.",
        },
        {
          q: "How often should a HIRA be reviewed?",
          a: "On the cycle your safety management system sets, and also after any incident or near miss and whenever a process, machine, material or layout changes.",
        },
      ],
      related: ["job-safety-analysis-jsa", "hierarchy-of-controls", "hazop", "safety-management-system"],
    },
  },
  {
    slug: "personal-protective-equipment-ppe",
    term: "PPE (personal protective equipment)",
    fullForm: "PPE stands for personal protective equipment.",
    category: "Workplace safety",
    definition:
      "PPE, or personal protective equipment, is the gear a worker wears to reduce exposure to a hazard that other controls have not removed: helmets, safety shoes, gloves, eye and ear protection, high-visibility vests, respirators and fall-arrest harnesses.",
    page: {
      metaTitle: "PPE Full Form: Personal Protective Equipment and Types | Ai Alerto",
      metaDescription:
        "PPE stands for personal protective equipment. The main types of PPE by body part, why PPE is the last line of defence, and why PPE rules fail on the floor.",
      keywords: ["ppe full form", "what is ppe", "types of ppe", "ppe list", "personal protective equipment"],
      sections: [
        {
          heading: "PPE full form and meaning",
          paragraphs: [
            "PPE stands for personal protective equipment. In a factory or warehouse it means safety gear worn on the body. In hospitals it more often means gowns, masks and face shields, and a \"PPE kit\" usually refers to that medical set.",
            "PPE protects only the person wearing it, and only while it is worn and fits. Safety practice therefore treats it as the last line of defence, used after the hazard has been removed or controlled at its source as far as possible.",
          ],
        },
        {
          heading: "Types of PPE",
          list: [
            "Head: safety helmets and bump caps",
            "Eyes and face: safety glasses, goggles and face shields",
            "Hearing: earplugs and earmuffs",
            "Breathing: dust masks and respirators",
            "Hands: gloves chosen for cuts, heat, chemicals or electrical work",
            "Feet: safety shoes and boots with toe protection",
            "Body: high-visibility vests, coveralls, aprons and flame-resistant clothing",
            "Falls: full-body harnesses and lanyards for work at height",
          ],
        },
        {
          heading: "Why PPE rules fail on the floor",
          list: [
            "It is hot and uncomfortable, so people take it off",
            "The right size or type is not in stock",
            "Rules change by zone and nobody marks where a zone starts",
            "Visitors and contractors are not issued it at the gate",
            "Checks happen only when a supervisor walks past",
          ],
        },
      ],
      fit: {
        heading: "Where cameras and video analytics fit",
        paragraphs: [
          "PPE detection uses video analytics to flag a person without a required helmet or vest inside a zone where it is mandatory, and sends the clip to a supervisor. It works on items a camera can see clearly from where it is mounted. Small items such as earplugs, or safety glasses at a distance, are usually out of reach.",
          "Which items can be checked on each camera is tested on your own footage in a pilot.",
        ],
        link: SAFETY,
      },
      faqs: [
        {
          q: "What is the full form of PPE?",
          a: "Personal protective equipment: the helmets, gloves, safety shoes, eye and ear protection, vests, respirators and harnesses that workers wear to reduce exposure to a hazard.",
        },
        {
          q: "How many types of PPE are there?",
          a: "There is no fixed number. PPE is usually grouped by the part of the body it protects: head, eyes and face, hearing, breathing, hands, feet and body, plus fall protection for work at height.",
        },
        {
          q: "Why is PPE called the last line of defence?",
          a: "It leaves the hazard in place and protects only the wearer, and only when it is worn correctly. Sites first try to remove the hazard or control it at the source.",
        },
      ],
      related: ["ppe-detection", "safety-helmet-colour-code", "hierarchy-of-controls", "work-at-height"],
    },
  },
  {
    slug: "ehs-hse",
    term: "EHS and HSE",
    fullForm: "EHS stands for environment, health and safety. HSE stands for health, safety and environment.",
    category: "Workplace safety",
    definition:
      "EHS (environment, health and safety) and HSE (health, safety and environment) are two names for the same function: the team, rules and systems that protect people at work and limit a company's harm to the environment. Companies and industries simply prefer one order of the letters.",
    page: {
      metaTitle: "EHS Full Form and HSE Full Form: Meaning in Safety | Ai Alerto",
      metaDescription:
        "EHS stands for environment, health and safety; HSE for health, safety and environment. What the terms mean, what an EHS team does and how it is measured.",
      keywords: ["ehs full form", "hse full form", "ehs meaning", "hse meaning", "ehs in safety"],
      sections: [
        {
          heading: "EHS and HSE full forms",
          paragraphs: [
            "EHS stands for environment, health and safety. HSE stands for health, safety and environment. Some companies write SHE, or HSSE when security is part of the same team.",
            "Oil, gas and construction companies tend to say HSE, and many manufacturers and multinationals say EHS. A job advert for an EHS manager and one for an HSE manager usually describe the same role.",
          ],
        },
        {
          heading: "What an EHS team does",
          list: [
            "Keeps the hazard register (HIRA) and job safety analyses up to date",
            "Runs permits for high-risk work such as hot work, confined space entry and work at height",
            "Trains workers, contractors and supervisors",
            "Investigates incidents and near misses and follows up the actions",
            "Tracks compliance with the factory, environmental and fire rules that apply to the site",
            "Reports safety and environmental performance to management",
          ],
        },
        {
          heading: "How EHS performance is measured",
          paragraphs: [
            "Lagging indicators count harm after it has happened, such as lost time injuries. Leading indicators count the preventive work, such as near misses reported, inspections done and actions closed on time. A team that tracks only lagging numbers finds out about problems late.",
          ],
        },
      ],
      fit: {
        heading: "Where cameras and video analytics fit",
        paragraphs: [
          "An EHS team cannot be on every floor at once. Video analytics on existing CCTV can flag some unsafe events, such as people close to moving forklifts or missing PPE in a marked zone, and send them to a supervisor for review. Over a few weeks those events become leading-indicator data the team did not have before.",
          "What can be flagged on each camera is agreed and tested in a pilot.",
        ],
        link: SAFETY,
      },
      faqs: [
        {
          q: "What is the full form of EHS?",
          a: "Environment, health and safety. It is the function that protects people at work and limits the company's harm to the environment.",
        },
        {
          q: "Is HSE the same as EHS?",
          a: "Yes, in practice. HSE (health, safety and environment) and EHS (environment, health and safety) use the same three words in a different order, and industries and companies prefer one or the other.",
        },
        {
          q: "What does an EHS manager do?",
          a: "Runs the site's safety and environmental system: hazard registers, permits, training, incident investigation, legal compliance and reporting to management.",
        },
      ],
      related: ["safety-management-system", "hira", "near-miss", "lost-time-injury-lti"],
    },
  },
  {
    slug: "job-safety-analysis-jsa",
    term: "Job safety analysis (JSA)",
    fullForm: "JSA stands for job safety analysis. It is also called a JHA, job hazard analysis.",
    category: "Workplace safety",
    definition:
      "A job safety analysis (JSA), also called a job hazard analysis (JHA), breaks one task into its steps, lists the hazards in each step and records how each hazard will be controlled, before the work starts.",
    page: {
      metaTitle: "JSA Full Form: Job Safety Analysis (JHA) Meaning, Steps | Ai Alerto",
      metaDescription:
        "JSA stands for job safety analysis, also called JHA. What a JSA is, how to prepare one, a worked example at a loading dock, and how it differs from a HIRA.",
      keywords: ["jsa full form", "jsa", "jha", "job safety analysis", "jsa meaning"],
      sections: [
        {
          heading: "JSA full form, and JSA vs JHA",
          paragraphs: [
            "JSA stands for job safety analysis and JHA for job hazard analysis. They are the same method under two names, and a company usually uses whichever name its safety system adopted first.",
            "A JSA is written for one task, such as changing a conveyor belt or unloading a truck. It is most useful for jobs that are new, done rarely, or have caused injuries or near misses before.",
          ],
        },
        {
          heading: "How to prepare a JSA",
          ordered: true,
          list: [
            "Choose the task, and involve the people who actually do it.",
            "Break the task into its main steps, in the order they happen. Keep each step short: what is done, not how.",
            "For each step, write down what could go wrong and who could be hurt.",
            "For each hazard, write the control: a guard, an isolation, a tool, a second person or PPE.",
            "Go through the JSA with the team before the job, and sign it off.",
            "Update it when the task, the equipment or the site changes, and after any incident.",
          ],
        },
        {
          heading: "A short example: unloading a truck at a dock",
          list: [
            "Truck reverses to the dock. Hazard: a person behind it. Control: a banksman and a clear zone marked on the floor.",
            "Dock leveller is lowered. Hazard: the truck pulls away early. Control: wheel chocks or a vehicle restraint first.",
            "Pallets are moved by forklift. Hazard: people in the forklift path. Control: a walkway kept apart from the forklift lane.",
            "Driver waits. Hazard: the driver walks into the loading area. Control: a marked waiting area for drivers.",
          ],
        },
      ],
      fit: {
        heading: "Where cameras and video analytics fit",
        paragraphs: [
          "A JSA states controls that should be visible on the floor, such as a clear zone behind a reversing truck or a separate walkway. Video analytics can watch some of these on the CCTV covering the dock and flag a breach for a supervisor to review.",
          "Which events can be flagged is tested on your own camera views in a pilot.",
        ],
        link: SAFETY,
      },
      faqs: [
        {
          q: "What is the full form of JSA?",
          a: "Job safety analysis: a method that splits one task into steps, lists the hazards in each step and records the control for each hazard before work begins.",
        },
        {
          q: "What is the difference between JSA and JHA?",
          a: "None in practice. Job hazard analysis (JHA) and job safety analysis (JSA) are two names for the same method, and companies use the one their safety system adopted.",
        },
        {
          q: "Who should prepare a JSA?",
          a: "The supervisor and the workers who do the task, with help from the safety team. The people who do the job know where it goes wrong, so they should help write it.",
        },
      ],
      related: ["hira", "permit-to-work", "line-of-fire", "hierarchy-of-controls"],
    },
  },
  {
    slug: "confined-space",
    term: "Confined space",
    category: "Workplace safety",
    definition:
      "A confined space is an enclosed or partly enclosed area that is not designed for people to work in, has limited ways in and out, and can hold dangers such as low oxygen, toxic gas, fire or engulfment. Tanks, silos, pits, sewers and ducts are common examples.",
    page: {
      metaTitle: "Confined Space Meaning, Examples and Entry Permit | Ai Alerto",
      metaDescription:
        "A confined space is an enclosed area with limited entry and exit where toxic gas or low oxygen can build up. Meaning, examples and entry permit steps.",
      keywords: ["confined space", "confined space meaning", "confined space entry", "confined space permit", "confined space examples"],
      sections: [
        {
          heading: "Examples of confined spaces",
          list: [
            "Storage tanks, vessels and silos",
            "Pits, sumps and manholes",
            "Sewers, drains and effluent tanks",
            "Ducts, flues and large pipes",
            "Boilers and furnaces opened for maintenance",
            "Some poorly ventilated basements and enclosed rooms",
          ],
        },
        {
          heading: "Why confined spaces are dangerous",
          paragraphs: [
            "The main dangers are too little oxygen, toxic gases such as hydrogen sulphide, flammable atmospheres, and engulfment by grain, sand or liquid. Many of these gases have no smell, and a space that was safe yesterday can be unsafe today.",
            "People who go in to help a collapsed colleague without breathing apparatus are often the next victims. The rescue plan is part of the entry plan and is written before anyone goes in.",
          ],
        },
        {
          heading: "Confined space entry permit: typical steps",
          ordered: true,
          list: [
            "Avoid entry if the work can be done from outside.",
            "Isolate the space from pipes, power and moving parts, using lockout/tagout.",
            "Ventilate it, then test the atmosphere for oxygen, flammable gas and toxic gas.",
            "Issue an entry permit naming the people, the tests done, the equipment and the time limit.",
            "Keep a trained attendant outside at all times, in contact with the people inside.",
            "Keep rescue equipment and the rescue plan ready at the entry point.",
            "Monitor the atmosphere during the work, and close the permit only when everyone is out.",
          ],
        },
      ],
      fit: {
        heading: "Where cameras and video analytics fit",
        paragraphs: [
          "A camera cannot measure gas, so it does nothing to replace atmosphere testing or the attendant. Where a confined space is entered regularly, such as a tank manhole or a pit, a fixed camera on the entry point shows who went in and when. Video analytics can flag a person entering the marked area around it outside agreed times, so a supervisor can check the permit.",
          "Whether a view supports this is tested on your own cameras in a pilot.",
        ],
        link: SAFETY,
      },
      faqs: [
        {
          q: "What is the meaning of confined space?",
          a: "An enclosed or partly enclosed space that is not designed for people to work in, has limited entry and exit, and can develop dangers such as low oxygen, toxic gas or engulfment.",
        },
        {
          q: "What are examples of a confined space?",
          a: "Tanks, silos, vessels, pits, sumps, manholes, sewers, ducts and opened boilers. Some poorly ventilated rooms and basements can also count.",
        },
        {
          q: "Who can enter a confined space?",
          a: "Only trained people named on a valid entry permit, after the space has been isolated and its atmosphere tested, with a trained attendant outside and a rescue plan ready.",
        },
      ],
      related: ["permit-to-work", "lockout-tagout-loto", "work-at-height", "hira"],
    },
  },
  {
    slug: "hierarchy-of-controls",
    term: "Hierarchy of controls",
    category: "Workplace safety",
    definition:
      "The hierarchy of controls ranks the ways of reducing a workplace hazard from most to least effective: elimination, substitution, engineering controls, administrative controls and personal protective equipment (PPE). Sites work down the list and use the lower levels where the higher ones are not practical.",
    page: {
      metaTitle: "Hierarchy of Controls: The 5 Levels With Examples | Ai Alerto",
      metaDescription:
        "The hierarchy of controls ranks hazard controls from elimination down to PPE. The five levels with factory and warehouse examples, and where monitoring fits.",
      keywords: ["hierarchy of controls", "hierarchy of hazard controls", "hierarchy of control in safety", "5 levels of hierarchy of controls"],
      sections: [
        {
          heading: "The five levels",
          ordered: true,
          list: [
            "Elimination: remove the hazard. Example: bring stock down to ground level so nobody has to work at height.",
            "Substitution: use something less dangerous. Example: a water-based cleaner in place of a solvent.",
            "Engineering controls: separate people from the hazard. Example: machine guards, barriers between forklift lanes and walkways, local exhaust ventilation.",
            "Administrative controls: change how people work. Example: permits, training, signs, speed limits, rotas and supervision.",
            "PPE: protect the individual. Example: helmets, gloves, safety shoes and harnesses.",
          ],
        },
        {
          heading: "Why the order matters",
          paragraphs: [
            "Controls near the top work without anyone having to remember them. Controls near the bottom depend on people following a rule every time, which is why they slip during a busy or short-staffed shift.",
            "Most sites use several levels at once. A forklift aisle might have a physical barrier, a speed limit, a marked crossing and high-visibility vests.",
          ],
        },
        {
          heading: "Where checking and monitoring sit",
          paragraphs: [
            "Inspections, supervision and camera monitoring leave the hazard where it is. They are administrative measures that check whether the other controls are being used: whether people stay behind the barrier, or wear the helmet the rule asks for.",
          ],
        },
      ],
      fit: {
        heading: "Where cameras and video analytics fit",
        paragraphs: [
          "Video analytics sits with the administrative controls. It can flag events where a control was not followed, such as a person inside a forklift lane or without a helmet in a marked zone, so a supervisor can act. Repeated events at one spot show the safety team where a higher-level control, such as a barrier, would work better.",
          "The events it flags are agreed and tested on your own cameras in a pilot.",
        ],
        link: SAFETY,
      },
      faqs: [
        {
          q: "What are the 5 levels of the hierarchy of controls?",
          a: "Elimination, substitution, engineering controls, administrative controls and PPE, in order from most to least effective.",
        },
        {
          q: "Why is PPE at the bottom of the hierarchy of controls?",
          a: "It leaves the hazard in place and protects only the wearer, and only when it is worn correctly every time.",
        },
        {
          q: "Is training an administrative control?",
          a: "Yes. Training, procedures, permits, signs, supervision and rotas all change how people work around a hazard, so they are administrative controls.",
        },
      ],
      related: ["hira", "personal-protective-equipment-ppe", "safety-management-system", "line-of-fire"],
    },
  },
  {
    slug: "unsafe-act-unsafe-condition",
    term: "Unsafe act and unsafe condition",
    category: "Workplace safety",
    definition:
      "An unsafe act is something a person does, or fails to do, that raises the risk of an accident, such as reaching into a running machine. An unsafe condition is a hazard in the workplace itself, such as an oily floor or a missing guard, that exists before anyone acts.",
    page: {
      metaTitle: "Unsafe Act and Unsafe Condition: Meaning and Examples | Ai Alerto",
      metaDescription:
        "Unsafe act vs unsafe condition: what each means, examples of both from factories and warehouses, and why the two need different fixes.",
      keywords: ["unsafe act and unsafe condition", "unsafe act", "unsafe condition", "unsafe act examples", "unsafe condition examples"],
      sections: [
        {
          heading: "Examples of unsafe acts",
          list: [
            "Walking through a forklift lane instead of the marked walkway",
            "Not wearing a helmet or safety shoes in a zone that requires them",
            "Reaching into a running machine to clear a jam",
            "Standing under a suspended load",
            "Driving a forklift too fast, or with the load raised high",
            "Bypassing an interlock, or working without a permit",
          ],
        },
        {
          heading: "Examples of unsafe conditions",
          list: [
            "Oil, water or debris on a floor or aisle",
            "A missing or damaged machine guard",
            "Blocked fire exits or emergency routes",
            "Poor lighting at a dock or stairway",
            "Damaged racking or overloaded shelves",
            "Exposed live wiring",
          ],
        },
        {
          heading: "Why the split matters",
          paragraphs: [
            "The two need different fixes. An unsafe condition is fixed once, by repairing or removing it. An unsafe act usually has a reason behind it: a walkway that adds two minutes, a rule nobody explained, a target that rewards speed. Blaming the person without finding that reason tends to bring the act back.",
            "Many incidents involve both, such as a worker taking a shortcut across a badly lit dock.",
          ],
        },
      ],
      fit: {
        heading: "Where cameras and video analytics fit",
        paragraphs: [
          "Some unsafe acts happen in view of CCTV. Video analytics can flag a selection of them, such as a person entering a forklift lane or a marked machine zone, or a missing helmet where one is required, and send the clip to a supervisor. Repeated events at the same spot help the safety team find the unsafe condition behind the act.",
          "What is flagged is agreed and tested on your own cameras in a pilot.",
        ],
        link: SAFETY,
      },
      faqs: [
        {
          q: "What is the difference between an unsafe act and an unsafe condition?",
          a: "An unsafe act is a person's behaviour, such as not wearing required PPE. An unsafe condition is the state of the workplace, such as a wet floor or a missing guard.",
        },
        {
          q: "Is not wearing PPE an unsafe act?",
          a: "Yes, it is one of the most commonly recorded unsafe acts. If the right PPE was not available to wear, that is an unsafe condition as well.",
        },
        {
          q: "How do you report an unsafe condition?",
          a: "Through the site's hazard or near-miss reporting system, with the location, what you saw and a photo if your policy allows. The safety team then gives someone the job of fixing it.",
        },
      ],
      related: ["near-miss", "line-of-fire", "behaviour-based-safety-bbs", "personal-protective-equipment-ppe"],
    },
  },
  {
    slug: "work-at-height",
    term: "Work at height",
    category: "Workplace safety",
    definition:
      "Work at height is any work where a person could fall far enough to be injured if no precautions were taken, such as work on a ladder, roof, scaffold, mezzanine edge, racking or a mobile elevating work platform.",
    page: {
      metaTitle: "Work at Height: Meaning, Hazards and Height Work Permit | Ai Alerto",
      metaDescription:
        "Work at height means any work where a fall could cause injury. Common jobs, the order of precautions, and what a height work permit should contain.",
      keywords: ["work at height", "work at height permit", "height work permit", "work at height safety", "working at height"],
      sections: [
        {
          heading: "What counts as work at height",
          paragraphs: [
            "Any place where a fall could injure someone counts, including ground-level work beside an open pit or an unguarded edge. Some companies and rules also set a height above which a permit is needed, so check the threshold that applies to your site.",
            "Common examples in plants and warehouses: changing lights, maintenance on racking, roof repairs, loading at a raised dock edge, cleaning tanks from the top and work on cable trays.",
          ],
        },
        {
          heading: "Precautions, in order",
          ordered: true,
          list: [
            "Avoid working at height where you can, for example with long-reach tools or by lowering equipment.",
            "Use protection that stops a fall for everyone: guard rails, scaffolds with toe boards, and MEWPs.",
            "Where that is not possible, use fall arrest: a full-body harness on a suitable anchor.",
            "Plan for falling objects: toe boards, tool lanyards and a barricaded zone below.",
            "Plan how to rescue anyone left hanging in a harness.",
          ],
        },
        {
          heading: "What a height work permit should contain",
          list: [
            "The job, the location, the date and a time limit",
            "Names of the workers and the supervisor",
            "The access equipment to be used and its inspection status",
            "Anchor points and harness checks",
            "Weather and lighting conditions, for outdoor work",
            "How the area below is barricaded",
            "Signatures for issuing, accepting and closing the permit",
          ],
        },
      ],
      fit: {
        heading: "Where cameras and video analytics fit",
        paragraphs: [
          "A fixed camera cannot check that a harness is clipped on. Video analytics on existing CCTV can watch the barricaded area below a job and flag a person walking into it, or flag someone on a racking walkway outside permitted hours, for a supervisor to review.",
          "Each of these is scoped and tested on your own cameras in a pilot.",
        ],
        link: SAFETY,
      },
      faqs: [
        {
          q: "What is considered work at height?",
          a: "Any work where a person could fall far enough to be injured if no precautions were taken. It includes ladders, roofs, scaffolds, racking, platforms and open edges, and ground-level work beside an open pit.",
        },
        {
          q: "What is a height work permit?",
          a: "A written permit for one job at height that records the workers, the access and fall-protection equipment, the checks done, the barricading below, and who issued and closed it.",
        },
        {
          q: "Is a harness enough for work at height?",
          a: "A harness is the last option. Guard rails, scaffolds and platforms that prevent a fall come first. Where a harness is used, it needs a suitable anchor, an inspected lanyard and a rescue plan.",
        },
      ],
      related: ["mewp", "permit-to-work", "hierarchy-of-controls", "confined-space"],
    },
  },
  {
    slug: "safety-helmet-colour-code",
    term: "Safety helmet colour code",
    category: "Workplace safety",
    definition:
      "A safety helmet colour code assigns helmet colours to roles on a site, so people can see at a glance who is a worker, supervisor, engineer, visitor or safety officer. Each company or project sets its own code, so the colours differ between sites.",
    page: {
      metaTitle: "Safety Helmet Colour Code: What Each Colour Means | Ai Alerto",
      metaDescription:
        "Safety helmet colour codes show who is who on a site. A common scheme for white, yellow, blue, red and green helmets, and why the codes differ by company.",
      keywords: ["safety helmet colour code", "helmet colour code", "safety helmet color code", "helmet colour code in construction", "hard hat color code"],
      sections: [
        {
          heading: "A common colour scheme",
          paragraphs: [
            "Many Indian construction and industrial sites use a scheme close to the one below. Treat it as an example and check your own site's rules. Some sites swap colours, for example using green for new workers or brown for welders.",
          ],
          list: [
            "White: engineers, managers and supervisors",
            "Yellow: general workers",
            "Blue: electricians and other technical staff",
            "Red: fire wardens and emergency teams",
            "Green: safety officers",
            "Another colour, often orange: visitors or contractors",
          ],
        },
        {
          heading: "Why the codes differ",
          paragraphs: [
            "No single colour code applies to every site. A company, a main contractor or a client sets its own and writes it into the site rules or the induction. A contractor who works for several clients may find the same colour means different roles at different sites, so the induction should show the local code.",
            "Colour shows a role. It says nothing about whether the helmet is rated for the hazard, such as electrical work. Check the markings inside the shell and the maker's guidance on when to replace it.",
          ],
        },
        {
          heading: "Helmet care basics",
          list: [
            "Check the shell and harness before each use for cracks, dents and brittleness",
            "Replace a helmet after a significant impact, even if no damage is visible",
            "Keep helmets out of long direct sunlight when not in use",
            "Do not paint, drill or put stickers on the shell unless the maker allows it",
            "Wear the chin strap at height and in strong wind",
          ],
        },
      ],
      fit: {
        heading: "Where cameras and video analytics fit",
        paragraphs: [
          "Video analytics can flag a person without a helmet in a marked zone where one is required, and send the clip to a supervisor. Whether it can also tell helmet colours apart depends on the camera view, the distance and the lighting, so colour checks are something to test on your own cameras in a pilot.",
        ],
        link: SAFETY,
      },
      faqs: [
        {
          q: "What does a white safety helmet mean?",
          a: "On many sites, white is worn by engineers, managers and supervisors. Colour codes vary by company, so check the site's own rules or induction.",
        },
        {
          q: "Is there a standard helmet colour code in India?",
          a: "There is no single code that every site must follow. Companies, contractors and clients set their own, and many use a similar scheme with white for supervisors and yellow for workers.",
        },
        {
          q: "What colour helmet does a safety officer wear?",
          a: "Green is common for safety officers, but some sites use green for new workers or trainees. The site's own code decides.",
        },
      ],
      related: ["personal-protective-equipment-ppe", "ppe-detection", "work-at-height"],
    },
  },
  {
    slug: "behaviour-based-safety-bbs",
    term: "Behaviour-based safety (BBS)",
    fullForm: "BBS stands for behaviour-based safety.",
    category: "Workplace safety",
    definition:
      "Behaviour-based safety (BBS) is an approach in which trained workers observe each other at work, record safe and at-risk behaviours, give feedback on the spot, and use the records to fix the reasons behind at-risk behaviour.",
    page: {
      metaTitle: "BBS Safety: Behaviour-Based Safety Meaning and Steps | Ai Alerto",
      metaDescription:
        "BBS stands for behaviour-based safety: peer observation, feedback and fixing the causes of at-risk behaviour. How a BBS programme runs and where it goes wrong.",
      keywords: ["behaviour based safety", "bbs safety", "bbs full form in safety", "behavior based safety", "safety observation"],
      sections: [
        {
          heading: "How a BBS programme works",
          ordered: true,
          list: [
            "Pick the behaviours that matter most at the site, using incident and near-miss records.",
            "Write them as a short checklist anyone can observe, such as using the walkway or holding the handrail.",
            "Train volunteers from the workforce to observe and give feedback.",
            "Observers watch a task for a few minutes, note what they saw and talk to the worker straight away, starting with what was done safely.",
            "Collect the checklists and look for patterns by area, task and shift.",
            "Fix the causes, whether layout, tools, rules or workload, and tell the workforce what changed.",
          ],
        },
        {
          heading: "Where BBS goes wrong",
          list: [
            "It turns into a way of blaming individuals while conditions stay the same",
            "Observation cards are filled in to meet a quota",
            "Workers see it as management watching them and stop taking part",
            "Nothing visibly changes after the observations, so people lose interest",
          ],
        },
      ],
      fit: {
        heading: "Where cameras and video analytics fit",
        paragraphs: [
          "Cameras can add data to a BBS programme. Video analytics on existing CCTV can count how often a chosen behaviour happens at a place, such as people crossing a forklift lane away from the marked crossing, without anyone standing there with a clipboard.",
          "Used this way it should report patterns by place and time, and the workforce should know what is watched and why. What can be counted is tested in a pilot on your own cameras.",
        ],
        link: SAFETY,
      },
      faqs: [
        {
          q: "What is the full form of BBS in safety?",
          a: "Behaviour-based safety: a programme in which workers observe each other, record safe and at-risk behaviours, give feedback, and use the results to remove the causes of unsafe behaviour.",
        },
        {
          q: "Who does the observations in BBS?",
          a: "Usually trained volunteers from the workforce, sometimes with supervisors. Workers tend to accept observation by peers more readily than observation by managers.",
        },
        {
          q: "Is BBS about blaming workers?",
          a: "A good programme uses observations to find and fix the reasons for at-risk behaviour, such as poor layout or missing tools, and does not discipline people for what observers record.",
        },
      ],
      related: ["unsafe-act-unsafe-condition", "near-miss", "safety-management-system"],
    },
  },
  {
    slug: "material-handling-equipment-mhe",
    term: "Material handling equipment (MHE)",
    fullForm: "MHE stands for material handling equipment.",
    category: "Workplace safety",
    definition:
      "Material handling equipment (MHE) is the machinery used to move, lift, store and load goods in factories and warehouses, such as forklifts, reach trucks, stackers, pallet trucks, cranes, hoists and conveyors.",
    page: {
      metaTitle: "MHE Full Form: Material Handling Equipment and Types | Ai Alerto",
      metaDescription:
        "MHE stands for material handling equipment. The main types used in warehouses and plants, from forklifts to conveyors, and the safety risks that come with them.",
      keywords: ["mhe full form", "material handling equipment", "types of material handling equipment", "mhe in warehouse", "material handling safety"],
      sections: [
        {
          heading: "Main types of MHE",
          list: [
            "Forklifts: counterbalance trucks, diesel, gas or electric, for lifting and moving pallets",
            "Reach trucks: narrow-aisle trucks that reach into high racking",
            "Stackers: walk-behind or ride-on trucks that lift pallets to lower heights",
            "Hand and powered pallet trucks: for moving pallets at floor level",
            "Order pickers: trucks that lift the operator to pick from shelves",
            "Cranes and hoists: overhead and gantry cranes, chain hoists",
            "Conveyors: belt, roller and chain systems",
          ],
        },
        {
          heading: "Common MHE safety risks",
          list: [
            "Pedestrians struck by forklifts and reach trucks, often at aisle ends, docks and crossings",
            "Loads falling from height or off the forks",
            "Trucks tipping over on turns, on ramps or with a raised load",
            "Crush and entanglement points on conveyors",
            "Drivers with no training or no written authorisation",
          ],
        },
        {
          heading: "Basic controls",
          paragraphs: [
            "Keep people and vehicles apart with barriers and marked walkways. Set speed limits, train and authorise every operator, and check each truck before the shift. Mark the places where people and trucks have to cross, and keep those crossings in good light.",
          ],
        },
      ],
      fit: {
        heading: "Where cameras and video analytics fit",
        paragraphs: [
          "Many MHE accidents happen where people and vehicles share space. Video analytics on existing CCTV can flag a person inside an agreed distance of a moving forklift, or someone walking into a marked vehicle lane, and send the clip to a supervisor.",
          "Which aisles and crossings can be watched depends on the camera views and is tested on your own footage in a pilot.",
        ],
        link: SAFETY,
      },
      faqs: [
        {
          q: "What is the full form of MHE?",
          a: "Material handling equipment: the forklifts, reach trucks, stackers, pallet trucks, cranes, hoists and conveyors used to move and store goods.",
        },
        {
          q: "Is a forklift MHE?",
          a: "Yes. Forklifts are among the most common material handling equipment in Indian warehouses and plants, along with reach trucks, stackers and pallet trucks.",
        },
        {
          q: "What are the main safety risks with MHE?",
          a: "Pedestrians struck where people and vehicles share space, loads falling, trucks tipping over, and crush points on conveyors. Keeping people and vehicles apart is the first control.",
        },
      ],
      related: ["forklift-proximity-alert", "line-of-fire", "mewp", "near-miss"],
    },
  },
  // Batch 3 (25 Dec 2026), from the Semrush US keyword gap against protex.ai,
  // voxelai.com and intenseye.com, checked against Google India and the UK.
  {
    slug: "muster-point-assembly-point",
    term: "Muster point (assembly point)",
    category: "Workplace safety",
    definition:
      "A muster point, also called an assembly point, is a marked safe place where people gather after leaving a building or site in an emergency, so that wardens can count them and find out quickly who is missing.",
    page: {
      metaTitle: "Muster Point (Assembly Point): Meaning and Headcount | Ai Alerto",
      metaDescription:
        "A muster point, or assembly point, is where people gather after an evacuation to be counted. Where to put one, its sign, the headcount and what drills show.",
      keywords: ["muster point", "assembly point", "what is a muster point", "emergency assembly point", "fire assembly point", "muster point meaning"],
      sections: [
        {
          heading: "Muster point or assembly point: one place, two names",
          paragraphs: [
            "Both names mean the same thing. Muster point is common on industrial, chemical and offshore sites; assembly point, or fire assembly point, is the usual wording on signs in offices and factories. A large site often has several, each serving one part of the building or one area of the yard.",
          ],
        },
        {
          heading: "Where a muster point should be",
          list: [
            "Far enough from the building to be clear of smoke, heat and falling glass",
            "Out of the way of fire engines and ambulances arriving at the site",
            "Reached by a route that does not pass the likely hazard, such as a chemical store or a loading bay",
            "Large enough for everyone it serves, with room to stand in groups by area or shift",
            "Away from vehicle routes, or on a route where traffic is stopped during an evacuation",
            "Marked with the green evacuation assembly point sign (ISO 7010 E007) and lit at night",
            "Backed by a second point, in case the first is unsafe on the day",
          ],
        },
        {
          heading: "The headcount at the muster point",
          ordered: true,
          list: [
            "Wardens sweep their areas on the way out and leave last.",
            "Everyone goes to their assigned point and stays there.",
            "Each warden checks the people present against the list for their area: that shift's attendance, the visitor book and the contractor log.",
            "Anyone missing is reported to the incident controller, with where they were last seen.",
            "Nobody goes back inside until the incident controller says it is safe.",
          ],
          note: "The slow part is usually the list, not the walk. If the only attendance record is on paper at a gate inside the evacuated area, the count has to wait.",
        },
        {
          heading: "What drills show",
          paragraphs: [
            "A drill shows how long it really takes to clear the building and how long it takes until everyone is accounted for. Record the two times separately: a quick evacuation followed by a slow headcount still leaves people unaccounted for while the emergency services arrive.",
          ],
        },
      ],
      fit: {
        heading: "Where cameras and people counting fit",
        paragraphs: [
          "Camera-based people counting can count the people arriving at a muster point and show the running total beside the number who were on site, so wardens see the gap sooner. A count says how many, not who: names still come from the attendance, visitor and contractor records.",
          "Ai Alerto people counting runs on CCTV views a site already has. Whether a particular muster point camera counts well enough at night and in a crowd is tested on your own cameras in a pilot, during a drill, before anyone relies on it.",
        ],
        link: { href: "/features/guides/people-counting", text: "People counting on existing CCTV" },
      },
      faqs: [
        {
          q: "What is the difference between a muster point and an assembly point?",
          a: "None in practice. Both are the marked safe place where people gather after an evacuation to be counted. Sites use whichever word their emergency plan and signs use.",
        },
        {
          q: "How far should an assembly point be from a building?",
          a: "Far enough to be clear of smoke, heat, falling glass and the fire service's access route. There is no single distance for every site: the fire risk assessment sets it, taking account of the building's height and what is stored there.",
        },
        {
          q: "What does a muster point sign look like?",
          a: "A green square sign with white figures of people and arrows, the standard safe-condition sign for an evacuation assembly point (ISO 7010 E007). Many sites add the point's name or number.",
        },
        {
          q: "Who takes the headcount at a muster point?",
          a: "The fire wardens or marshals for each area. They check the people present against that day's attendance, visitor and contractor records and report to the incident controller.",
        },
      ],
      related: ["people-counting", "ehs-hse", "safety-management-system", "hira"],
    },
  },
  {
    slug: "high-visibility-clothing-hi-vis",
    term: "High-visibility clothing (hi-vis)",
    category: "Workplace safety",
    definition:
      "High-visibility clothing, or hi-vis, is workwear in fluorescent yellow, orange or red with retroreflective strips, so the wearer is seen in daylight, at dusk and in vehicle headlights. It is standard PPE wherever people work near moving vehicles.",
    page: {
      metaTitle: "Hi-Vis Clothing: Meaning, Classes and Colours | Ai Alerto",
      metaDescription:
        "Hi-vis clothing keeps a worker visible in daylight and headlights. What makes it work, the classes under ANSI/ISEA 107 and EN ISO 20471, and when to replace it.",
      keywords: ["hi vis", "high viz", "hi-vis clothing", "high visibility clothing", "hi vis vest", "high visibility vest", "hi vis class 3"],
      sections: [
        {
          heading: "What makes clothing high-visibility",
          list: [
            "Fluorescent background material in yellow, orange-red or red, which stands out in daylight and at dusk",
            "Retroreflective strips, which send light back towards its source, so the wearer shows up in headlights and torchlight",
            "Strips that go all the way round the body, so the wearer can be seen from every side",
          ],
        },
        {
          heading: "Classes under the main standards",
          paragraphs: [
            "In the US, ANSI/ISEA 107 groups garments by type (off-road, roadway and public safety) and by performance class 1, 2 or 3. In Europe and the UK, EN ISO 20471 uses classes 1, 2 and 3. Under both, a higher class has more fluorescent and reflective material: class 3 is meant for the heaviest traffic and the worst light.",
            "Which class a job needs comes from its risk assessment: how many vehicles there are, how fast they move, and how good the light is. A client or tender may also name a standard and class.",
          ],
        },
        {
          heading: "When hi-vis stops working",
          list: [
            "The fluorescent colour has faded from sun and washing, or the garment is dirty",
            "The reflective tape is cracked, peeling or painted over",
            "A jacket, harness or apron without its own strips covers it",
            "It is worn open, so the strips no longer go round the body",
            "It is the same colour as the background, such as yellow vests against yellow racking or machinery",
          ],
          note: "Replace a garment when it no longer stands out against the place it is worn, whatever its age.",
        },
        {
          heading: "Where hi-vis is usually required",
          list: [
            "Warehouses, loading bays and yards where forklifts and trucks move",
            "Road and highway works",
            "Construction sites",
            "Ports, rail sidings and airport aprons",
          ],
        },
      ],
      fit: {
        heading: "Where cameras and PPE detection fit",
        paragraphs: [
          "PPE detection can flag a person without a hi-vis vest inside a zone where one is mandatory, such as a loading bay or a forklift aisle, and send the clip to the area supervisor. It checks that a vest is being worn, not its class or its condition.",
          "Which zones and hours are checked is agreed with the site, and each rule is tested on your own camera views in a pilot before rollout. A faded vest at night, far from the camera, is harder to see than a new one close up.",
        ],
        link: SAFETY,
      },
      faqs: [
        {
          q: "What does hi-vis stand for?",
          a: "High visibility. It is short for high-visibility clothing, also called high-visibility warning clothing.",
        },
        {
          q: "What is the difference between class 2 and class 3 hi-vis?",
          a: "Class 3 has more fluorescent and reflective material, usually including sleeves and sometimes trousers, so the wearer can be seen from further away and in poorer light. A class 2 garment is often a vest. The risk assessment decides which a job needs.",
        },
        {
          q: "Is hi-vis clothing PPE?",
          a: "Yes. It is personal protective equipment, and like all PPE it is the last line of defence. Keeping people and vehicles apart, with marked walkways and barriers, comes first.",
        },
        {
          q: "Which colour hi-vis is best?",
          a: "The one that contrasts most with the background where it is worn. Fluorescent yellow is the most common; orange-red can stand out better against green or yellow surroundings.",
        },
      ],
      related: ["personal-protective-equipment-ppe", "ppe-detection", "forklift-proximity-alert", "hierarchy-of-controls"],
    },
  },
  {
    slug: "trir-total-recordable-incident-rate",
    term: "TRIR (total recordable incident rate)",
    category: "Workplace safety",
    definition:
      "TRIR, the total recordable incident rate, is the number of recordable work injuries and illnesses for every 200,000 hours worked, which is about 100 full-time employees for a year. It is recordable cases × 200,000 ÷ total hours worked.",
    href: "/calculators/safety-incident-rate",
  },
  {
    slug: "dart-rate",
    term: "DART rate",
    category: "Workplace safety",
    definition:
      "The DART rate counts work injuries and illnesses that led to days away from work, restricted duty or a job transfer, for every 200,000 hours worked. It is DART cases × 200,000 ÷ total hours worked, and is never higher than TRIR.",
    href: "/calculators/safety-incident-rate",
  },
  {
    slug: "ppe-detection",
    term: "PPE detection",
    category: "Workplace safety",
    definition:
      "PPE detection uses video analytics to flag a person without the required personal protective equipment, such as a helmet or high-visibility vest, inside a zone where it is mandatory.",
    href: "/features/guides/ppe-detection",
  },
  {
    slug: "forklift-proximity-alert",
    term: "Forklift proximity alert",
    category: "Workplace safety",
    definition:
      "A forklift proximity alert is raised when a person comes within an agreed distance of a moving forklift, so a supervisor can see where people and vehicles mix and act on it.",
    href: "/ai-video-analytics/safety",
  },

  // ------------------------------------------------- video analytics / security
  {
    slug: "video-analytics",
    term: "Video analytics",
    category: "Video analytics and security",
    definition:
      "Video analytics is software that watches camera feeds and raises events, such as a person in a restricted zone or a vehicle at a gate, so people do not have to watch every screen.",
    href: "/what-is-ai-video-analytics",
  },
  {
    slug: "vision-ai",
    term: "Vision AI (computer vision)",
    category: "Video analytics and security",
    definition:
      "Vision AI, also called computer vision, is software that interprets images and video. It can find and label people, vehicles and objects, follow them from frame to frame, and read text such as number plates. Video analytics applies vision AI to camera feeds to raise events.",
    page: {
      metaTitle: "What Is Vision AI? Computer Vision Meaning and Uses | Ai Alerto",
      metaDescription:
        "Vision AI, or computer vision, is software that interprets images and video. Meaning, the main tasks it performs, how video analytics uses it, and its limits.",
      keywords: ["vision ai", "what is vision ai", "computer vision definition", "artificial intelligence vision", "computer vision meaning"],
      sections: [
        {
          heading: "What vision AI does",
          list: [
            "Classification: what is in this image?",
            "Object detection: where is each person, vehicle or object?",
            "Segmentation: which pixels belong to which object or area?",
            "Tracking: where does each object move from frame to frame?",
            "Text reading (OCR): number plates, labels and codes",
            "Pose estimation: how a person's body is positioned",
          ],
        },
        {
          heading: "From vision AI to video analytics",
          paragraphs: [
            "A model that finds people in a frame is not yet useful to a plant manager. Video analytics adds the rules around it: this zone, these hours, this distance from a moving forklift. It then decides what counts as an event, who receives the alert and what record is kept.",
          ],
        },
        {
          heading: "What affects the results",
          list: [
            "Camera position, height and angle",
            "Lighting, glare, rain and dust",
            "Image resolution and compression",
            "How far the subject is from the camera",
            "Obstruction by racks, vehicles and other people",
            "How closely the site resembles the conditions the model learned from",
          ],
          note: "This is why any vendor's claims should be tested on your own cameras before you roll out at scale.",
        },
      ],
      fit: {
        heading: "How Ai Alerto uses vision AI",
        paragraphs: [
          "Ai Alerto runs vision AI on the CCTV you already have, in five solution areas: dispatch, safety, security, productivity, and a quality pilot. Each is tested on your own camera views, recording useful, false and missed alerts, before rollout.",
        ],
        link: { href: "/ai-video-analytics", text: "Ai Alerto AI video analytics" },
      },
      faqs: [
        {
          q: "Is vision AI the same as computer vision?",
          a: "In practice, yes. Computer vision is the name of the field; vision AI is the term vendors tend to use.",
        },
        {
          q: "Does vision AI need new cameras?",
          a: "Often not. Many existing IP cameras give a usable stream. Whether a particular view works depends on its angle, distance and lighting, so it is checked camera by camera.",
        },
        {
          q: "Does vision AI recognise faces?",
          a: "Detecting that a person is present is different from recognising who they are. Face recognition is a separate capability with its own legal and consent questions.",
        },
      ],
      related: ["video-analytics", "edge-ai", "rtsp", "anpr"],
    },
  },
  {
    // Batch 3 (25 Dec 2026): "intelligent video analytics" has 4,400 US and
    // 6,600 UK searches a month at low difficulty. This page is about the term;
    // /what-is-ai-video-analytics stays the full guide, linked from here.
    slug: "intelligent-video-analytics-iva",
    term: "Intelligent video analytics (IVA)",
    category: "Video analytics and security",
    definition:
      "Intelligent video analytics, or IVA, is software that analyses live or recorded camera video to detect, classify and track people, vehicles and objects, and raises an event when what it sees matches a rule, such as a person inside a restricted zone.",
    page: {
      metaTitle: "Intelligent Video Analytics (IVA): Meaning and Uses | Ai Alerto",
      metaDescription:
        "Intelligent video analytics (IVA) classifies and tracks people and vehicles in video: what the term means, how it differs from motion detection, where it runs.",
      keywords: ["intelligent video analytics", "iva video analytics", "what is intelligent video analytics", "intelligent video analysis", "iva cctv"],
      sections: [
        {
          heading: "Why it is called intelligent",
          paragraphs: [
            "Older CCTV analytics reacted to change in the picture: pixels moving inside a box. Rain, swaying trees, headlights and shadows all set it off, so most alerts were false and people stopped looking at them.",
            "Intelligent video analytics works out what is moving, whether a person, a car, a truck or an animal, and follows it from frame to frame. Rules can then be written about objects and behaviour instead of pixels: a person, not a shadow, inside the yard after 22:00.",
          ],
        },
        {
          heading: "IVA, AI video analytics and VCA",
          list: [
            "Intelligent video analytics (IVA): the long-standing industry name, used by camera, recorder and VMS makers.",
            "AI video analytics: the same idea, now usually built on deep-learning models. Most vendors use the two names for the same thing.",
            "Video content analysis (VCA): an older name for the same field, still used by some manufacturers.",
            "Computer vision or vision AI: the field the models come from.",
          ],
        },
        {
          heading: "Common IVA rules",
          list: [
            "Intrusion: a person or vehicle inside a zone during set hours",
            "Line crossing and direction: crossing a virtual line, or going the wrong way",
            "Loitering: staying in an area longer than an agreed time",
            "People and vehicle counting",
            "Number plate reading (ANPR) at gates",
            "PPE: a person without a helmet or vest in a zone where one is mandatory",
            "Proximity: a person too close to a moving forklift",
            "An object left behind, or removed",
          ],
        },
        {
          heading: "Where it runs",
          list: [
            "In the camera: limited to what that camera's own chip can run",
            "In the recorder or VMS: one place for many cameras, tied to that recorder",
            "On an edge server at the site: video stays on the premises, and standard RTSP or ONVIF streams from different camera makes can be read",
            "In the cloud: every camera analysed needs upload bandwidth",
          ],
        },
      ],
      fit: {
        heading: "How Ai Alerto applies intelligent video analytics",
        paragraphs: [
          "Ai Alerto runs intelligent video analytics on the CCTV a site already has, in five solution areas: dispatch, safety, security, productivity, and a quality pilot. Each rule is agreed with the site and tested on its own camera views in a pilot, counting useful, false and missed alerts, before rollout.",
        ],
        link: { href: "/ai-video-analytics", text: "Ai Alerto AI video analytics" },
      },
      faqs: [
        {
          q: "What is intelligent video analytics?",
          a: "Software that analyses camera video to detect, classify and track people, vehicles and objects, and raises an event when what it sees matches a rule the site has set.",
        },
        {
          q: "Is intelligent video analytics the same as AI video analytics?",
          a: "In most vendors' usage, yes. IVA is the older industry name; AI video analytics usually means the same thing built on deep-learning models.",
        },
        {
          q: "Does intelligent video analytics need new cameras?",
          a: "Often not. Many IP cameras and recorders give a standard stream that analytics can read. Whether a particular view works depends on its angle, distance and lighting, so it is checked camera by camera.",
        },
        {
          q: "Can IVA work on recorded video?",
          a: "Yes. The same models can search recorded footage, for example to find every vehicle at a gate in a time window, as well as raising alerts on live video.",
        },
      ],
      related: ["video-analytics", "vision-ai", "edge-ai", "false-alarm"],
    },
  },
  {
    slug: "edge-ai",
    term: "Edge AI",
    category: "Video analytics and security",
    definition:
      "Edge AI means running AI models on a device at the site, close to the cameras, instead of sending all the video to the cloud. It reduces the bandwidth needed and keeps footage on the premises.",
    href: "/features/guides/edge-ai",
  },
  {
    // A full RTSP post went live on 19 Dec 2026, so the glossary links to it
    // instead of publishing a second RTSP page that would compete with it.
    slug: "rtsp",
    term: "RTSP (Real Time Streaming Protocol)",
    category: "Video analytics and security",
    definition:
      "RTSP, the Real Time Streaming Protocol, is the network protocol most IP cameras and recorders use to let other systems request and control a live video stream. A video analytics system usually connects to a camera through its RTSP address.",
    href: "/insights/rtsp-cctv-integration-explained",
  },
  {
    slug: "onvif",
    term: "ONVIF",
    category: "Video analytics and security",
    definition:
      "ONVIF (Open Network Video Interface Forum) is an open industry standard that lets IP cameras, recorders and software from different makers discover and work with each other. A conformance label alone does not prove that a given camera works with a given analytic.",
    href: "/features/guides/onvif-integration",
  },
  {
    slug: "anpr",
    term: "ANPR (automatic number plate recognition)",
    category: "Video analytics and security",
    definition:
      "ANPR stands for automatic number plate recognition: cameras and software that read vehicle number plates and log each one with a time and place, commonly at gates, weighbridges and parking.",
    href: "/anpr-number-plate-recognition",
  },
  {
    slug: "perimeter-intrusion-detection",
    term: "Perimeter intrusion detection (PIDS)",
    category: "Video analytics and security",
    definition:
      "A perimeter intrusion detection system (PIDS) detects someone crossing, or trying to cross, a site boundary. Video-based PIDS runs analytics on perimeter cameras, usually with virtual lines or zones.",
    href: "/ai-video-analytics/security",
  },
  {
    slug: "tailgating",
    term: "Tailgating",
    category: "Video analytics and security",
    definition:
      "Tailgating is when a person follows an authorised person through an access-controlled door or gate without using their own card, face or code.",
    href: "/features/guides/tailgating",
  },
  {
    slug: "loitering-detection",
    term: "Loitering detection",
    category: "Video analytics and security",
    definition: "Loitering detection raises an alert when a person stays inside a defined area for longer than an agreed time.",
    href: "/features/loitering-detection",
  },
  {
    slug: "people-counting",
    term: "People counting",
    category: "Video analytics and security",
    definition:
      "People counting measures how many people cross a line or are inside an area, to track footfall, occupancy and waiting at entrances, counters and stations.",
    href: "/features/guides/people-counting",
  },
  {
    slug: "false-alarm",
    term: "False alarm",
    category: "Video analytics and security",
    definition:
      "A false alarm is an alert that turns out not to need action, such as a shadow, an animal or an authorised worker setting off an intrusion rule. A fair pilot counts false alarms alongside missed events.",
    href: "/features/false-alarm-filtering",
  },
  {
    slug: "privacy-masking",
    term: "Privacy masking",
    category: "Video analytics and security",
    definition:
      "Privacy masking blocks out parts of a camera view, such as a neighbour's windows or a screen on a desk, so they are not shown or recorded.",
    href: "/features/guides/privacy-masking",
  },
  {
    slug: "dpdp-act",
    term: "DPDP Act",
    category: "Video analytics and security",
    definition:
      "The DPDP Act is India's Digital Personal Data Protection Act, 2023. Video that shows identifiable people can contain personal data, so CCTV and video analytics projects should be reviewed against it with your adviser.",
    href: "/insights/is-ai-cctv-legal-in-india-dpdp-act",
  },  // ------------------------------------------- batch 2 (Semrush India, 24 Dec 2026)
  {
    slug: "cctv-closed-circuit-television",
    term: "CCTV (closed-circuit television)",
    fullForm: "CCTV stands for closed-circuit television.",
    category: "Video analytics and security",
    definition:
      "CCTV, or closed-circuit television, is a camera system whose video goes only to the screens and recorders connected to it, unlike broadcast TV. Businesses use it to watch and record their premises, and most new systems use IP cameras recording to a network video recorder.",
    page: {
      metaTitle: "CCTV Full Form: Closed-Circuit Television Meaning | Ai Alerto",
      metaDescription:
        "CCTV stands for closed-circuit television. What CCTV means, the parts of a system, analogue vs IP cameras, and what video analytics adds to CCTV.",
      keywords: ["cctv full form", "full form of cctv", "cctv meaning", "closed circuit television", "cctv full form in hindi"],
      sections: [
        {
          heading: "CCTV full form and meaning",
          paragraphs: [
            "CCTV stands for closed-circuit television. \"Closed circuit\" means the video travels only to the monitors and recorders on the system, never to the public. In Hindi the same English words are used: क्लोज़्ड सर्किट टेलीविज़न.",
            "The name comes from the analogue era, when cameras were wired straight to monitors. Most new business systems use IP cameras on a computer network, and people still call them CCTV.",
          ],
        },
        {
          heading: "Parts of a CCTV system",
          list: [
            "Cameras: fixed bullet or dome cameras, and PTZ cameras that pan, tilt and zoom",
            "Cabling: coaxial cable for analogue cameras, network cable (often carrying PoE power) for IP cameras",
            "Recorder: a DVR for analogue cameras or an NVR for IP cameras, with hard disks for storage",
            "Monitors and viewing software, on site or remote",
            "Optionally, video analytics that watches the streams and raises alerts",
          ],
        },
        {
          heading: "Analogue and IP CCTV",
          paragraphs: [
            "Analogue and HD-analogue cameras send video over coaxial cable to a DVR. IP cameras compress video themselves and send it over the network to an NVR or to software. IP systems are easier to extend across buildings and sites, and other software can read their streams through standards such as RTSP and ONVIF.",
          ],
        },
      ],
      fit: {
        heading: "What video analytics adds to CCTV",
        paragraphs: [
          "Most CCTV footage is recorded and only watched after something has gone wrong. Video analytics reads the live streams and flags agreed events, such as a person in a restricted area after hours or close to a moving forklift, so someone can review the clip while it still matters.",
          "Ai Alerto runs on the IP cameras a business already has. Which camera views work is checked camera by camera and tested in a pilot.",
        ],
        link: { href: "/ai-video-analytics", text: "Ai Alerto AI video analytics" },
      },
      faqs: [
        {
          q: "What is the full form of CCTV?",
          a: "Closed-circuit television: a camera system whose video goes only to the screens and recorders connected to it, used to watch and record premises.",
        },
        {
          q: "What is the difference between CCTV and an IP camera?",
          a: "CCTV is the whole system. An IP camera is one type of camera in it, which sends compressed video over a computer network instead of a coaxial cable.",
        },
        {
          q: "Does CCTV record all the time?",
          a: "That depends on its settings. Many systems record continuously and overwrite the oldest footage when the disk is full. Others record only on motion or to a schedule.",
        },
      ],
      related: ["video-analytics", "dvr-nvr", "ptz-camera", "rtsp", "onvif"],
    },
  },
  {
    slug: "dvr-nvr",
    term: "DVR and NVR",
    fullForm: "DVR stands for digital video recorder. NVR stands for network video recorder.",
    category: "Video analytics and security",
    definition:
      "A DVR (digital video recorder) records analogue CCTV cameras connected by coaxial cable. An NVR (network video recorder) records IP cameras over a computer network. Which one a site has decides how easily its cameras can be connected to video analytics.",
    href: "/insights/dvr-vs-nvr-which-do-you-have",
  },
  {
    slug: "poe-power-over-ethernet",
    term: "PoE (Power over Ethernet)",
    category: "Video analytics and security",
    definition:
      "PoE, Power over Ethernet, carries electrical power and network data on the same network cable, so an IP camera needs no separate power adapter. The PoE switch needs enough power budget for every camera connected to it.",
    href: "/insights/poe-switch-cctv-camera-power-budget",
  },
  {
    slug: "ptz-camera",
    term: "PTZ camera",
    fullForm: "PTZ stands for pan, tilt, zoom.",
    category: "Video analytics and security",
    definition:
      "A PTZ camera is a CCTV camera that can pan (turn left and right), tilt (move up and down) and zoom, by remote control or on a preset tour. One PTZ can cover a wide area, but at any moment it sees only the part it is pointed at.",
    page: {
      metaTitle: "PTZ Full Form: What a PTZ Camera Is and When to Use It | Ai Alerto",
      metaDescription:
        "PTZ stands for pan, tilt, zoom. What a PTZ camera does, presets and tours, when a PTZ suits better than fixed cameras, and why analytics needs a fixed view.",
      keywords: ["ptz full form", "ptz camera", "ptz meaning", "pan tilt zoom camera", "what is ptz camera"],
      sections: [
        {
          heading: "PTZ full form and how it works",
          paragraphs: [
            "PTZ stands for pan, tilt, zoom. A motor turns the camera and an optical zoom lens brings distant detail closer. An operator moves it with a joystick or software, or it follows presets: saved positions it can jump to, or cycle through on a schedule.",
            "Some PTZ cameras can also follow a moving object by themselves. This is called auto-tracking.",
          ],
        },
        {
          heading: "When a PTZ is the right choice",
          list: [
            "Large open areas such as yards, car parks and long perimeters, where an operator wants to look closer",
            "A control room where someone actively watches and follows incidents",
            "Reading detail at a distance, such as a vehicle at the far end of a yard",
          ],
        },
        {
          heading: "Limits of a PTZ",
          list: [
            "While it points one way, it records nothing elsewhere",
            "Presets and tours leave gaps in coverage between positions",
            "It needs a person, or a rule, to point it at the right place",
            "Moving parts need more maintenance than a fixed camera does",
          ],
        },
      ],
      fit: {
        heading: "PTZ cameras and video analytics",
        paragraphs: [
          "Most video analytics rules, such as a restricted zone or a counting line at a gate, are drawn on a fixed picture. On a PTZ, analytics is normally set up for one parked preset position, so many sites leave PTZs to their operators and run analytics on fixed cameras.",
          "Which of your cameras suit analytics is checked camera by camera and tested in a pilot.",
        ],
        link: { href: "/ai-video-analytics/security", text: "AI Security: intrusion and restricted-area alerts" },
      },
      faqs: [
        {
          q: "What is the full form of PTZ?",
          a: "Pan, tilt, zoom: a camera that can turn left and right, move up and down and zoom in, by remote control or on a preset tour.",
        },
        {
          q: "Is a PTZ camera better than a fixed camera?",
          a: "They do different jobs. A PTZ lets an operator look closer across a wide area. A fixed camera records its whole view all the time, so most sites use fixed cameras for coverage and add a PTZ where someone actively watches.",
        },
        {
          q: "Can video analytics run on a PTZ camera?",
          a: "Usually only while the PTZ is parked at one preset, because analytics zones are drawn on a fixed view. Once the camera moves, the zone no longer matches the scene.",
        },
      ],
      related: ["cctv-closed-circuit-television", "video-analytics", "perimeter-intrusion-detection", "onvif"],
    },
  },

  // ------------------------------------------------- operations and quality
  {
    slug: "footfall",
    term: "Footfall",
    category: "Operations and quality",
    definition:
      "Footfall is the number of people who enter a place, such as a store, mall, office or station, in a given period. Businesses count it to compare sites and hours, plan staffing and, in retail, to work out how many visitors buy.",
    page: {
      metaTitle: "Footfall Meaning: How Footfall Is Counted and Used | Ai Alerto",
      metaDescription:
        "Footfall means the number of people who enter a place in a given period. How footfall is counted, the measures built on it, and the errors to check for.",
      keywords: ["footfall meaning", "footfall", "what is footfall", "footfall count", "footfall in retail"],
      sections: [
        {
          heading: "Footfall meaning",
          paragraphs: [
            "Footfall is a count of visitors. A mall reports footfall per day or month, a retail chain compares it across stores, and an office or hospital uses it to see how busy each entrance and counter is at each hour.",
            "On its own, footfall says how many people came. It becomes useful next to another number: bills, staff on shift or waiting time.",
          ],
        },
        {
          heading: "How footfall is counted",
          list: [
            "Manual clicker counts at the door, for short studies",
            "Infrared beam counters across an entrance",
            "Overhead thermal or stereo sensors",
            "Wi-Fi or Bluetooth signals from phones, which estimate rather than count",
            "Video analytics on CCTV cameras that cover the entrance",
          ],
        },
        {
          heading: "Measures built on footfall",
          list: [
            "Conversion, in retail: bills divided by visitors",
            "Peak hours and days, for staffing",
            "Occupancy: how many people are inside at one time",
            "Dwell time: how long people stay in an area",
            "Comparison between sites, entrances or periods",
          ],
        },
        {
          heading: "Errors to check",
          list: [
            "Staff counted as visitors",
            "Groups and children counted as one, or missed",
            "People counted twice when they leave and come back",
            "Counts from different methods compared as if they were the same",
          ],
        },
      ],
      fit: {
        heading: "Where cameras and video analytics fit",
        paragraphs: [
          "A CCTV camera that looks down on an entrance can count people crossing a line in each direction. The same method gives occupancy and waiting time at counters, bays and stations. Check the count against a manual count on your own cameras before anyone relies on it.",
          "Ai Alerto's productivity analytics does this on existing CCTV, tested in a pilot.",
        ],
        link: { href: "/ai-video-analytics/productivity", text: "AI Productivity: people counts, occupancy and waiting time" },
      },
      faqs: [
        {
          q: "What is the meaning of footfall?",
          a: "The number of people who enter a place, such as a store, mall or office, in a given period. It is used to compare sites and times and to plan staff.",
        },
        {
          q: "How is footfall calculated?",
          a: "By counting people who cross an entrance, with manual counts, beam counters, overhead sensors or video analytics on cameras. Remove staff and repeat entries to get a true visitor count.",
        },
        {
          q: "What is the difference between footfall and conversion?",
          a: "Footfall is how many people came in. Conversion, in retail, is the number of bills divided by footfall: how many of those visitors bought something.",
        },
      ],
      related: ["people-counting", "video-analytics", "cctv-closed-circuit-television"],
    },
  },
  {
    slug: "pilferage",
    term: "Pilferage",
    category: "Operations and quality",
    definition:
      "Pilferage is the theft of small quantities of goods, often repeated, and often by people who have legitimate access, such as staff, drivers or contractors. In warehouses and logistics it means items taken from stock, cartons or shipments in transit.",
    page: {
      metaTitle: "Pilferage Meaning: Examples and How to Control It | Ai Alerto",
      metaDescription:
        "Pilferage means petty theft of goods, often by people with access. Examples from warehouses and dispatch, how it differs from shrinkage, and common controls.",
      keywords: ["pilferage", "pilferage meaning", "what is pilferage", "pilferage in warehouse", "pilferage in logistics"],
      sections: [
        {
          heading: "Pilferage meaning and examples",
          paragraphs: [
            "The word means stealing in small amounts. A single case is often too small to notice, so pilferage can go on for months before a stock count shows the gap.",
          ],
          list: [
            "Units taken from opened cartons in a warehouse",
            "Short loading: fewer cartons on the truck than the invoice shows",
            "Goods hidden in waste or scrap leaving the site",
            "Fuel drained from vehicles or generators",
            "Items taken from returns or damaged-goods areas",
          ],
        },
        {
          heading: "Pilferage and shrinkage",
          paragraphs: [
            "Shrinkage is the whole gap between recorded stock and physical stock. Pilferage is one cause of it. Others include counting and receiving errors, damage, wrong shipments and supplier shortfalls. Treating every gap as theft can send an investigation in the wrong direction.",
          ],
        },
        {
          heading: "Common controls",
          list: [
            "Restrict and log access to high-value stock",
            "Seal and count at the dock, with two people for high-value loads",
            "Check waste and scrap leaving the gate",
            "Run cycle counts on the items that go missing most often",
            "Keep CCTV on docks, cages and gates, and retain footage long enough to investigate",
          ],
        },
      ],
      fit: {
        heading: "Where cameras and video analytics fit",
        paragraphs: [
          "Much pilferage happens in places CCTV already covers: docks, stock cages and gates. Video analytics can count items crossing a line at a loading bay and flag activity in a dispatch area outside agreed hours, so a supervisor can compare the count with the invoice and review the clip.",
          "What can be counted and flagged is tested on your own cameras in a pilot.",
        ],
        link: { href: "/ai-video-analytics/dispatch", text: "AI Dispatch: loading-bay counts and after-hours activity" },
      },
      faqs: [
        {
          q: "What is the meaning of pilferage?",
          a: "Petty theft: stealing goods in small quantities, often repeatedly, usually by people who have access to them, such as staff, drivers or contractors.",
        },
        {
          q: "What is pilferage in a warehouse?",
          a: "Small amounts of stock taken from cartons, racks, returns or shipments. It often shows up only at a stock count, as a gap between recorded and physical stock.",
        },
        {
          q: "How is pilferage different from shrinkage?",
          a: "Shrinkage is the whole stock gap from every cause, including errors and damage. Pilferage is the part caused by petty theft.",
        },
      ],
      related: ["otif-on-time-in-full", "cctv-closed-circuit-television", "video-analytics"],
    },
  },
  {
    slug: "otif-on-time-in-full",
    term: "OTIF (on time in full)",
    fullForm: "OTIF stands for on time in full.",
    category: "Operations and quality",
    definition:
      "OTIF, short for on time in full, measures how many orders are delivered on the agreed date with the full quantity of the right items. An order that arrives late, short or with the wrong items fails OTIF.",
    page: {
      metaTitle: "OTIF Full Form: On Time In Full Meaning and Formula | Ai Alerto",
      metaDescription:
        "OTIF stands for on time in full: orders delivered on the agreed date with the right items and quantity. Meaning, formula and common causes of OTIF misses.",
      keywords: ["otif full form", "otif", "otif meaning", "on time in full", "otif formula"],
      sections: [
        {
          heading: "OTIF meaning",
          paragraphs: [
            "OTIF counts an order as a success only if it is both on time and in full. Large retailers and manufacturers often write an OTIF target into supply contracts, and some charge suppliers for misses, so the definition matters.",
            "Agree in writing what on time means (a date, or a delivery window) and what in full means (each line, or the whole order). Suppliers and customers often measure it differently.",
          ],
        },
        {
          heading: "How OTIF is calculated",
          list: [
            "OTIF = orders delivered on time and in full ÷ total orders delivered, over the same period",
            "Some companies measure by order line instead of by order, which gives a different figure",
            "Track on time and in full separately as well, so you know which one is failing",
          ],
        },
        {
          heading: "Common causes of OTIF misses",
          list: [
            "Picking errors: the wrong item or the wrong quantity",
            "Short loading at the dock",
            "Late dispatch because loading started late or took too long",
            "Stock shown in the system but not on the shelf",
            "Transport delays after the goods leave",
          ],
        },
      ],
      fit: {
        heading: "Where cameras and video analytics fit",
        paragraphs: [
          "Several OTIF misses start at the loading bay. Video analytics on the CCTV over a dock can count items crossing a line, time how long a vehicle stands at the bay and flag activity outside agreed hours. A supervisor can compare the count with the invoice before the truck leaves, and the clip helps settle a short-delivery dispute.",
          "What can be counted at each bay is tested on your own cameras in a pilot.",
        ],
        link: { href: "/ai-video-analytics/dispatch", text: "AI Dispatch: loading-bay counts and vehicle time at the bay" },
      },
      faqs: [
        {
          q: "What is the full form of OTIF?",
          a: "On time in full: a delivery measure that counts an order as a success only when it arrives on the agreed date with the full quantity of the right items.",
        },
        {
          q: "How do you calculate OTIF?",
          a: "Divide the number of orders delivered on time and in full by the total orders delivered in the same period. Agree first whether you measure by order or by order line.",
        },
        {
          q: "What is a good OTIF?",
          a: "There is no universal figure. Targets are set in each customer contract and differ by industry, so compare against your own contracts and your own trend.",
        },
      ],
      related: ["pilferage", "aql-acceptable-quality-limit", "video-analytics"],
    },
  },
  {
    slug: "aql-acceptable-quality-limit",
    term: "AQL (acceptance quality limit)",
    fullForm: "AQL stands for acceptance quality limit, also widely called acceptable quality level.",
    category: "Operations and quality",
    definition:
      "AQL, the acceptance quality limit, is the worst average defect level a buyer will still accept when batches are checked by sampling. It sets how many units are inspected from each batch and how many defects are allowed before the batch is rejected.",
    page: {
      metaTitle: "AQL Full Form: Acceptance Quality Limit in Inspection | Ai Alerto",
      metaDescription:
        "AQL stands for acceptance quality limit, or acceptable quality level. How AQL sampling works, critical, major and minor defects, and what AQL cannot show.",
      keywords: ["aql full form", "aql", "aql meaning", "acceptable quality level", "aql in quality"],
      sections: [
        {
          heading: "AQL full form and meaning",
          paragraphs: [
            "AQL stands for acceptance quality limit. The older name, acceptable quality level, is still widely used. It comes from sampling standards such as ISO 2859-1, which set how large a sample to draw from a batch and how many defects it may contain.",
            "Buyers set a different AQL for each class of defect: a strict one for critical defects and looser ones for major and minor defects.",
          ],
        },
        {
          heading: "How AQL sampling works",
          ordered: true,
          list: [
            "Note the batch size and the inspection level agreed with the buyer.",
            "Look up the sample size code letter in the standard's table.",
            "Read off the sample size and the accept and reject numbers for the agreed AQL.",
            "Inspect that many units, chosen at random from the batch.",
            "Accept the batch if the defects found are at or below the accept number. Reject it if they reach the reject number.",
          ],
        },
        {
          heading: "Critical, major and minor defects",
          list: [
            "Critical: could harm the user or break a legal or safety requirement",
            "Major: likely to make the product fail or the customer return it",
            "Minor: a departure from the specification that is unlikely to affect use",
          ],
        },
        {
          heading: "What AQL cannot show",
          paragraphs: [
            "AQL is a sampling plan, so an accepted batch can still contain defective units. It also checks finished batches, so it does not tell you where on the line the defects were made.",
          ],
        },
      ],
      fit: {
        heading: "Where cameras and video analytics fit",
        paragraphs: [
          "Vision inspection at a line station can look at every unit for visible defects, and flag the ones that fail for a person to review. Ai Alerto's AI Quality is offered as a pilot programme only, scoped product by product, with the defects and the acceptance tests agreed in writing before it starts.",
        ],
        link: { href: "/ai-video-analytics/quality", text: "AI Quality: visual defect checks (pilot programme)" },
      },
      faqs: [
        {
          q: "What is the full form of AQL?",
          a: "Acceptance quality limit, also widely called acceptable quality level. It is the worst average defect level a buyer will accept when batches are checked by sampling.",
        },
        {
          q: "What does an AQL of 2.5 mean?",
          a: "The sampling plan is designed so that batches averaging up to 2.5 defective units per hundred are accepted most of the time. The accept and reject numbers come from the standard's table for your sample size.",
        },
        {
          q: "Is AQL used in India?",
          a: "Yes. Exporters and their buyers commonly use AQL sampling for garments, footwear, electronics and consumer goods, often under ISO 2859-1 or an Indian standard based on it.",
        },
      ],
      related: ["visual-inspection", "vision-ai", "otif-on-time-in-full"],
    },
  },
  {
    slug: "visual-inspection",
    term: "Visual inspection",
    category: "Operations and quality",
    definition:
      "Visual inspection is checking a product, part or surface by eye or by camera for visible defects such as scratches, missing parts, wrong labels or misalignment. Camera-based visual inspection at a line station is often called vision inspection.",
    href: "/ai-video-analytics/quality",
  },
];

export const GLOSSARY_CATEGORIES: GlossaryCategory[] = ["Workplace safety", "Video analytics and security", "Operations and quality"];

export const glossaryPath = (slug: string) => `${GLOSSARY_PATH}/${slug}`;

/** Where a term is read: its own page, or the existing page that explains it. */
export function termHref(t: GlossaryTerm): string {
  return t.page ? glossaryPath(t.slug) : (t.href as string);
}

export const GLOSSARY_PAGES = GLOSSARY.filter((t): t is GlossaryTerm & { page: GlossaryPage } => !!t.page);

export function getTerm(slug: string): GlossaryTerm | undefined {
  return GLOSSARY.find((t) => t.slug === slug);
}

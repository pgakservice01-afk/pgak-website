/**
 * Ai Alerto glossary (Dec 2026).
 *
 * Why it exists: in the Semrush keyword gap of 20 Dec 2026 (Google India),
 * viact.ai earned most of its organic traffic from a safety glossary, and the
 * largest terms competitors rank for that pgak.co.in does not were glossary
 * terms (LOTO, LTI, near miss, HAZOP, ePTW, MEWP, line of fire, vision AI).
 * The words here are our own; only the page type is borrowed.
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

export type GlossaryCategory = "Workplace safety" | "Video analytics and security";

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
    href: "/ai-video-analytics",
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
    slug: "edge-ai",
    term: "Edge AI",
    category: "Video analytics and security",
    definition:
      "Edge AI means running AI models on a device at the site, close to the cameras, instead of sending all the video to the cloud. It reduces the bandwidth needed and keeps footage on the premises.",
    href: "/features/guides/edge-ai",
  },
  {
    slug: "rtsp",
    term: "RTSP (Real Time Streaming Protocol)",
    fullForm: "RTSP stands for Real Time Streaming Protocol.",
    category: "Video analytics and security",
    definition:
      "RTSP, the Real Time Streaming Protocol, is the network protocol most IP cameras and recorders use to let other systems request and control a live video stream. A video analytics system usually connects to a camera through its RTSP address.",
    page: {
      metaTitle: "What Is RTSP? Real Time Streaming Protocol for CCTV | Ai Alerto",
      metaDescription:
        "RTSP is the protocol IP cameras and NVRs use to share live video. What it is, what an RTSP address looks like, the default port, and how to share access safely.",
      keywords: ["rtsp", "what is rtsp", "rtsp full form", "rtsp port", "rtsp camera"],
      sections: [
        {
          heading: "What RTSP does",
          paragraphs: [
            "RTSP sets up and controls a stream with commands such as DESCRIBE, SETUP, PLAY and TEARDOWN. The video itself usually travels over RTP, the Real-time Transport Protocol. RTSP 1.0 is defined in RFC 2326 and RTSP 2.0 in RFC 7826.",
          ],
        },
        {
          heading: "What an RTSP address looks like",
          paragraphs: [
            "An RTSP address takes the form rtsp://camera-address:port/path. The default port is 554. The path differs by manufacturer and usually selects the channel and the main or sub stream. Cameras that conform to ONVIF can report their own stream addresses, so nobody has to guess the path.",
          ],
        },
        {
          heading: "Main stream and sub stream",
          paragraphs: [
            "Most cameras offer at least two streams: a high-resolution main stream for recording, and a lower-resolution sub stream for phones and multi-camera screens. Analytics can use either, depending on how much detail the task needs and how much network and processing capacity the site has.",
          ],
        },
        {
          heading: "Sharing RTSP access safely",
          list: [
            "Do not expose port 554 to the internet. Use a VPN or an on-site processing device.",
            "Give each system that needs video its own view-only camera account.",
            "Never send camera passwords, or RTSP addresses that contain them, by email, chat or web form.",
            "Change default passwords and keep firmware up to date.",
            "Remove access when a project or contract ends.",
          ],
        },
      ],
      fit: {
        heading: "How Ai Alerto connects to your cameras",
        paragraphs: [
          "Ai Alerto reads the stream from your existing cameras or recorder. Which stream, which channels and how access is granted are agreed in the technical review, through a permissioned process and never through a website form. Compatibility is confirmed model by model in a test.",
        ],
        link: { href: "/platform/compatibility", text: "Check camera compatibility" },
      },
      faqs: [
        {
          q: "What is the default RTSP port?",
          a: "554. Some devices let you change it, and some recorders use a different port or path for each channel.",
        },
        {
          q: "Is RTSP the same as ONVIF?",
          a: "No. ONVIF is a standard for discovering and configuring devices from different makers. RTSP is the protocol used to request the stream. ONVIF devices report their RTSP stream addresses.",
        },
        {
          q: "Can I open an RTSP stream in VLC?",
          a: "Yes. VLC and similar players can open an RTSP address, which is a quick way to check that a stream works on your local network.",
        },
      ],
      related: ["onvif", "vision-ai", "edge-ai"],
    },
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
  },
];

export const GLOSSARY_CATEGORIES: GlossaryCategory[] = ["Workplace safety", "Video analytics and security"];

export const glossaryPath = (slug: string) => `${GLOSSARY_PATH}/${slug}`;

/** Where a term is read: its own page, or the existing page that explains it. */
export function termHref(t: GlossaryTerm): string {
  return t.page ? glossaryPath(t.slug) : (t.href as string);
}

export const GLOSSARY_PAGES = GLOSSARY.filter((t): t is GlossaryTerm & { page: GlossaryPage } => !!t.page);

export function getTerm(slug: string): GlossaryTerm | undefined {
  return GLOSSARY.find((t) => t.slug === slug);
}

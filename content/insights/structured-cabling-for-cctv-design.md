---
title: "Structured cabling for CCTV: what to settle before cable is pulled"
metaTitle: "Structured Cabling for CCTV: Design Decisions First"
date: "2026-12-09"
category: "Camera Setup"
excerpt: "A CCTV cable plan is a design decision, not a site job. See what to settle first: outlets, run lengths, comms rooms, containment, fibre links and the test record."
metaDescription: "Structured cabling for CCTV: the design decisions to settle before cable is pulled, from outlet positions and run lengths to comms rooms and test records."
readTime: 5
image: "/insights/covers/structured-cabling-for-cctv-design.webp"
faqs:
  - q: "What is structured cabling for CCTV?"
    a: "It means planning the cable system as part of the building: numbered outlets, defined routes and containment, patch panels in comms rooms, and a fibre backbone between them. Cameras then plug into a documented system instead of each run being improvised on site."
  - q: "How long can a copper cable run to a CCTV camera be?"
    a: "Twisted-pair Ethernet is normally designed to a 100 m channel, which leaves about 90 m for the fixed cable once patch cords at both ends are counted. Beyond that, plan an intermediate switch or a fibre link. Check the limit your project's standard names."
  - q: "When should a CCTV design use fibre?"
    a: "Use fibre for the links between comms rooms, floors and buildings, and for any camera position beyond the copper limit. All-dielectric fibre cable avoids a conductive cable path; metallic armour or strength members require an appropriate bonding and grounding design. Camera outlets inside a floor usually stay on copper."
  - q: "What should a CCTV cabling design show on the drawings?"
    a: "Each outlet with an ID that matches the camera schedule, the route and containment it follows, the comms room it ends in, the cable type, and the run length. The rack layout and the test record format should be agreed before installation starts."
---

A camera schedule is ready. The architect's plan has the camera positions marked. Then someone asks where the cables go, and the answer is "the contractor will decide on site."

That answer is where blind runs, over-length cables and full switches come from. Cabling for CCTV is a design task. It should be settled on the drawings, before any cable is pulled and before the false ceiling closes.

This post is for architects, MEP consultants and contractors. It lists the decisions that belong on the drawings, with a table you can use as a design check.

## Start from the camera schedule, not from the cable

Every camera needs an outlet, and every outlet needs a place to end. So the first document is not a cable drawing. It is the camera schedule: one row per camera with its ID, location, mounting height and view direction.

The cabling design then adds columns to the same schedule. Outlet ID, comms room, cable type and run length. Keeping one schedule means the camera count, the port count and the power figures cannot drift apart.

Our [network and cabling design](/elv-consulting/network-cabling-design) page describes this approach, and our [sample deliverables](/elv-consulting/sample-deliverables) show a camera schedule in the format a contractor can price from.

## The design decisions, one by one

Use this as a checklist. Each row is a question the drawings should answer before anyone orders cable.

| Decision | What the drawing should show | What goes wrong if it is left to site |
| --- | --- | --- |
| Outlet position | One outlet per camera, with an ID matching the schedule | Cameras move, outlets do not, and patch leads hang loose |
| Run length | Measured along the route, not in a straight line | A camera ends up beyond the copper limit |
| Comms room | Which room each outlet ends in | One switch gets overloaded and another sits empty |
| Containment | Tray, conduit or trunking for each route | Cables share space with power or end up unprotected |
| Backbone | Fibre between rooms, floors and buildings | Copper is stretched where it should not be |
| Spare capacity | Spare outlets and spare ports, stated as a number | The first added camera needs a new cable route |
| Test record | What will be tested and what result is handed over | "It shows a picture" becomes the only proof |

The table is our own checklist. It is not taken from a standard, so adapt it to the standard your project names.

## Run length: measure the route

Twisted-pair copper has a distance limit. The usual design basis is a 100 m channel, which leaves about 90 m for the fixed cable once patch cords at both ends are counted. [Trade guidance on the 100 m limit](https://www.cablinginstall.com/cable/article/14281909/going-the-distance-what-you-need-to-know-about-breaking-the-100meter-distance-limitation) explains why designers avoid stretching it.

The part that surprises people is how the length is measured. It follows the route: up the wall, along the tray, down to the outlet, plus the slack at each end. A camera that is 60 m away on the plan can be well over that on the route.

So put the route length on the drawing for every run. A camera that is near the limit should be moved to a closer room, or fed from an intermediate switch, while it is still a line on paper.

## Plan the comms rooms and the risers together

Cables from CCTV, network and Wi-Fi often share the same risers and end in the same rooms. If each system is designed alone, two of them will claim the same wall or the same containment.

For each comms room, decide how many outlets end there, what rack size holds the panels and switches, and where the cable enters. Our post on [rack size for the NVR, switch and UPS](/insights/cctv-rack-size-nvr-switch-ups) covers the equipment side. The cabling design should leave room for that equipment, and for growth.

A simple rule helps: count the outlets that end in a room, add the spare outlets you have chosen to keep, and size the panels and switch ports from that total.

## Power and the cable

Most IP cameras are powered through the same cable. That makes the cable part of the power design. Switch capacity, the camera's power class and the run length all affect whether a camera starts and stays up.

Do not treat this as a site check. Work out the power per switch on paper, as our [PoE switch power budget post](/insights/poe-switch-cctv-camera-power-budget) explains, and reserve switch ports and power for the spare outlets too. Cable choice and containment, such as the grouping of many cables in one tray, should follow the product documents and the standard your project uses.

## Fibre for the backbone

Between comms rooms, between floors and between buildings, fibre is the normal choice. It carries the combined traffic of many cameras and can cover long distances. Specify the cable construction: all-dielectric cable avoids a conductive cable path, while metallic armour or strength members need an appropriate bonding and grounding design. [Corning explains this distinction](https://www.corning.com/catalog/coc/documents/application-engineering-notes/AEN140.pdf); the project designer must apply the local requirements.

Design the backbone as part of the cabling plan: which rooms are linked, how many fibre cores are installed, and how many are kept spare. Adding cores later means pulling again, so an estimate of today's traffic is not enough. Our [bandwidth and cloud transfer calculator](/calculators/bandwidth-and-cloud-cost) shows how stream count and bitrate add up to a link size, and our [storage and retention calculator](/calculators/cctv-storage) does the same for recorder disks.

## Write the test record into the design

A handover test record is part of the design, not an extra. Decide before installation what will be tested for each run, in what format the results are handed over, and who signs them off. A live picture on a monitor shows that one camera works at one moment. It does not show that the run meets the design.

Ask for the record to use the same outlet IDs as the camera schedule. Then any later fault can be traced from the camera to its outlet, its room and its test result.

## Where our own scope stops

Ai Alerto ELV consulting designs CCTV, networking and Wi-Fi, and structured cabling and fibre. It does not design access control, intrusion, intercom, public address or fire alarm systems. We work from your drawings and the camera schedule, and the design records its assumptions so the contractor can check them on site.

## Frequently asked questions

### What is structured cabling for CCTV?

It means planning the cable system as part of the building: numbered outlets, defined routes and containment, patch panels in comms rooms, and a fibre backbone between them. Cameras then plug into a documented system instead of each run being improvised on site.

### How long can a copper cable run to a CCTV camera be?

Twisted-pair Ethernet is normally designed to a 100 m channel, which leaves about 90 m for the fixed cable once patch cords at both ends are counted. Beyond that, plan an intermediate switch or a fibre link. Check the limit your project's standard names.

### When should a CCTV design use fibre?

Use fibre for the links between comms rooms, floors and buildings, and for any camera position beyond the copper limit. All-dielectric fibre cable avoids a conductive cable path; metallic armour or strength members require an appropriate bonding and grounding design. Camera outlets inside a floor usually stay on copper.

### What should a CCTV cabling design show on the drawings?

Each outlet with an ID that matches the camera schedule, the route and containment it follows, the comms room it ends in, the cable type, and the run length. The rack layout and the test record format should be agreed before installation starts.

[Book a call about your ELV design](/elv-consulting#book-call).

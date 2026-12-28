---
title: "Data Center CCTV System Design: Zones, Cages and Audit Trail"
metaTitle: "Data Center CCTV System Design: Zones and Cages"
date: "2026-12-28"
category: "Camera Setup"
excerpt: "A data center CCTV design starts with zones, doors and cages, not a camera count. What to settle on the drawings so footage can back up an access record later."
metaDescription: "Data center CCTV system design for consultants and contractors: zone the building, cover every door and cage, set image detail and plan the audit trail."
readTime: 5
image: "/insights/covers/data-center-cctv-system-design.webp"
faqs:
  - q: "What is a cage in a data center?"
    a: "A cage is a fenced or meshed area inside a shared data hall that holds one customer's racks, with its own lockable door. For CCTV design it matters because the cage door is an access point, and the view of it needs to be planned like any other door."
  - q: "How many cameras does a data center need?"
    a: "There is no fixed number. It follows from the doors, corridors, aisles and cage fronts the client controls, and from what each camera must show. Build the list of doors first, place cameras against it, then test the views on the drawings."
  - q: "How long should data center CCTV footage be kept?"
    a: "The period comes from the client's security policy, customer contracts and legal advice, not from the camera design. The designer's job is to size storage for the period the client sets and to make footage easy to find by door, date and time."
---

You are asked for a CCTV design for a new data center. The brief says "full coverage and a full audit trail". On a drawing, what does that mean? Where do the cameras go, and what must each one prove?

This post is for architects, MEP consultants and contractors who have to turn that sentence into a design. It covers zoning, doors and cages, image detail, the audit trail, and the network and storage behind it.

## Start with zones, not cameras

A data center is a set of layers. Each layer has its own doors and its own question. Drawing the zones first stops the design from becoming a count of cameras.

| Zone | What the camera should show | Design note |
|---|---|---|
| Site perimeter and gate | Who and what enters the site | Light and weather decide the view |
| Reception and entry | Each person entering | Face the door, avoid backlight |
| Corridors to the hall | Movement between zones | Cover each corridor door |
| Data hall aisles | Who is in each aisle | View along the aisle |
| Cage fronts and doors | Who opens each cage | One view per door |
| Loading and staging | Equipment moving in and out | Cover the route to the hall |
| Comms and plant rooms | Who enters the room | Door view, not the whole room |

The "design note" column is where most mistakes start. A camera that faces a glass door at noon sees a white rectangle. A camera that looks along an aisle sees a long tunnel with a person at the far end who is too small to identify.

## Cover every door you control

UK CPNI guidance for data hall users advises that CCTV should cover all the access points you control. It also notes that cages can add a further layer around racks in a shared hall. Read it as a planning rule: list every door, then give each door a camera view or a written reason why not.

That guidance is written for the people who use a hall, but the same list of doors is what a designer needs. A door that has no view is a gap that the audit trail cannot fill.

## Cages and aisles: view the door, not the rack

In a shared hall, the cage door is the event that matters. Someone opens it, enters, and leaves. A camera at the end of the aisle, aimed at the cage fronts, shows that. A camera above the rack shows screens and cabling that belong to the customer.

That second view is also a privacy problem. Another tenant's equipment and screens should not be in the picture any more than the job needs. Set privacy zones in the design, and check them on the model, not by eye. The [sample 3D coverage model on the CCTV design page](/elv-consulting/cctv-design) shows how a camera that sees into a private area is flagged and fixed in a made-up building. It is an illustration, not a data center.

## Decide the image detail each camera must give

"Coverage" is not one thing. Seeing that someone is in the aisle is different from identifying who they are. Write the target next to each camera in the schedule: detect, observe, recognise or identify.

Then check the reach. A camera that must identify a person at a door needs a short working distance and a suitable lens. Our guide to [camera resolution against distance](/insights/camera-resolution-vs-distance) explains the pixel numbers, and the [CCTV lens calculator](/calculators/cctv-lens) lets you test a lens and distance before it goes on the drawing. PGAK's CCTV design service computes the same reach for each camera on a 3D model built from your drawings.

## Plan the audit trail as a records problem

An audit trail is an access record and a video record that can be matched. The design cannot create the access record. Door access control is a separate package. What the CCTV design can do is make the match easy:

- **One time source.** Cameras and the access system should take time from the same source, or footage will not line up with logs. Our post on [matching CCTV timestamps to records](/insights/cctv-timestamps-match-dispatch-records) shows the check.
- **Matching names.** Name each camera after the door it watches, using the same label as the access system.
- **Findable footage.** Retrieval should be by door, date and time, with a clear owner for exports.
- **Protected records.** View rights, export and the camera network need protection.

![Checklist: Plan the audit trail as a records problem. One time source; Matching names; Findable footage; Protected records](/insights/figures/data-center-cctv-system-design-1.webp)

## Network and storage behind the cameras

Cameras in a data center usually sit on their own network, away from the corporate and customer networks. Put that in the design: separate switches or segments, power over Ethernet budgets, and rack space with room to grow. Our [network and cabling design page](/elv-consulting/network-cabling-design) describes what the design side covers, and the [PoE switch budget guide](/insights/poe-switch-cctv-camera-power-budget) helps check a switch against its cameras.

Storage follows the final camera schedule and the retention period the client sets. Use the [CCTV storage calculator](/calculators/cctv-storage) with the real camera count, resolution and days, and re-run it whenever the schedule changes.

## What to settle on the drawings

Work through these steps before the design is issued:

1. List every door, gate and cage the client controls.
2. Set what each camera must show, from detect to identify.
3. Place cameras on the plan and test each view on the drawings.
4. Check privacy zones, including other tenants' racks and screens.
5. Agree one time source and matching door names with the access package.
6. Size network and storage from the final camera schedule.
7. Review the installer's shop drawings against the design.

![Step-by-step diagram: What to settle on the drawings. 1. List every door, gate and cage the client controls 2. Set what each camera must show, from detect to identify 3. Place cameras on the plan and test each view on the drawings 4. Check privacy zones, including other tenants' racks and screens](/insights/figures/data-center-cctv-system-design-2.webp)

The last step matters because a camera moved to clear a duct can open a gap. Our [shop drawing review checklist](/insights/cctv-shop-drawing-review-checklist) covers it.

## Where PGAK fits

PGAK's [ELV consulting service](/elv-consulting) designs CCTV, networking and structured cabling at concept and schematic stage, with a coverage study on a 3D model built from your PDF drawings. Handover includes drawings, the model, a coverage report and a camera schedule. Scope and fees are agreed after the drawings are seen.

## Frequently asked questions

### What is a cage in a data center?

A cage is a fenced or meshed area inside a shared data hall that holds one customer's racks, with its own lockable door. For CCTV design it matters because the cage door is an access point, and the view of it needs to be planned like any other door.

### How many cameras does a data center need?

There is no fixed number. It follows from the doors, corridors, aisles and cage fronts the client controls, and from what each camera must show. Build the list of doors first, place cameras against it, then test the views on the drawings.

### How long should data center CCTV footage be kept?

The period comes from the client's security policy, customer contracts and legal advice, not from the camera design. The designer's job is to size storage for the period the client sets and to make footage easy to find by door, date and time.

[Book a call about your ELV design](/elv-consulting#book-call).

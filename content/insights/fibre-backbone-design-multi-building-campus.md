---
title: "Fibre Backbone Design for a Multi-Building Campus"
metaTitle: "Fibre Backbone Design for a Multi-Building Campus"
date: "2027-01-01"
category: "Camera Setup"
excerpt: "How to plan the fibre between buildings on a plant or campus: fibre type, core counts, spare capacity, routes and the drawings to issue before the contractor starts."
metaDescription: "Fibre backbone design for a multi-building campus: single-mode or multimode, cores per building, spare capacity, routes and what to put on the drawings."
readTime: 6
image: "/insights/covers/fibre-backbone-design-multi-building-campus.webp"
faqs:
  - q: "Should a campus fibre backbone be single-mode or multimode?"
    a: "Single-mode is the usual choice between buildings because it is not limited by distance the way multimode is. Multimode can suit short runs inside one building. Confirm the choice against the distances on your own drawings and the specification your client follows."
  - q: "How many fibre cores should run to each building?"
    a: "There is no single number. Count what each building needs today for the network, CCTV aggregation and other systems, then add spare capacity for growth. Training material from a university network group suggests six single-mode cores as a minimum, with twelve if you can afford it."
  - q: "Why does CCTV matter in a backbone design?"
    a: "Camera streams from every building end up in one recording or analytics location, so the backbone carries a steady load all day. Size the links from the camera schedule, not from office network habits, and keep camera traffic on its own fibre pair or VLAN."
  - q: "What should be on the drawings before a contractor starts?"
    a: "The route between buildings, duct and manhole positions, core count and fibre type per link, the patch panel in each comms room, and the spare cores. A clear schedule lets the contractor price the same job as the designer drew."
---

A new plant or campus has six buildings. Each has its own comms room. The brief says "connect everything with fibre". Then the questions start. Single-mode or multimode? How many cores? What happens when a seventh building is added in three years?

This post is for architects, MEP consultants and contractors who draw the backbone. It covers fibre type, core counts, routes, and what to put on the drawings so the contractor prices the same job you designed.

## What a backbone is, and why CCTV changes the numbers

A backbone is the fibre that links the comms rooms. One room is the core, usually in the main building. Every other building gets its own run back to it. Corning's guidance on campus backbones says the TIA-568 standard calls for a hierarchical star layout, with each building linked back to the core instead of daisy-chained. [Corning campus backbone guide](https://www.corning.com/in-building-networks/worldwide/en/home/applications/local-area-networks/traditional-local-area-networks/campus-backbone.html) sets it out.

A star layout matters for CCTV. Camera streams run all day, in one direction, towards a recording or analytics location. One cut or one overloaded link in a chain would take down every building behind it. In a star, a fault affects one building.

## Single-mode or multimode between buildings

Single-mode fibre is the usual choice between buildings. Multimode is cheaper at the switch port in some cases but has a shorter reach, and the reach drops as speeds rise. An Ohio school design specification, for example, requires a single-mode backbone between all buildings on a campus. [Ohio OFCC optical fibre backbone specification](https://dam.assets.ohio.gov/image/upload/ofcc.ohio.gov/OSDM/Files/27_13_23-communications_optical_fiber_backbone_cabling.pdf) shows how a public client writes it.

For a campus, use this rule of thumb and then test it on your drawings:

| Link | Usual choice | Check |
|---|---|---|
| Building to building | Single-mode | Route length from the drawing, not a straight line |
| Floor to floor inside a building | Single-mode or multimode | Riser length and the switch optics chosen |
| Comms room to a distant gate or pole | Single-mode | Whether power is also needed there |

Do not mix types on one link. A contractor who finds two fibre types in the schedule may price the cheaper one and leave the designer to discover it at testing.

## Count the cores, then add spare

Core counts come from a list, not from a habit. For each building, write down what must travel on fibre:

- **Core network uplinks.** Usually a pair per link, often two links for a second path.
- **CCTV aggregation.** Camera switches in the building send streams to the recording location.
- **Other systems.** Access control controllers, fire alarm panels, BMS and Wi-Fi controllers may need their own fibre or a VLAN.
- **Spare cores.** Cores that are installed and terminated but not lit.

![Checklist: Count the cores, then add spare. Core network uplinks; CCTV aggregation; Other systems; Spare cores](/insights/figures/fibre-backbone-design-multi-building-campus-1.webp)

Training material from a university networking group, [NSRC campus network cabling](https://www.nsrc.org/workshops/2016/uoguam-cnd/raw-attachment/wiki/Agenda/1.5_Campus_Network_Cabling.pdf), suggests at least six single-mode cores from the core to each building, and twelve if the budget allows. Treat that as a starting point for a conversation with the client. A plant with heavy CCTV and several other systems will often need more than a teaching campus.

Spare cores are cheap at the time of installation and costly later. The cable, the trench and the contractor are already there. Pulling a second cable into a full duct, or digging again, costs far more than a larger first cable.

## Size the CCTV load from the camera schedule

Network people size a backbone from user counts. A CCTV system should be sized from the camera schedule. List the cameras in each building, their resolution and frame rate, and the retention the client wants. Our [CCTV storage calculator](/calculators/cctv-storage) turns that into storage, and our guide to [reducing CCTV bandwidth across sites](/insights/reduce-cctv-bandwidth-multiple-sites) explains where the load comes from.

Then ask where the streams are recorded. If every building records locally, the backbone carries little video. If all streams are recorded in the core room, each building's link carries the full load of its cameras all day. The answer changes the optics you choose, so settle it before the fibre schedule is issued.

## Routes, ducts and protection

A fibre schedule is only as good as the route. On the drawings:

1. Draw the route on the site plan, following roads and open ground, not the shortest line.
2. Mark duct banks, manholes and handholes, with spare ducts.
3. Keep two buildings from depending on one cut: where the site allows, give the critical buildings a second, physically separate route.
4. Show how the cable enters each building and reaches the comms room.
5. Note the crossings: roads, drains, rail lines and existing services.

Lightning and earthing deserve a line of their own. Where a metallic armour or strength member runs between buildings, the earthing approach must be agreed with the electrical designer. Do not leave it to the installer to decide on the day. Our related guide on [outdoor CCTV and network cabling corners](/insights/cctv-cabling-corner-cutting) lists what tends to be cut when a project runs short of money.

## Comms rooms: where the backbone ends

Every link ends in a rack. Show on the drawings the patch panel in each comms room, the space for the next panel, and the room's cooling and power. A backbone that arrives at a room too small for its racks is a design fault, not an installation fault. The [PoE switch budget guide](/insights/poe-switch-cctv-camera-power-budget) is a useful check for the switches that sit at the other end.

For more on how the whole network fits together, see our guide to [designing a CCTV network](/insights/how-to-design-cctv-network).

## What to put in the issue set

- A site plan with the fibre route and duct positions.
- A link schedule: from, to, fibre type, core count, spare cores, route length.
- A patch panel layout for each comms room.
- The test requirement, so the contractor knows what results to hand over.
- The assumptions, such as where CCTV is recorded and the retention period.

![Checklist: What to put in the issue set. A site plan with the fibre route and duct positions; A link schedule: from, to, fibre type, core count, spare cores, route length; A patch panel layout for each comms room; The test requirement, so the contractor knows what results to hand over; The](/insights/figures/fibre-backbone-design-multi-building-campus-2.webp)

## Where PGAK fits

PGAK's [ELV consulting service](/elv-consulting) designs CCTV, networking and structured cabling and fibre at concept and schematic stage, working from your PDF drawings. The [network and cabling design page](/elv-consulting/network-cabling-design) describes what that covers, and the [sample deliverables](/elv-consulting/sample-deliverables) show the kind of drawings and schedules handed over. Scope and fees are agreed after the drawings are seen.

## Frequently asked questions

### Should a campus fibre backbone be single-mode or multimode?

Single-mode is the usual choice between buildings because it is not limited by distance the way multimode is. Multimode can suit short runs inside one building. Confirm the choice against the distances on your own drawings and the specification your client follows.

### How many fibre cores should run to each building?

There is no single number. Count what each building needs today for the network, CCTV aggregation and other systems, then add spare capacity for growth. Training material from a university network group suggests six single-mode cores as a minimum, with twelve if you can afford it.

### Why does CCTV matter in a backbone design?

Camera streams from every building end up in one recording or analytics location, so the backbone carries a steady load all day. Size the links from the camera schedule, not from office network habits, and keep camera traffic on its own fibre pair or VLAN.

### What should be on the drawings before a contractor starts?

The route between buildings, duct and manhole positions, core count and fibre type per link, the patch panel in each comms room, and the spare cores. A clear schedule lets the contractor price the same job as the designer drew.

[Book a call about your ELV design](/elv-consulting#book-call).

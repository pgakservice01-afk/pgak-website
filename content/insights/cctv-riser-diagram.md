---
title: "CCTV riser diagram: how to draw the network for multi-floor sites"
metaTitle: "CCTV Riser Diagram for a Multi-Floor Building"
date: "2026-12-14"
category: "Camera Setup"
excerpt: "A CCTV riser diagram shows how camera networks join across floors. See what to draw, how to size each floor uplink and the riser, and a worked four-floor example."
metaDescription: "CCTV riser diagram explained: what to draw for a multi-floor building, how to size floor uplinks and the riser, with a worked four-floor bandwidth example."
readTime: 5
image: "/insights/covers/cctv-riser-diagram.webp"
imageCaption: "Illustrative image; not a customer site."
faqs:
  - q: "What is a CCTV riser diagram?"
    a: "It is a single-line drawing that shows how the CCTV network is joined from floor to floor. It marks the comms rooms, the switch on each floor, the vertical links between them and the recorder or core switch. It shows structure and capacity, not every camera."
  - q: "How is a riser diagram different from a CCTV wiring diagram?"
    a: "A wiring diagram follows each camera's cable to its switch port. A riser diagram steps back and shows only how the floors connect: switches, uplinks, the vertical route and the main equipment room. Most projects need both, and they share the same IDs."
  - q: "What should a CCTV riser diagram show?"
    a: "Show each comms room, the switch in it, the camera count per floor, the uplink type and speed, the riser route, the core switch and recorder, and the backup power for the network gear. Number every link so it matches the cable schedule and the test record."
  - q: "How fast should the uplink from each floor be?"
    a: "Add up the stream bitrates of every camera on that floor and add spare capacity. In the worked example here, 24 cameras at an assumed 4 Mbps with 1.3 times headroom need about 125 Mbps, so a gigabit uplink has room. Use your own bitrates, not the example's."
---

An architect sends a five-storey plan with camera symbols on every floor. The contractor asks one question: how do the floors connect? Nobody has drawn it. So the network contractor guesses at the switch locations, and the cable contractor guesses at the route.

A CCTV riser diagram answers that one question on a single sheet. This post is for architects, MEP consultants and contractors. It shows what the diagram holds, how to size the links on it, and a worked four-floor example.

## What a riser diagram is

The word "riser" comes from the vertical shaft that carries services between floors. A CCTV riser diagram is a single-line drawing of that shaft and the rooms joined to it. Each floor is a horizontal band. Each comms room is a box. Each link is a line.

It does not draw cameras one by one. That is the job of the [camera wiring diagram](/insights/cctv-camera-wiring-diagram). The riser diagram shows only the structure above the camera: floor switches, uplinks, the vertical route, and the main equipment room.

## What goes on the sheet

Draw these items, from bottom to top or from the main equipment room outward:

1. The main equipment room, with the core switch and the recorder or server.
2. Each floor's comms room, with its switch or switches.
3. The vertical route: shaft, conduit or tray, and which cables share it.
4. Every uplink, with type (fibre or copper) and speed.
5. The camera count served by each floor switch.
6. Backup power for the switches and the recorder.

Each box and line carries an ID. Use the same IDs as the camera schedule and the cable schedule, so a fault can be traced from the screen to the cable.

## A riser schedule beside the drawing

A table next to the drawing keeps it readable. This one is for an illustrative four-floor office. The numbers are assumptions for the example, not a real project.

| Link | From | To | Cameras served | Medium | Planned speed |
| --- | --- | --- | --- | --- | --- |
| R1 | Floor 1 switch | Core switch, ground floor | 24 | Fibre | 1 Gbps |
| R2 | Floor 2 switch | Core switch, ground floor | 24 | Fibre | 1 Gbps |
| R3 | Floor 3 switch | Core switch, ground floor | 24 | Fibre | 1 Gbps |
| R4 | Floor 4 switch | Core switch, ground floor | 24 | Fibre | 1 Gbps |
| C1 | Core switch | Recorder | 96 | Fibre or short copper | 10 Gbps |

Giving each floor its own home run to the core is one layout. Another chains the floors together. A chain saves fibre but one broken link can take down every floor above it, so say which you chose and why.

## Size each uplink with the same arithmetic

Use the [bandwidth and cloud transfer calculator](/calculators/bandwidth-and-cloud-cost) for the arithmetic. The inputs below are assumptions: replace the bitrate with the stream setting you will actually use.

| Input | Value used |
| --- | --- |
| Cameras per floor | 24 |
| Bitrate per camera | 4 Mbps (assumed) |
| Traffic per floor | 24 x 4 = 96 Mbps |
| Headroom factor | 1.3 (assumed spare capacity) |
| Uplink to provide, per floor | 96 x 1.3 = 124.8 Mbps |
| Traffic at the core, all floors | 96 cameras x 4 = 384 Mbps |
| Core to recorder, with headroom | 384 x 1.3 = 499.2 Mbps |

A gigabit uplink per floor has room for 124.8 Mbps. A 100 Mbps link does not. The core-to-recorder link carries all four floors, so size it against 499.2 Mbps and check the recorder's own intake limit too.

## What the riser forces you to decide

Drawing the riser early settles questions that are expensive later:

- **Where each comms room sits.** Stack them vertically if possible. A room that moves between floors adds a horizontal run.
- **Which cables share the shaft.** CCTV, data and power need separate containment or defined separation. Ask the electrical designer.
- **Fibre or copper for the backbone.** Copper has length limits; fibre needs matching optics at both ends. Our post on [structured cabling for CCTV design](/insights/structured-cabling-for-cctv-design) covers the cable choices.
- **Power for the switches.** A floor switch that feeds PoE cameras has its own power budget; the [PoE switch power budget guide](/insights/poe-switch-cctv-camera-power-budget) explains how to check it.
- **Backup power.** Decide which network devices must stay up, and for how long.

## Where the riser diagram comes from

It is built from the camera schedule, the building plan and the comms room layout. Our [network and cabling design](/elv-consulting/network-cabling-design) page describes what we hand over for new buildings, and the [sample deliverables](/elv-consulting/sample-deliverables) show a made-up building's camera schedule. The sample is not a client project, and it does not include a riser diagram.

## What a riser diagram does not settle

It does not prove coverage. A separate coverage check does that. It does not replace the cable test record at handover. It does not choose products, so keep it generic until the equipment is approved, then update it. If your building needs this drawing, see our [ELV consulting](/elv-consulting) page.

## Frequently asked questions

### What is a CCTV riser diagram?

It is a single-line drawing that shows how the CCTV network is joined from floor to floor. It marks the comms rooms, the switch on each floor, the vertical links between them and the recorder or core switch. It shows structure and capacity, not every camera.

### How is a riser diagram different from a CCTV wiring diagram?

A wiring diagram follows each camera's cable to its switch port. A riser diagram steps back and shows only how the floors connect: switches, uplinks, the vertical route and the main equipment room. Most projects need both, and they share the same IDs.

### What should a CCTV riser diagram show?

Show each comms room, the switch in it, the camera count per floor, the uplink type and speed, the riser route, the core switch and recorder, and the backup power for the network gear. Number every link so it matches the cable schedule and the test record.

### How fast should the uplink from each floor be?

Add up the stream bitrates of every camera on that floor and add spare capacity. In the worked example here, 24 cameras at an assumed 4 Mbps with 1.3 times headroom need about 125 Mbps, so a gigabit uplink has room. Use your own bitrates, not the example's.

[Book a call about your ELV design](/elv-consulting#book-call).

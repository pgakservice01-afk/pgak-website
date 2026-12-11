---
title: "CCTV camera wiring diagram: power, video and network runs"
metaTitle: "CCTV Camera Wiring Diagram: Power, Video, Network"
date: "2026-12-11"
category: "Camera Setup"
excerpt: "A CCTV wiring diagram has three jobs: power, video and network. See how each run is drawn for PoE and coax cameras, with a worked uplink and power example."
metaDescription: "CCTV camera wiring diagram explained: how power, video and network runs are drawn for PoE IP and coax cameras, with a worked uplink and power example."
readTime: 5
image: "/insights/covers/cctv-camera-wiring-diagram.webp"
imageCaption: "Illustrative image; not a customer site."
faqs:
  - q: "What does a CCTV camera wiring diagram show?"
    a: "It shows every cable between the cameras, the switch or recorder, the power source and the network. Each run carries a label that matches the camera schedule, so a contractor can pull cable and a technician can later trace a fault from the camera to its port."
  - q: "How is a PoE camera wired?"
    a: "One network cable runs from the camera to a PoE switch. The same cable carries power and video data. The switch then connects by an uplink to the recorder or network. The diagram shows the cable, the switch port and the uplink, but no separate power point at the camera."
  - q: "How is a coax CCTV camera wired?"
    a: "An analogue or HD-over-coax camera needs a coax cable for video and a separate power cable, often a siamese cable that holds both. The video end goes to a recorder input and the power end goes to a power supply sized for all the cameras on it."
  - q: "What should be labelled on a CCTV wiring diagram?"
    a: "Label each camera ID, cable type, route, run length, the outlet or port it ends on, and the power source. Use the same IDs as the camera schedule. Add the switch uplink speed and the rack where the switch sits."
---

A client asks for a "wiring diagram" for the CCTV. You open the plan and find camera symbols, but no cables. The electrician wants to know where power comes from. The network contractor wants port counts. Nobody has drawn the runs.

A CCTV wiring diagram answers those questions on one sheet. This post is for architects, MEP consultants and contractors. It shows what the diagram holds, how the three kinds of run differ, and a worked example you can adapt.

## The three runs a diagram must show

Every camera needs three things: power, a path for video, and a place on the network or recorder. How many cables carry them depends on the camera type.

| Camera type | Power | Video | Cables to draw per camera |
| --- | --- | --- | --- |
| IP camera on PoE | Same network cable, from the switch | Same network cable | One twisted-pair cable to a PoE switch port |
| IP camera, no PoE | Separate adapter or power point | Network cable | One network cable plus a power feed |
| Coax camera (analogue or HD-over-coax) | Separate power cable or one siamese cable | Coax to a recorder input | One siamese cable, or coax plus power |

The table is our own summary of how these camera types are normally wired. Always check the maker's manual for the model you are using. Some makers wire the same function differently.

The PoE case needs the fewest cables, which is why new building designs mostly use it. Our post on [structured cabling for CCTV design](/insights/structured-cabling-for-cctv-design) explains how those cables are planned as part of the building.

## How the diagram reads, left to right

A clear diagram reads in one direction. Cameras on the left, then the cable run, then the outlet or patch panel, then the switch, then the uplink to the recorder or network.

```
Camera C-07 --(Cat6, 48 m, TR-2)--> Outlet F2-23
Outlet F2-23 --(patch lead)-------> Patch panel PP-2, port 23
PP-2 port 23 --(patch lead)-------> PoE switch SW-2, port 23
SW-2 uplink  --(fibre, 2 cores)---> Core switch, then NVR
UPS --------------------------------> SW-2, NVR, core switch
```

Each line has a label. The camera ID matches the camera schedule. The run length is measured along the route, not in a straight line. The outlet and port numbers match the patch panel.

With these labels, anyone can trace a fault. A camera that goes dark on floor two leads straight to outlet F2-23, patch panel port 23 and switch port 23.

## Draw power as its own line

On a PoE system, power rides on the data cable, so it is easy to forget it. Draw it anyway. The power source is the switch, and the switch needs its own supply and a UPS.

Here is a worked example. It uses assumed numbers, so replace them with the values from your equipment labels.

- One floor has 24 PoE cameras.
- Assume each camera draws up to 8 W at its input. Use the wattage on your camera's label.
- 24 cameras at 8 W is 192 W for the cameras alone. The switch needs a PoE budget above that figure, and the budget must also cover cable losses.

Our [PoE switch power budget guide](/insights/poe-switch-cctv-camera-power-budget) shows how to work this out and why the budget, not the port count, is the limit. On the diagram, write the budget next to the switch, for example "SW-2: PoE budget 240 W, load 192 W".

For coax cameras, draw each power supply, the cameras it feeds, and the cable that links them. Voltage drop on long low-voltage runs is a design check. Follow the camera maker's guidance for cable size and run length.

## Draw the uplink as a number

The cable from the switch to the recorder is the run people forget. If it is too slow, every camera on that switch suffers together.

Use the same arithmetic as our [bandwidth and cloud transfer calculator](/calculators/bandwidth-and-cloud-cost). Add the camera bitrates, then add headroom.

| Input | Value used |
| --- | --- |
| Cameras on the switch | 24 |
| Bitrate per camera | 4 Mbps (assumed; use the stream setting) |
| Total traffic | 24 x 4 = 96 Mbps |
| Headroom factor | 1.3 (spare capacity, assumed) |
| Link to provide | 96 x 1.3 = 124.8 Mbps |

A gigabit uplink carries that with room to spare. A 100 Mbps link would not. Write the uplink speed on the diagram, because a switch that has gigabit ports on paper but is linked at 100 Mbps by a cheap patch lead is a common fault. Our [storage and retention calculator](/calculators/cctv-storage) uses the same camera count and bitrate to size the recorder disks.

## Keep the length limit on the drawing

Twisted-pair Ethernet is normally designed to a 100 m channel. [Trade guidance on the 100 m limit](https://www.cablinginstall.com/cable/article/14281909/going-the-distance-what-you-need-to-know-about-breaking-the-100meter-distance-limitation) explains why designers keep inside it. Put the route length on every run. A camera near the limit should be moved to a closer room, fed from a switch nearer to it, or linked by fibre.

## Where the diagram comes from

The diagram is built from the camera schedule, the building plan and the comms room layout. Our [sample deliverables](/elv-consulting/sample-deliverables) show a camera schedule with positions and view directions, which is the starting point for cabling. The [network and cabling design](/elv-consulting/network-cabling-design) page describes what we hand over. The sample is a made-up building, not a client project, and it does not include a wiring diagram.

## What a wiring diagram does not settle

It does not prove that coverage is right. That needs a separate coverage check. It does not replace the cable test record at handover. It also does not choose products. Keep the diagram generic until the equipment is approved, then update it.

## Frequently asked questions

### What does a CCTV camera wiring diagram show?

It shows every cable between the cameras, the switch or recorder, the power source and the network. Each run carries a label that matches the camera schedule, so a contractor can pull cable and a technician can later trace a fault from the camera to its port.

### How is a PoE camera wired?

One network cable runs from the camera to a PoE switch. The same cable carries power and video data. The switch then connects by an uplink to the recorder or network. The diagram shows the cable, the switch port and the uplink, but no separate power point at the camera.

### How is a coax CCTV camera wired?

An analogue or HD-over-coax camera needs a coax cable for video and a separate power cable, often a siamese cable that holds both. The video end goes to a recorder input and the power end goes to a power supply sized for all the cameras on it.

### What should be labelled on a CCTV wiring diagram?

Label each camera ID, cable type, route, run length, the outlet or port it ends on, and the power source. Use the same IDs as the camera schedule. Add the switch uplink speed and the rack where the switch sits.

[Book a call about your ELV design](/elv-consulting#book-call).

---
title: "CCTV camera wiring diagram: power, video and network runs"
metaTitle: "CCTV Camera Wiring Diagram: Power, Video, Network"
date: "2026-12-11"
updated: "2027-01-01"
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
    a: "A conventional coax camera uses coax for video plus a separate power feed, sometimes bundled as siamese cable. A supported Power over Coax (PoC) camera and recorder may share one coax cable for both; verify the exact equipment and power limits before connecting them."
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
| Conventional coax camera | Separate power feed, optionally bundled as siamese cable | Coax to a recorder input | Coax plus power; compatible PoC systems are a model-specific exception |

The table summarizes common arrangements, not every model. Check the exact equipment manuals. For example, [Hikvision's recorder manual describes model-specific PoC requirements](https://assets.hikvision.com/prd/public/all/doc/m000060307/UD32924B-A_Baseline_Digital-Video-Recorder_User-Manual_V4.73.000_20250324.pdf#page=53); this does not establish compatibility for an arbitrary camera or recorder.

PoE combines camera power and data on one supported copper link. Confirm the proposed switch or midspan, camera power class and full cable path. Our post on [structured cabling for CCTV design](/insights/structured-cabling-for-cctv-design) explains how those cables are planned as part of the building.

## How the diagram reads, left to right

A clear diagram reads in one direction. Cameras on the left, then the cable run, then the outlet or patch panel, then the switch, then the uplink to the recorder or network.

```
Camera C-07 --(equipment cord)--------> Outlet F2-23
Outlet F2-23 --(Cat6 fixed link, 48 m)--> Patch panel PP-2, port 23
PP-2 port 23 --(patch cord)------------> PoE switch SW-2, port 23
SW-2 uplink --(matched optics/fibre)---> Core switch, then NVR
Backup supply sized for the load ------> SW-2, NVR, required network devices
```

Each line has a label. In this illustrative outlet-and-panel arrangement, 48 m describes the fixed link; equipment and patch cords add to the complete channel. Measure along the actual route. The camera, outlet and port IDs must match the schedule. Other termination arrangements need their own drawing and test model.

With these labels, anyone can trace a fault. A camera that goes dark on floor two leads straight to outlet F2-23, patch panel port 23 and switch port 23.

## Draw power as its own line

On a PoE system, draw the power source as well as the data path. This example uses a PoE switch; other designs may use a midspan or supported recorder port. If continuity during an outage is required, size backup power for every required device and the intended duration.

Here is a worked example. It uses assumed numbers, so replace them with the values from your equipment labels.

- One floor has 24 PoE cameras.
- Assume each camera draws up to 8 W at its input. Use the wattage on your camera's label.
- 24 cameras at 8 W is 192 W for the cameras alone. The switch needs a PoE budget above that figure, and the budget must also cover cable losses.

Our [PoE switch power budget guide](/insights/poe-switch-cctv-camera-power-budget) explains the next checks. Verify each port's supported PoE class, the switch's allocation method, cable losses and total available budget. A nominal 240 W budget is not approved by the 192 W camera-only sum; record the validated allocation beside SW-2. [Axis describes camera demand and cable-loss allowances](https://whitepapers.axis.com/en-us/typical-and-maximum-power-consumption-in-axis-cameras).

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

A correctly operating gigabit uplink can accommodate this illustrative traffic calculation; a 100 Mbps link cannot meet the 124.8 Mbps design figure. Verify negotiated speed, other traffic, switch and recorder capacity, and peak stream demand. Cable quality, terminations and port configuration need checking if the link negotiates below the intended speed. Our [storage and retention calculator](/calculators/cctv-storage) uses the same camera count and bitrate to size the recorder disks.

## Keep the length limit on the drawing

For the usual structured copper link, allow for the complete channel, including cords, as well as the fixed cabling. [Fluke explains the channel and permanent-link distinction](https://jp.flukenetworks.com/blog/cabling-chronicles/dumb-thing-1-specifying-channel-testing-when-installing-permanent-links). Check the applicable cable/application limits and test record. Where copper cannot meet them, assess a nearer powered switch or a designed fibre link; fibre also needs compatible optics and power at the remote equipment.

## Where the diagram comes from

The diagram is built from the camera schedule, the building plan and the comms room layout. Our [sample deliverables](/elv-consulting/sample-deliverables) show a camera schedule with positions and view directions, which is the starting point for cabling. The [network and cabling design](/elv-consulting/network-cabling-design) page describes what we hand over. The sample is a made-up building, not a client project, and it does not include a wiring diagram.

## Record an intermittent camera fault at handover

Use the drawing as an index to the evidence, not as a diagnosis. In the illustrative run above, label the camera C-07, outlet F2-23, panel PP-2/23, switch SW-2/23 and the recorder channel. Confirm those identifiers against the as-built schedule before asking a technician to investigate.

| Observation | Evidence to request | Review owner |
| --- | --- | --- |
| Live view and recording both disappear | Time and time zone, device and switch events, port mapping and power allocation | Network or power technician |
| Live view works but the recording is missing | Recorder channel mapping, recording schedule and relevant logs | Recorder administrator |
| Several views disappear together | Shared switch and uplink identifiers and timestamped events | Network technician |

Record the observation window, who reviewed it, and the next check. A normal status at one moment does not establish that an intermittent fault is resolved. Check exact switch and camera documentation for power limits; do not infer a failed camera from a single alarm. Electrical work and configuration changes belong to authorised technicians under site procedures.

For a scoped review of existing camera views and infrastructure, [request an assessment](/free-audit). Share redacted records only through an approved channel.

## What a wiring diagram does not settle

It does not prove that coverage is right. That needs a separate coverage check. It does not replace the cable test record at handover. It also does not choose products. Keep the diagram generic until the equipment is approved, then update it.

## Frequently asked questions

### What does a CCTV camera wiring diagram show?

It shows every cable between the cameras, the switch or recorder, the power source and the network. Each run carries a label that matches the camera schedule, so a contractor can pull cable and a technician can later trace a fault from the camera to its port.

### How is a PoE camera wired?

One network cable runs from the camera to a PoE switch. The same cable carries power and video data. The switch then connects by an uplink to the recorder or network. The diagram shows the cable, the switch port and the uplink, but no separate power point at the camera.

### How is a coax CCTV camera wired?

A conventional coax camera uses coax for video plus a separate power feed, sometimes bundled as siamese cable. A supported Power over Coax (PoC) camera and recorder may share one coax cable for both; verify the exact equipment and power limits before connecting them.

### What should be labelled on a CCTV wiring diagram?

Label each camera ID, cable type, route, run length, the outlet or port it ends on, and the power source. Use the same IDs as the camera schedule. Add the switch uplink speed and the rack where the switch sits.

[Book a call about your ELV design](/elv-consulting#book-call).

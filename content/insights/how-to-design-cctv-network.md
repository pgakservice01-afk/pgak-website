---
title: "How to design a CCTV network: switches, uplinks and bandwidth"
metaTitle: "How to Design a CCTV Network: Switches and Bandwidth"
date: "2026-12-16"
category: "Camera Setup"
excerpt: "A CCTV network is designed from the camera list outward. See how to group cameras on switches, size uplinks and recorder links, and keep video apart from office traffic."
metaDescription: "How to design a CCTV network for a new building: group cameras on PoE switches, size uplinks and the recorder link, keep video apart. Worked example."
readTime: 5
image: "/insights/covers/how-to-design-cctv-network.webp"
imageCaption: "Illustrative image; not a customer site."
faqs:
  - q: "How do I design a CCTV network for a new building?"
    a: "Start with the camera list and the stream bitrate of each camera. Group cameras by area on PoE switches, add up the traffic each switch sends upward, size each uplink with spare capacity, then check the link into the recorder. Keep video on its own network segment."
  - q: "How many cameras should one switch carry?"
    a: "Count the ports you need, add about a fifth as spare, and check the switch's PoE power budget as well as its port count. The power budget often runs out before the ports do. Also check the total traffic the switch sends on its uplink."
  - q: "Should CCTV share a network with office computers?"
    a: "It is better to keep CCTV on its own VLAN or its own switches. Video is steady, heavy traffic, and a camera network exposed to office devices is harder to secure. The separation must be drawn in the design so the network contractor builds it that way."
  - q: "How do I size the link into the recorder?"
    a: "Add the bitrates of every camera that records to that recorder, then add spare capacity. In the worked example, 40 cameras at an assumed 4 Mbps with 1.3 times headroom need about 208 Mbps, which a gigabit link carries. Also check the recorder's own intake limit."
---

A new building has a camera schedule with 40 cameras on it. The question from the network contractor is simple: which cameras go on which switch, and how fast must the links be? If nobody answers, the contractor guesses. The guess is often a single cheap switch in a corner and an uplink that was never calculated.

This post is for architects, MEP consultants and contractors. It walks through the design in the order you should do it: cameras first, then switches, then uplinks, then the recorder.

## Start from the camera list, not the switch

A network is sized by what it carries. Before choosing a single switch, you need three things for each camera:

1. Where it is: floor, area and cable route.
2. The stream bitrate it will record at.
3. Whether it is a PoE device and how much power it draws.

Take the bitrate from the camera's datasheet and the recording setting you plan to use. A camera set to a higher resolution or frame rate sends more. Do not copy a number from another project. If the camera list is not final, say so on the drawing and mark the bitrate as an assumption.

## Group cameras by area

Group cameras so that a switch serves a defined area, usually one floor or one wing. This keeps cable runs short and keeps a fault local. Our [CCTV camera wiring diagram](/insights/cctv-camera-wiring-diagram) post shows how each camera is traced to its port.

Rules of thumb for each switch:

- Count the ports you need and add about a fifth as spare.
- Check the PoE power budget, not only the port count. The [PoE switch power budget guide](/insights/poe-switch-cctv-camera-power-budget) shows how to add up camera draw.
- Keep cable runs within the length limit for copper. See [CCTV camera cable length limits](/insights/cctv-camera-cable-length-limits).
- Put the switch in a comms room with power, cooling and access, not in a ceiling void.

## Size every link with the same arithmetic

For each link, add the bitrates of the cameras behind it, then multiply by a headroom factor. You choose the factor and write it on the drawing. The [bandwidth and cloud transfer calculator](/calculators/bandwidth-and-cloud-cost) does the same sum and shows headroom separately from the actual traffic. The figures below are assumptions for an illustrative office, not a real project.

| Item | Value used |
| --- | --- |
| Cameras in total | 40 |
| Bitrate per camera | 4 Mbps (assumed) |
| Switches | 4, each serving 10 cameras |
| Traffic per switch | 10 x 4 = 40 Mbps |
| Headroom factor | 1.3 (assumed) |
| Uplink to provide per switch | 40 x 1.3 = 52 Mbps |
| Traffic at the core | 40 x 4 = 160 Mbps |
| Link into the recorder, with headroom | 160 x 1.3 = 208 Mbps |

A 100 Mbps uplink would carry 52 Mbps on paper, but it leaves little room for a camera switched to a higher setting later. A gigabit uplink has plenty. The link into the recorder carries everything, so size it against 208 Mbps, and check the recorder's own intake limit on its datasheet.

## Keep video on its own segment

Video is steady, heavy traffic. Put it on its own VLAN or on dedicated switches, and draw that boundary. Reasons to separate it:

- Office traffic should not slow recording.
- Cameras should not be reachable from ordinary office devices.
- A fault on one network is easier to find when the networks are not mixed.

Say who manages the boundary. A drawing that shows "VLAN 20 for CCTV" but does not name the switch that enforces it leaves a gap.

## Choose the topology on the drawing

The simplest layout gives each floor switch its own link to the core switch. A daisy chain saves fibre, but one broken link can cut off every switch behind it. Write which you chose and why. For multi-floor buildings, our [CCTV riser diagram](/insights/cctv-riser-diagram) post shows how to draw it.

## Do not forget storage and power

The network design should hand two numbers to other trades. Storage: how many days of footage the recorder must hold, which you can check with the [CCTV storage calculator](/calculators/cctv-storage). Power: which switches and the recorder need backup, and for how long. If a power cut takes the network down, the cameras stop recording even if the recorder has its own supply.

## What this design does not settle

It does not prove coverage or image detail. That needs a camera layout check. It does not choose products, so keep it generic until the equipment is approved. And the example numbers are assumptions: replace them with your own camera list and settings.

For new buildings, our [network and cabling design](/elv-consulting/network-cabling-design) page describes what we prepare, and the [CCTV design](/elv-consulting/cctv-design) page covers the camera layout side. The [sample deliverables](/elv-consulting/sample-deliverables) show a made-up building, not a client project.

## Frequently asked questions

### How do I design a CCTV network for a new building?

Start with the camera list and the stream bitrate of each camera. Group cameras by area on PoE switches, add up the traffic each switch sends upward, size each uplink with spare capacity, then check the link into the recorder. Keep video on its own network segment.

### How many cameras should one switch carry?

Count the ports you need, add about a fifth as spare, and check the switch's PoE power budget as well as its port count. The power budget often runs out before the ports do. Also check the total traffic the switch sends on its uplink.

### Should CCTV share a network with office computers?

It is better to keep CCTV on its own VLAN or its own switches. Video is steady, heavy traffic, and a camera network exposed to office devices is harder to secure. The separation must be drawn in the design so the network contractor builds it that way.

### How do I size the link into the recorder?

Add the bitrates of every camera that records to that recorder, then add spare capacity. In the worked example, 40 cameras at an assumed 4 Mbps with 1.3 times headroom need about 208 Mbps, which a gigabit link carries. Also check the recorder's own intake limit.

[Book a call about your ELV design](/elv-consulting#book-call).

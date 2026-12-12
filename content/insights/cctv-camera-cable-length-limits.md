---
title: "How long can a CCTV camera cable be? Limits by cable type"
metaTitle: "CCTV Camera Cable Length: Limits by Cable Type"
date: "2026-12-11"
category: "Camera Setup"
excerpt: "How long can a CCTV cable be? Ethernet is designed to 100 m, coax and power cables follow other rules. See the limits by cable type and what to do beyond them."
metaDescription: "CCTV cable length: the 100 m Ethernet limit, how coax and low-voltage power runs differ, how to measure a run, and what to do if a camera is too far."
readTime: 5
image: "/insights/covers/cctv-camera-cable-length-limits.webp"
imageCaption: "Illustrative image; not a customer site."
faqs:
  - q: "How long can an Ethernet cable be for a CCTV camera?"
    a: "Twisted-pair Ethernet is normally designed to a 100 m channel, including the patch cords at both ends, so the fixed cable is usually kept near 90 m. PoE cameras follow the same limit. Beyond it, use a switch part-way, a fibre link or a maker-approved extender."
  - q: "How long can a coax CCTV cable be?"
    a: "There is no single figure. The limit depends on the cable, the video format and the camera and recorder. Makers publish distances for each format, and some sources disagree, so use the datasheet for your equipment rather than a general number."
  - q: "How do I measure a CCTV cable run?"
    a: "Measure along the route the cable will take: up the wall, along the tray, around corners and down to the camera, then add slack at both ends. A camera that looks 60 m away on the plan can need much more cable on the route."
  - q: "What can I do if a camera is too far for the cable?"
    a: "Consider a nearer powered switch, a designed fibre link, a supported extender or a different camera position. Verify the new path's data rate, distance, power and test results. Fibre needs suitable optics and remote power; extender compatibility alone does not establish performance."
---

You have marked a camera at the far corner of a shop, a yard or a house. The installer says the cable is "too long". Or the cable is already cut, and the picture drops out every few hours.

Cable length, termination quality, power delivery and network configuration are among the checks when a camera works on the bench but fails after installation. This post gives the limits by cable type, how to measure a run, and what to do when a camera is out of reach.

## There is no single limit

The answer depends on what the cable carries. A network cable, a coax cable and a power cable each fail in a different way.

| Cable type | Usual design limit | What happens beyond it |
| --- | --- | --- |
| Twisted-pair Ethernet (network or PoE camera) | 100 m channel including both patch cords | Link drops or the camera loses power |
| Coax for analogue or HD-over-coax | Depends on cable and video format | Picture gets noisy, dim or lost |
| Low-voltage power cable (12 V camera) | Depends on cable size and the camera's current | Voltage drops and the camera restarts at night |
| Fibre | Set by the selected optics, fibre type, link loss and application | Excess loss or an incompatible optical pair can prevent a reliable link |

The table is our own summary. The numbers that matter are on the camera and cable datasheets, so check them before you buy cable.

## The 100 m Ethernet rule

Network cameras, including PoE cameras, normally use twisted-pair cable. The design basis is a 100 m channel. That length includes the patch cords at each end, so the fixed cable is usually kept near 90 m. [Fluke explains fixed-link and complete-channel limits](https://jp.flukenetworks.com/blog/cabling-chronicles/dumb-thing-1-specifying-channel-testing-when-installing-permanent-links). Cable type, cord construction, temperature and the intended application still need checking.

Our post on [structured cabling for CCTV](/insights/structured-cabling-for-cctv-design) shows how the limit is handled on building drawings. Measure the complete copper link to the next active Ethernet device, not the camera's straight-line distance to a recorder elsewhere on the network. A remote recorder may sit beyond switches or fibre links.

## Coax: use the datasheet

Analogue and HD-over-coax cameras send video over coax. Published distances vary by cable, video format and maker, and the sources disagree. Use the figures from your camera and recorder datasheets, and choose good-quality cable. Cheap cable loses signal sooner than the stated distance suggests.

## Low-voltage power drops voltage

Long low-voltage runs lose voltage under load. A camera with infrared illumination may draw more power when it activates; insufficient voltage at the camera can cause instability or restarts. Check the model's input range, peak load, conductor resistance and the voltage actually delivered before attributing a night fault to cable length.

To avoid it, use a thicker cable for the power run, a power supply near the camera, or a PoE camera where the switch does the powering. Follow the maker's guidance on cable size for the run you plan.

## Measure the route, not the straight line

Installers measure the plan. The cable follows the building. Here is an example of how a "60 m" camera becomes a longer run.

| Part of the run | Length (m) |
| --- | --- |
| Straight line on the plan | 60 |
| Up the wall to the ceiling | 3 |
| Detour along the tray around a column | 14 |
| Down to the camera | 3 |
| Slack at both ends | 4 |
| Total cable needed | 84 |

The example is an assumption, not a measurement from a client site. It shows why you should walk the route and add the slack before you place the order. At 84 m the run is inside a 90 m limit, but only just. A 10 m surprise would push it out.

## What to do when a camera is too far

- Move the switch or the power point closer to the camera. For several far cameras, a small switch in a nearer room often works.
- Design a fibre link with compatible transceivers, fibre type, connectors and optical loss budget. Provide power and suitable backup for the remote converter/switch and camera; a standard optical data link does not power them. [Cisco optical specifications illustrate these equipment-specific limits](https://www.cisco.com/en/US/docs/routers/10000/10008/install_and_upgrade/line_card_installation/guide/10l1gehh.pdf).
- Evaluate a maker-supported extender for the exact link. Check usable data rate, permitted distances and cascades, and the power available at the camera under its worst-case load.
- Move the camera to a position that still shows the area you need.

Do not stretch the cable past the limit and hope. The failure may appear only at night, in heat, or after a month.

## Test the run, not only the picture

A live picture on a monitor shows that the camera worked at that moment. It does not show that the run is sound. Ask the installer to test each run and to give you the result, and keep a note of each cable's length. When a camera later goes offline, that note tells you where to look. Our guide on [how to know when a camera stops recording](/insights/cctv-camera-offline-how-to-know) covers the next steps.

For a building design, our [network and cabling design](/elv-consulting/network-cabling-design) page describes how run lengths are set before cable is pulled.

## Frequently asked questions

### How long can an Ethernet cable be for a CCTV camera?

Twisted-pair Ethernet is normally designed to a 100 m channel, including the patch cords at both ends, so the fixed cable is usually kept near 90 m. PoE cameras follow the same limit. Beyond it, use a switch part-way, a fibre link or a maker-approved extender.

### How long can a coax CCTV cable be?

There is no single figure. The limit depends on the cable, the video format and the camera and recorder. Makers publish distances for each format, and some sources disagree, so use the datasheet for your equipment rather than a general number.

### How do I measure a CCTV cable run?

Measure along the route the cable will take: up the wall, along the tray, around corners and down to the camera, then add slack at both ends. A camera that looks 60 m away on the plan can need much more cable on the route.

### What can I do if a camera is too far for the cable?

Consider a nearer powered switch, a designed fibre link, a supported extender or a different camera position. Verify the new path's data rate, distance, power and test results. Fibre needs suitable optics and remote power; extender compatibility alone does not establish performance.

[Ask for a free feasibility check](#dealer).

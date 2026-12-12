---
title: "Power supply for CCTV cameras: adapter, central box or PoE"
metaTitle: "Power Supply for CCTV Cameras: Adapter, Box or PoE"
date: "2026-12-12"
category: "Camera Setup"
excerpt: "Pick the right power for each CCTV camera: a 12 V adapter, a central power supply box or PoE. See how each one fails and what the running cost looks like."
metaDescription: "Power supply for CCTV cameras compared: 12 V adapters, a central supply box and PoE. How each fails, how to size it, and a worked running-cost example."
readTime: 5
image: "/insights/covers/power-supply-for-cctv-cameras.webp"
imageCaption: "Illustrative image; not a customer site."
faqs:
  - q: "Which power supply is best for CCTV cameras?"
    a: "PoE is usually the simplest for network cameras, because one cable carries power and video. A central 12 V supply box suits analogue or HD-over-coax cameras in one place. Plug-in adapters suit one or two cameras near a socket. Match the camera's datasheet."
  - q: "Can I use one adapter for several CCTV cameras?"
    a: "Only with a supply rated for the total current of all the cameras, plus margin, and with a splitter or distribution box that gives each camera its own fuse or protection. A single failed adapter then switches off every camera on it."
  - q: "Why does my CCTV camera restart at night?"
    a: "At night the infrared lights draw more current. If the supply is too small or the cable is long and thin, the voltage at the camera falls and it restarts. Check the supply rating, the cable size and the voltage measured at the camera."
  - q: "How much electricity does a CCTV camera use?"
    a: "Multiply the camera's watts by the hours it runs, divide by 1000, and multiply by your tariff. Read the watts from the datasheet. Cameras with infrared lights draw more at night, so use the maximum figure when you plan the supply."
---

A camera that loses power records nothing. Most "camera offline" calls are not a faulty camera. They are a power problem: an adapter that was too small, a loose plug, or a cable that drops too much voltage.

This post compares the three ways to power CCTV cameras, shows how each one fails, and gives a worked running-cost example you can repeat with your own numbers.

## The three ways to power a camera

| Method | How it works | Best for | How it fails |
| --- | --- | --- | --- |
| Plug-in 12 V adapter | One adapter per camera, plugged into a nearby socket | One or two cameras near mains sockets | A loose plug or a cheap adapter takes one camera offline |
| Central power supply box | One supply with fused outputs, cables run to each camera | Analogue or HD-over-coax cameras on one recorder | A failed supply, or a long thin cable, affects several cameras |
| PoE (Power over Ethernet) | A PoE switch or recorder sends power over the network cable | Network cameras | A switch fault or an over-long run takes cameras offline |

The table is our own summary of how these systems usually behave. Your camera datasheet decides which method it accepts, so read it first.

## Plug-in adapters: simple, but many failure points

An adapter works well when a camera sits near a socket, as at a shop counter or a house gate. Each camera has its own adapter, so one fault stays with one camera.

The cost is the number of small parts. Each adapter, plug and socket can fail, and each one needs a power point. In a shop with six cameras you may have six adapters hanging from the ceiling. Join points outdoors are a common weak spot, so keep them out of rain and dust, and use the rating on the camera's label.

## Central supply box: one place to maintain

A central box feeds all cameras from a single place, usually beside the recorder. Each output has its own fuse. When one camera has a short circuit, its fuse trips and the others keep running.

Size it from the datasheet. Add up the current each camera needs at its maximum, because infrared cameras draw more at night. Choose a supply rated above that total, with margin as the maker advises. Our worked example is below.

| Item | Value (assumed for the example) |
| --- | --- |
| Cameras | 8 |
| Current per camera at maximum | 0.5 A |
| Total current | 4 A |
| Supply to look for | Rated above 4 A at 12 V, with margin |

These values are assumptions to show the method. Replace them with the figures from your own datasheets.

A central box also puts all the cameras behind one supply. Pair it with a UPS or a battery, as in our [CCTV power backup checklist](/insights/cctv-power-backup-checklist), so a power cut does not stop recording.

## Voltage drop on long 12 V cables

At 12 V, a long thin cable loses some voltage on the way. The camera then gets less than it needs. At night, when the infrared lights come on, it draws more current, loses more voltage and restarts.

Fix it with a thicker cable, a shorter run or a supply nearer the camera. Measure the voltage at the camera while the infrared lights are on. Our guide on [CCTV cable length limits](/insights/cctv-camera-cable-length-limits) covers the same problem for each cable type.

## PoE: one cable for power and video

A PoE camera takes power over its network cable from a PoE switch or a PoE recorder. You do not need a socket at the camera, which suits ceilings, poles and outdoor walls.

The limits are the switch and the cable. Network cable is normally designed to a [100 m channel](https://www.cablinginstall.com/cable/article/14281909/going-the-distance-what-you-need-to-know-about-breaking-the-100meter-distance-limitation), and the switch has a total power budget. Add the camera wattages from the datasheets and compare the total with the budget. Our [PoE power budget guide](/insights/poe-switch-cctv-camera-power-budget) shows the steps.

Do not feed a PoE camera from a PoE switch and a separate 12 V adapter at once unless the maker's manual allows it.

## What does the power cost to run?

The electricity formula is simple: watts times hours, divided by 1000, times your tariff. Our [electricity cost calculator](/calculators/electricity-cost) uses the same method.

Here is an example with assumed numbers. Eight cameras at 6 W each draw 48 W. Running 24 hours a day for 30 days:

48 W × 24 h × 30 days ÷ 1000 = 34.56 kWh

Multiply that by the rate on your own electricity bill to get the monthly cost. The figure is for the cameras alone. The recorder, switch and power supply losses add to it. Read your own wattages and your own tariff from the bill. For a full-system view, see [how much electricity CCTV uses per month](/insights/cctv-camera-electricity-consumption-per-month).

## How to choose

- One or two cameras beside a socket: plug-in adapters are fine.
- Many analogue cameras on one recorder: a central box with fused outputs, plus backup.
- Network cameras: PoE, with the switch budget and cable length checked.
- A new building: decide the method on the drawings, before cable is pulled. Our [network and cabling design](/elv-consulting/network-cabling-design) page describes how that is planned.

Whatever you choose, write down which supply feeds which camera. When a camera goes offline, that note saves an hour of searching.

## Frequently asked questions

### Which power supply is best for CCTV cameras?

PoE is usually the simplest for network cameras, because one cable carries power and video. A central 12 V supply box suits analogue or HD-over-coax cameras in one place. Plug-in adapters suit one or two cameras near a socket. Match the camera's datasheet.

### Can I use one adapter for several CCTV cameras?

Only with a supply rated for the total current of all the cameras, plus margin, and with a splitter or distribution box that gives each camera its own fuse or protection. A single failed adapter then switches off every camera on it.

### Why does my CCTV camera restart at night?

At night the infrared lights draw more current. If the supply is too small or the cable is long and thin, the voltage at the camera falls and it restarts. Check the supply rating, the cable size and the voltage measured at the camera.

### How much electricity does a CCTV camera use?

Multiply the camera's watts by the hours it runs, divide by 1000, and multiply by your tariff. Read the watts from the datasheet. Cameras with infrared lights draw more at night, so use the maximum figure when you plan the supply.

[Ask for a free feasibility check](#dealer).

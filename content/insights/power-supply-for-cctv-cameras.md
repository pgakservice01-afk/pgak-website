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
    a: "Compare the camera input specification with the proposed adapter, distribution box or PoE source. Check the exact model, available cable route and recording dependencies before choosing."
  - q: "Can I use one adapter for several CCTV cameras?"
    a: "Only when the supply and distribution arrangement are rated for the combined load and the camera inputs. Check the maker’s documentation for individual output protection and fault behaviour. A shared supply remains a common dependency."
  - q: "Why does my CCTV camera restart at night?"
    a: "A restart when infrared illumination changes can indicate a power issue, but other causes are possible. Have a qualified installer check the model, load, cable and voltage at the camera safely."
  - q: "How much electricity does a CCTV camera use?"
    a: "For an estimate, multiply average watts by running hours and divide by 1,000 for kWh. Use the actual tariff and include the recorder, switch and supply losses for a system estimate. Maximum power is a separate sizing input."
---

A camera needs power to capture images. When a camera goes offline, check the power path alongside the network, recorder and camera status. A restart alone does not establish the cause.

Compare the available power arrangements against the camera datasheet and the equipment that must remain available. The examples below are planning calculations, not a runtime or reliability guarantee.

## The three ways to power a camera

| Method | How it works | Best for | How it fails |
| --- | --- | --- | --- |
| Plug-in adapter | One compatible adapter per camera | Cameras near a suitable socket | Adapter, plug or socket failure can affect the connected camera |
| Central power supply box | One supply with distribution outputs | Compatible cameras on a shared supply | A supply fault can affect multiple cameras; output protection depends on the model |
| PoE (Power over Ethernet) | A compatible switch or recorder supplies power over the network cable | Compatible network cameras | Switch, cable or budget limits can affect connected cameras |

The table is our own summary of how these systems usually behave. Your camera datasheet decides which method it accepts, so read it first.

## Plug-in adapters: simple, but many failure points

An adapter may suit a camera near a suitable socket. A separate adapter can limit the power dependency to that camera, though the socket or upstream circuit may still be shared.

The cost is the number of small parts. Each adapter, plug and socket can fail, and each one needs a power point. In a shop with six cameras you may have six adapters hanging from the ceiling. Join points outdoors are a common weak spot, so keep them out of rain and dust, and use the rating on the camera's label.

## Central supply box: one place to maintain

A central box feeds cameras from one place. Check the specified output protection and fault behaviour. Independent fuses or protection on each output are model-dependent and should be verified in the manufacturer documentation.

Check each camera’s maximum specified current, including any illumination or heater load. Confirm total and per-output ratings and the manufacturer’s recommended margin. The worked example below uses assumed values.

| Item | Value (assumed for the example) |
| --- | --- |
| Cameras | 8 |
| Current per camera at maximum | 0.5 A |
| Total current | 4 A |
| Supply to assess | Check 12 V compatibility, total and per-output ratings and specified margin |

These values are assumptions to show the method. Replace them with the figures from your own datasheets.

A shared supply is a dependency. For continuity, map the camera supplies, recorder, switch and processing hardware that must remain on. The [CCTV power backup checklist](/insights/cctv-power-backup-checklist) can guide an installer’s load and runtime review. Agree a safe recovery test for the actual configuration.

## Voltage drop on long 12 V cables

A long, thin 12 V cable can introduce voltage drop under load. If a restart coincides with infrared activation, investigate the power path alongside other causes. Have a qualified installer check the voltage at the camera under the relevant load.

A qualified installer can assess a shorter run, suitable cable or a nearer supply against the camera and electrical specifications. See [CCTV cable length limits](/insights/cctv-camera-cable-length-limits) for the constraints to verify.

## PoE: one cable for power and video

A PoE camera takes power over its network cable from a PoE switch or a PoE recorder. You do not need a socket at the camera, which suits ceilings, poles and outdoor walls.

Check the applicable Ethernet channel limits, cable route, switch total budget and per-port PoE allocation. Camera-end wattages alone do not establish the required switch budget because cable losses and PoE classes matter. Use the device specifications and our [PoE power budget guide](/insights/poe-switch-cctv-camera-power-budget).

Do not feed a PoE camera from a PoE switch and a separate 12 V adapter at once unless the maker's manual allows it.

## What does the power cost to run?

The electricity formula is simple: watts times hours, divided by 1000, times your tariff. Our [electricity cost calculator](/calculators/electricity-cost) uses the same method.

Here is an example with assumed numbers. Eight cameras at 6 W each draw 48 W. Running 24 hours a day for 30 days:

48 W × 24 h × 30 days ÷ 1000 = 34.56 kWh

Multiply that by the rate on your own electricity bill to get the monthly cost. The figure is for the cameras alone. The recorder, switch and power supply losses add to it. Read your own wattages and your own tariff from the bill. For a full-system view, see [how much electricity CCTV uses per month](/insights/cctv-camera-electricity-consumption-per-month).

## How to choose

- Cameras near suitable sockets: assess compatible individual adapters and their upstream supply.
- Shared analogue camera supplies: verify output protection, total load and the backup requirements for the full recording path.
- Network cameras: assess compatible PoE ports, switch budget and cable limits.
- A new building: decide the method on the drawings, before cable is pulled. Our [network and cabling design](/elv-consulting/network-cabling-design) page describes how that is planned.

Record which supply feeds each camera. Keep the diagram available for the person investigating an outage.

## Frequently asked questions

### Which power supply is best for CCTV cameras?

Compare the camera input specification with the proposed adapter, distribution box or PoE source. Check the exact model, cable route and recording dependencies before choosing.

### Can I use one adapter for several CCTV cameras?

Check the combined load, each output rating and the manufacturer’s specified protection and fault behaviour. A shared supply remains a common dependency.

### Why does my CCTV camera restart at night?

A restart near an illumination change can indicate a power issue, but other causes are possible. Have a qualified installer check the model, load, cable and voltage safely.

### How much electricity does a CCTV camera use?

Multiply average watts by running hours and divide by 1,000 for kWh. Multiply by your tariff for an estimate. Include other equipment and losses for a system estimate; use maximum specifications separately for sizing.

[Ask for a free feasibility check](#dealer).

---
title: "CCTV camera for a godown: where to put cameras and what to record"
metaTitle: "CCTV Camera for Godown: Layout and Storage Plan"
date: "2026-12-11"
category: "Warehouse Security"
excerpt: "Planning CCTV for a godown? Start with the shutter, the loading area and the aisles. See a zone table and a worked storage figure for 30 days of recording."
metaDescription: "CCTV camera for godown: which zones to cover first, how to deal with dust, low light and power cuts, and a worked storage figure for 30 days of recording."
readTime: 5
image: "/insights/covers/cctv-camera-for-godown-layout.webp"
imageCaption: "Illustrative image; not a customer site."
faqs:
  - q: "Where should CCTV cameras go in a godown?"
    a: "Cover the shutter and gate first, then the loading and unloading area, then the aisles and any store or cash room. Add the weighbridge or yard if vehicles enter. Check each view on recorded footage at the distance and time of day that matter, not only on the live picture."
  - q: "How many cameras does a godown need?"
    a: "It depends on the floor plan, racking height and what each camera must show. Count the entry points and work areas first, then add aisle cover. Our camera count guide for warehouses walks through the method, and a lens calculation shows what each lens covers."
  - q: "How much storage does godown CCTV need?"
    a: "Multiply cameras, bitrate and recording time. Eight cameras at 2 Mbps recorded for 24 hours a day over 30 days come to about 5.2 TB before any spare capacity. Real bitrates differ, so use the setting on your cameras."
  - q: "Can a godown CCTV work during a power cut?"
    a: "Recording through a power cut depends on every required component staying available: cameras and their power sources, recorder/storage, and the network path used for recording. Size and verify backup runtime for the actual load and battery condition. A UPS on only the recorder does not establish continuity."
---

A godown is mostly shutters, stacked stock and long shadows. Theft there is rarely dramatic. Bags go short, a shutter is opened early, a vehicle leaves with one more carton than the slip says. When that happens, you want footage that shows who, when and what, not a grey picture of a corridor.

This post sets out where cameras go in a godown, what to record, and how much disk that needs. It is general planning advice. It is not a promise of a result at any particular site.

## Start from the places where stock moves

Do not start from the floor area. Start from the points where stock enters, leaves or is counted. A camera at each of those tells you more than three cameras pointed at an empty aisle.

| Zone | What the camera must show | Common mistake |
| --- | --- | --- |
| Shutter and gate | Who opens it, at what time, and who is outside | Camera faces the sky or the sun at opening time |
| Loading and unloading area | Cartons, trolleys and the vehicle number | One wide camera that makes cartons too small to read |
| Aisles and racking | Movement along each aisle | Camera mounted level with the top rack so stock blocks the view |
| Store or cash room | The door and the person at it | Left uncovered because it is "inside" |
| Yard, weighbridge or parking | Vehicles in and out | Camera too far to read a plate |

The table is our own planning aid, not a standard. A zone is covered only when the recorded footage shows the detail you need, so test it at the distance and light you will really have.

## Fix the usual godown problems first

**Dust and humidity.** Use cameras rated for the conditions and check the rating on the datasheet. Clean domes on a schedule, because a dusty lens looks like a failed camera.

**Low and mixed light.** Shutters let in hard daylight, and the interior can be dim. Look for glare at the opening time and add light where the footage is unreadable. Our guide to [backlight and wide dynamic range at an entrance](/insights/cctv-camera-backlight-wdr-entrance) covers the shutter problem.

**Height and racking.** Tall racks hide the aisle behind them. Mount cameras high enough to look down the aisle, and check it on recorded footage. The [warehouse camera count guide](/insights/how-many-cameras-does-a-warehouse-need) shows how to count cameras from the layout.

**Power cuts.** Map the actual recording path and all power sources. Cameras, switches, recorder/storage and any required links need appropriate backup if outage recording is required. Runtime depends on load and battery condition; agree a safe continuity test with the technical owner. Our [CCTV power backup checklist](/insights/cctv-power-backup-checklist) lists what to assess. [APC explains why runtime estimates depend on load and battery conditions](https://www.se.com/th/en/faqs/FA343240/).

**Network.** Long runs across a large shed can pass the 100 m copper limit. See our post on [how much area a CCTV camera covers](/insights/how-much-area-does-a-cctv-camera-cover) for the lens side, and plan switches near the camera groups.

## A worked storage figure

Disk size is simple arithmetic. The numbers below are an example, not a recommendation, and they use the same method as our [storage and retention calculator](/calculators/cctv-storage).

| Input | Value used |
| --- | --- |
| Cameras | 8 |
| Bitrate per camera | 2 Mbps (assumed; use your own setting) |
| Recording | 24 hours a day |
| Days kept | 30 |
| Data per camera per day | 21.6 GB |
| Total recorded | about 5.18 TB |

The 5.18 TB figure uses decimal units and a constant 2 Mbps video assumption. Compare it with usable recording capacity after the recorder's reserved space and any selected RAID layout; include audio, other streams and a suitable operating margin. Variable bitrate and scene changes can alter retention, so verify actual recording and playback before accepting a 30-day requirement. If footage matters for disputes, keep it long enough to cover the time between an event and its discovery. Our post on [CCTV footage retention in India](/insights/cctv-footage-retention-period-india) goes into the legal side.

## Match footage to the stock records

Footage helps most when it can be matched to a record. If the camera clock is wrong, a dispatch slip cannot be matched to the shutter opening. Set the clock, check it often, and note the time the vehicle was booked. Our post on [CCTV timestamps and dispatch records](/insights/cctv-timestamps-match-dispatch-records) explains the check.

## Where analytics can help, and where it stops

Many godowns already have cameras but nobody watches them. Analytics software can be added to compatible existing IP cameras to raise an event when a configured line is crossed, for example. In our own capability register, [object counting across a line at a loading bay](/platform/capabilities) is a limited pilot, shown on one recorded demonstration with its conditions and limits stated. It does not establish error-free counting, unique-item identity, SKU matching or stock-ledger reconciliation. Agree an independent event reference and human review for the proposed scene. See the [recorded demonstrations](/resources/evidence) for what each one shows and does not show.

The first step is not a purchase. It is to check whether your existing cameras and views can support it at all.

## Frequently asked questions

### Where should CCTV cameras go in a godown?

Cover the shutter and gate first, then the loading and unloading area, then the aisles and any store or cash room. Add the weighbridge or yard if vehicles enter. Check each view on recorded footage at the distance and time of day that matter, not only on the live picture.

### How many cameras does a godown need?

It depends on the floor plan, racking height and what each camera must show. Count the entry points and work areas first, then add aisle cover. Our camera count guide for warehouses walks through the method, and a lens calculation shows what each lens covers.

### How much storage does godown CCTV need?

Multiply cameras, bitrate and recording time. Eight cameras at 2 Mbps recorded for 24 hours a day over 30 days come to about 5.2 TB before any spare capacity. Real bitrates differ, so use the setting on your cameras.

### Can a godown CCTV work during a power cut?

Recording through a power cut depends on every required component staying available: cameras and their power sources, recorder/storage, and the network path used for recording. Size and verify backup runtime for the actual load and battery condition. A UPS on only the recorder does not establish continuity.

[Ask for a free feasibility check](#dealer).

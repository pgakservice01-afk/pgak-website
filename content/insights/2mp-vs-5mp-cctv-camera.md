---
title: "2MP vs 5MP CCTV camera: what the extra pixels buy"
metaTitle: "2MP vs 5MP CCTV Camera: What Extra Pixels Buy"
date: "2026-12-08"
category: "Buying Guide"
excerpt: "Is a 5MP camera worth it over 2MP? A worked pixels-per-metre example, the storage cost of the extra pixels and a rule for when each one is enough."
metaDescription: "2MP vs 5MP CCTV camera: a worked pixels-per-metre example, the disk cost of higher resolution and a simple rule for choosing by distance and task."
readTime: 5
image: "/insights/covers/2mp-vs-5mp-cctv-camera.webp"
faqs:
  - q: "Is a 5MP CCTV camera better than a 2MP camera?"
    a: "A 5MP camera puts more pixels on the same scene, so it holds more detail at a given distance. That helps when the target is far or you need to zoom into recorded footage. At a short distance, a 2MP camera with good light and a sound lens can already show what you need."
  - q: "How much more storage does a 5MP camera need?"
    a: "More pixels usually mean a higher bitrate, so more disk and more network load. The exact figure depends on the camera, codec and scene, so read the bitrate from the camera's own settings and enter it in a storage calculator before you buy the recorder."
  - q: "Will a 5MP camera read number plates at a gate?"
    a: "Not by itself. Plate reading depends on pixels on the plate, the angle, shutter speed and light. Work out pixels per metre at the gate with a lens calculator, then test at the site before you rely on it."
  - q: "Should I buy a 5MP camera for a small shop?"
    a: "Often a 2MP camera is enough for a small shop counter, where targets are a few metres away. Choose higher resolution for the entrance, a wide shopfront or a long aisle, and check that the recorder can take the extra bitrate."
---

A dealer offers two quotes for the same shop: eight 2MP cameras or eight 5MP cameras. The 5MP quote costs more, and the recorder disk costs more too. The owner asks the simple question: do the extra pixels show anything that the cheaper cameras would miss?

The honest answer is "it depends on the distance". This post gives you a number to work with, and a way to check it before paying.

## What the labels mean

A 2MP camera records about 1,920 by 1,080 pixels. A 5MP camera comes in two common shapes: 2,592 by 1,944, or 2,880 by 1,620. The pixel count across the image, not the megapixel label, is what you use for the maths.

Going from 2MP to 5MP gives about 2.5 times the total pixels, but only 1.35 to 1.5 times the pixels across the width. Detail at a distance grows with the width, so the gain is smaller than the label suggests.

## A worked example you can repeat

We used our [CCTV lens calculator](/calculators/cctv-lens) with these assumed inputs: camera 3 metres up, target 10 metres away at 1.6 metres height, and a 90-degree horizontal view. The scene is about 20.2 metres wide at the target.

| Camera | Pixels across | Pixels per metre at 10 m | Planning band reached |
| --- | --- | --- | --- |
| 2MP (1,920 × 1,080) | 1,920 | about 95 | Observe |
| 5MP (2,880 × 1,620) | 2,880 | about 143 | Recognise |

The calculator uses commonly cited planning bands: about 25 pixels per metre to detect, 62.5 to observe, 125 to recognise and 250 to identify. These are planning values for human viewing, not a promise. [Resolution vs distance](/insights/camera-resolution-vs-distance) covers their limits.

Now move the same target to 20 metres. The scene doubles to about 40 metres wide. The 2MP camera falls to about 48 pixels per metre and the 5MP camera to about 72. Both are below the recognise band, and a wider lens would make it worse.

## What this tells you

- At 10 metres, the 5MP camera moves from the observe band to the recognise band. That is a real difference for a gate or a cash counter.
- At 20 metres, neither camera reaches the recognise band with this lens. A narrower lens, a closer mount or a second camera would help more than the extra pixels.
- Under 5 metres, both give plenty of pixels. Light and lens quality decide the picture.

Change the inputs in the calculator to your own site. If the answer sits near a band edge, test it with a recording from the real spot.

## The cost: storage and network load

More pixels usually mean a higher recorded bitrate. We cannot tell you your camera's bitrate, because it depends on the camera, codec, frame rate and scene. Read it from the camera's settings.

To show the effect, take eight cameras recording 24 hours a day for 30 days, keeping one fifth of each disk free as reserve. These bitrates are assumptions for illustration, not measurements:

| Assumed bitrate per camera | Footage for 8 cameras, 30 days | Disk to buy with that reserve |
| --- | --- | --- |
| 2 Mbps | about 5.2 TB | about 6.5 TB |
| 4 Mbps | about 10.4 TB | about 13 TB |

The formula is bitrate times time, so doubling the bitrate doubles the disk. Enter your own figures in the [CCTV storage calculator](/calculators/cctv-storage), and read [how many days of footage a recorder holds](/insights/cctv-storage-how-many-days) before choosing the disk.

Higher bitrate also loads the network and the recorder. Check the recorder's maximum input and the switch ports before you order.

## When 2MP is enough

- Counters, short corridors and small rooms where targets are within a few metres.
- Overview cameras whose job is to show who came and went, not faces.
- Sites where disk, bandwidth or mobile data is the tight limit.

## When 5MP earns its cost

- Entrances and gates where the target is 8 to 12 metres away and you need more detail.
- Wide shopfronts, yards and parking rows where one camera covers a long frontage.
- Views where you may need to zoom into recorded footage after an event.

Even then, check light at night. A high-resolution camera with weak light gives a noisy picture. Our [after-dark checklist](/insights/how-to-test-cctv-night-vision) shows how to test it.

## What about AI video analytics

Analytics software needs a view where the object is large enough and clear enough, and it works on the stream it receives. More resolution can help or can slow processing, depending on the setup. We check this in the feasibility step on the existing camera, and the [compatibility checklist](/platform/compatibility) lists what we look at. We do not claim that any pixel count makes detection certain.

## A simple rule

Write the job each camera must do and the distance to the target. Run the calculator. Pick the lowest resolution that reaches the band you need with room to spare, and spend the saved money on a better lens position or a second view.

## Frequently asked questions

### Is a 5MP CCTV camera better than a 2MP camera?

A 5MP camera puts more pixels on the same scene, so it holds more detail at a given distance. That helps when the target is far or you need to zoom into recorded footage. At a short distance, a 2MP camera with good light and a sound lens can already show what you need.

### How much more storage does a 5MP camera need?

More pixels usually mean a higher bitrate, so more disk and more network load. The exact figure depends on the camera, codec and scene, so read the bitrate from the camera's own settings and enter it in a storage calculator before you buy the recorder.

### Will a 5MP camera read number plates at a gate?

Not by itself. Plate reading depends on pixels on the plate, the angle, shutter speed and light. Work out pixels per metre at the gate with a lens calculator, then test at the site before you rely on it.

### Should I buy a 5MP camera for a small shop?

Often a 2MP camera is enough for a small shop counter, where targets are a few metres away. Choose higher resolution for the entrance, a wide shopfront or a long aisle, and check that the recorder can take the extra bitrate.

[Ask for a free feasibility check](#dealer).

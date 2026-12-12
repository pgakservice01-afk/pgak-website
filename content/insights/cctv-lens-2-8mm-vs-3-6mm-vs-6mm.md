---
title: "CCTV lens: 2.8 mm vs 3.6 mm vs 6 mm, which one to choose"
metaTitle: "CCTV Lens 2.8mm vs 3.6mm vs 6mm: Which to Choose"
date: "2026-12-12"
category: "Camera Setup"
excerpt: "Choose a CCTV lens from the distance to the target, not the mm number alone. See pixels per metre for 2.8, 3.6 and 6 mm lenses at 5 to 20 metres."
metaDescription: "2.8mm vs 3.6mm vs 6mm CCTV lens: angle of view and pixels per metre at 5, 10, 15 and 20 m for a 4 MP camera, with a simple way to pick the right lens."
readTime: 6
image: "/insights/covers/cctv-lens-2-8mm-vs-3-6mm-vs-6mm.webp"
imageCaption: "Illustrative image; not a customer site."
faqs:
  - q: "Which CCTV lens is best, 2.8 mm or 3.6 mm?"
    a: "Neither is best for everything. A 2.8 mm lens shows a wider area, so it suits close, wide views such as a small room. A 3.6 mm lens gives more detail at the same distance. Pick from the distance to the person or plate you need to see."
  - q: "What does the mm number on a CCTV lens mean?"
    a: "It is the focal length. A smaller number gives a wider angle of view and a wider scene, with less detail on each object. A larger number narrows the view and gives more detail at a distance. The exact angle also depends on the sensor size."
  - q: "When should I use a 6 mm lens?"
    a: "Use it when the target is far and the view can be narrow, such as a gate, a door or one aisle. It gives more pixels on each person than a wider lens at the same distance, but it will not cover a wide area."
  - q: "Is a varifocal lens better than a fixed lens?"
    a: "A varifocal lens lets the installer adjust the angle after mounting, which helps when the distance is uncertain. Fixed lenses are simpler. Check the datasheet for the angle range, and set it on site while looking at the live picture."
---

You are buying a camera and the listing offers 2.8 mm, 3.6 mm or 6 mm. Most people choose by guess. The wrong lens shows either a wide picture where nobody can be recognised, or a narrow picture that misses the door.

The choice is simple once you work from distance. This post shows the angle each lens gives and the detail it keeps at 5, 10, 15 and 20 metres.

## What the mm number means

The number is the focal length of the lens. Smaller means a wider view. Larger means a narrower view with more detail on far objects.

The exact angle also depends on the size of the camera's sensor, and wide lenses bend the picture near the edges. A measured angle from the datasheet is better than any figure computed from the lens number. The figures below are the ideal geometric case, so real pictures will give a little less.

## What we calculated

We used the same method as our [CCTV lens calculator](/calculators/cctv-lens): angle of view from the focal length and sensor width, scene width at a distance, and pixels per metre across that width.

Assumptions: a 4 MP camera, 2560 pixels across, on a 1/2.8 inch sensor about 5.6 mm wide, looking straight at the target. The result is pixels per metre (ppm) across the scene.

| Lens | Horizontal angle | Scene width at 10 m |
| --- | --- | --- |
| 2.8 mm | 90.0° | 20.0 m |
| 3.6 mm | 75.7° | 15.6 m |
| 6 mm | 50.0° | 9.3 m |

| Distance | 2.8 mm | 3.6 mm | 6 mm |
| --- | --- | --- | --- |
| 5 m | 256 ppm | 329 ppm | 549 ppm |
| 10 m | 128 ppm | 165 ppm | 274 ppm |
| 15 m | 85 ppm | 110 ppm | 183 ppm |
| 20 m | 64 ppm | 82 ppm | 137 ppm |

These are our own calculated values for one sensor and one resolution. A different sensor or resolution changes them, so use the calculator with your own camera's figures.

## What the pixel numbers mean

The calculator uses commonly cited planning bands for the detail needed:

| Purpose | Pixels per metre |
| --- | --- |
| Identify a person or read a plate | 250 |
| Recognise a known person | 125 |
| See clothing and actions | 62.5 |
| See that someone is there | 25 |

These are planning values, not promises. Low light, motion, compression and focus all take detail away, so real footage will be below the figure.

Read the tables together. At 10 m, the 2.8 mm lens gives 128 ppm, enough to recognise a known person in good light. The 6 mm lens gives 274 ppm, which reaches the identify band. At 20 m, the 2.8 mm lens gives 64 ppm: you can see what a person is doing, not who they are.

## Choose from the distance

1. Mark the place where the person or plate will be, and measure the distance from the camera.
2. Decide the purpose: identify, recognise, or just observe.
3. Find the lens that gives the ppm you need at that distance.
4. Check that the scene width still covers the area you need to watch.

The trade is always the same. A longer lens gives more detail but covers less width. If one camera cannot do both, use two: a wide camera for the overview and a narrower one on the entry point.

## Where each lens usually fits

- **2.8 mm:** wide views at short range, such as a small room, a shop counter, a corridor corner or a car park overview.
- **3.6 mm:** a general middle choice for an office, a driveway or a shop entrance where the person is close to the camera.
- **6 mm:** a gate, a door, a billing counter or one aisle, where the person passes within a narrow view and detail matters.

Vendor guides give similar rules of thumb, but their distance numbers vary by brand and sensor. Treat them as rough.

## Height and angle matter too

The distance that matters is the line of sight from the camera, not the distance on the floor. A camera mounted high looks down at a steep angle, so the true distance is longer than the floor distance. Our guide on [camera mounting height](/insights/cctv-camera-mounting-height-guide) explains the trade-off, and the [resolution vs distance guide](/insights/camera-resolution-vs-distance) shows how pixels fall away with range.

For how much floor one camera covers, see [how much area a CCTV camera covers](/insights/how-much-area-does-a-cctv-camera-cover).

## Consider a varifocal lens

If you cannot measure the distance well, a varifocal lens lets the installer set the angle while watching the live picture. It costs more than a fixed lens, but it saves a wrong guess. Check the datasheet for its range.

If you plan to run video analytics on the cameras, test a clip from the real position first. Our [camera resolution and analytics checks](/insights/how-many-of-your-cameras-can-actually-recognize-a-face) show why detail at the target matters.

## Frequently asked questions

### Which CCTV lens is best, 2.8 mm or 3.6 mm?

Neither is best for everything. A 2.8 mm lens shows a wider area, so it suits close, wide views such as a small room. A 3.6 mm lens gives more detail at the same distance. Pick from the distance to the person or plate you need to see.

### What does the mm number on a CCTV lens mean?

It is the focal length. A smaller number gives a wider angle of view and a wider scene, with less detail on each object. A larger number narrows the view and gives more detail at a distance. The exact angle also depends on the sensor size.

### When should I use a 6 mm lens?

Use it when the target is far and the view can be narrow, such as a gate, a door or one aisle. It gives more pixels on each person than a wider lens at the same distance, but it will not cover a wide area.

### Is a varifocal lens better than a fixed lens?

A varifocal lens lets the installer adjust the angle after mounting, which helps when the distance is uncertain. Fixed lenses are simpler. Check the datasheet for the angle range, and set it on site while looking at the live picture.

[Ask for a free feasibility check](#dealer).

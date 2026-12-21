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
    a: "For the same sensor, a 2.8 mm lens generally covers a wider scene than a 3.6 mm lens. Compare the required scene width and target detail at the actual distance, then review representative footage."
  - q: "What does the mm number on a CCTV lens mean?"
    a: "It is the focal length. A smaller number gives a wider angle of view and a wider scene, with less detail on each object. A larger number narrows the view and gives more detail at a distance. The exact angle also depends on the sensor size."
  - q: "When should I use a 6 mm lens?"
    a: "Consider a 6 mm lens where a narrower view fits the task. Compare the actual sensor and field of view, and check the proposed scene before selecting it."
  - q: "Is a varifocal lens better than a fixed lens?"
    a: "A varifocal lens lets the installer adjust the angle after mounting, which helps when the distance is uncertain. Fixed lenses are simpler. Check the datasheet for the angle range, and set it on site while looking at the live picture."
---

A camera listing may offer 2.8 mm, 3.6 mm or 6 mm lenses. Start with the scene width and the detail needed at the target position. Check both on the proposed sensor and camera.

The examples below compare ideal geometric scene width and pixel density at several distances. They do not establish recognition, plate readability or analytics performance.

## What the mm number means

The number is the focal length of the lens. Smaller means a wider view. Larger means a narrower view with more detail on far objects.

The angle also depends on sensor size and lens distortion. Prefer the camera’s specified angle of view for the selected lens. The figures below use an ideal straight-on geometric model.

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

The following are nominal human-viewing planning bands from the IEC 62676-4:2014 DORI model as described by Axis. They are guidance for interpreting a scene, not acceptance thresholds for analytics or plate capture.

| Human-viewing planning purpose | Pixels per metre |
| --- | --- |
| Identification planning band | 250 |
| Recognition planning band | 125 |
| Observation planning band | 62.5 |
| Detection planning band | 25 |

See [Axis’s explanation of the 2014 pixel-density model](https://whitepapers.axis.com/en-us/pixel-density-based-on-iec-62676-4-2014). Lighting, motion, focus, angle and compression affect usable detail. Plate capture has separate product and scene requirements; see [Axis’s plate-capture guidance](https://whitepapers.axis.com/en-us/license-plate-capture).

At 10 m, the example gives 128 ppm for 2.8 mm and 274 ppm for 6 mm. At 20 m, 2.8 mm gives 64 ppm. These are nominal densities under the assumptions above. Review representative footage for the actual human task and test any analytics or plate workflow separately.

## Choose from the distance

1. Mark the target position and measure the distance and viewing angle from the camera.
2. Define the human viewing task or the specific analytics acceptance requirement.
3. Compare nominal density and the camera’s actual specifications at that position.
4. Check that the scene width still covers the area you need to watch.

A longer lens generally narrows the scene for the same sensor. If one view cannot cover the area and the required detail, assess separate overview and target views.

## Where each lens usually fits

- **2.8 mm:** wide views at short range, such as a small room, a shop counter, a corridor corner or a car park overview.
- **3.6 mm:** a general middle choice for an office, a driveway or a shop entrance where the person is close to the camera.
- **6 mm:** consider a narrow gate or aisle view after checking the target position and scene width.

These examples are starting points. Sensor size, mounting and the actual scene determine the view.

## Height and angle matter too

The distance that matters is the line of sight from the camera, not the distance on the floor. A camera mounted high looks down at a steep angle, so the true distance is longer than the floor distance. Our guide on [camera mounting height](/insights/cctv-camera-mounting-height-guide) explains the trade-off, and the [resolution vs distance guide](/insights/camera-resolution-vs-distance) shows how pixels fall away with range.

For how much floor one camera covers, see [how much area a CCTV camera covers](/insights/how-much-area-does-a-cctv-camera-cover).

## Consider a varifocal lens

If you cannot measure the distance well, a varifocal lens lets the installer set the angle while watching the live picture. It costs more than a fixed lens, but it saves a wrong guess. Check the datasheet for its range.

If you plan to run video analytics on the cameras, test a clip from the real position first. Our [camera resolution and analytics checks](/insights/how-many-of-your-cameras-can-actually-recognize-a-face) show why detail at the target matters.

## Frequently asked questions

### Which CCTV lens is best, 2.8 mm or 3.6 mm?

For the same sensor, a 2.8 mm lens generally covers a wider scene than a 3.6 mm lens. Compare the required scene width and target detail at the actual distance, then review representative footage.

### What does the mm number on a CCTV lens mean?

It is the focal length. A smaller number gives a wider angle of view and a wider scene, with less detail on each object. A larger number narrows the view and gives more detail at a distance. The exact angle also depends on the sensor size.

### When should I use a 6 mm lens?

Consider a 6 mm lens where a narrower view fits the task. Compare the actual sensor and field of view, and check the proposed scene before selecting it.

### Is a varifocal lens better than a fixed lens?

A varifocal lens lets the installer adjust the angle after mounting, which helps when the distance is uncertain. Fixed lenses are simpler. Check the datasheet for the angle range, and set it on site while looking at the live picture.

[Ask for a free feasibility check](#dealer).

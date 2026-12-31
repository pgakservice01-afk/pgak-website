---
title: "CCTV Pixel Density: px/m Targets for Gates and Faces"
metaTitle: "CCTV Pixel Density: px/m Targets for Design"
date: "2026-12-30"
category: "Camera Setup"
excerpt: "Pixel density is how many pixels land on each metre of the scene. Learn the four common px/m bands, how to work out density for a lens, and where it stops."
metaDescription: "CCTV pixel density explained for designers: the four px/m bands, how to calculate density from resolution and lens, worked 4 MP and 2 MP examples."
readTime: 6
image: "/insights/covers/cctv-pixel-density-targets-gates-faces-plates.webp"
imageCaption: "Illustrative image; not a customer site."
faqs:
  - q: "What is pixel density in CCTV design?"
    a: "Pixel density is the number of image pixels that cover one metre of the scene at the target distance, written as px/m. It links the camera resolution, the lens angle and the distance. Designers use it to decide whether a camera can show the detail the client needs."
  - q: "What px/m is needed to identify a face?"
    a: "The commonly cited planning value for Identify is 250 px/m, which comes from the IEC 62676-4 DORI model. It is a design guide, not a promise. Light, angle, focus, motion and compression still decide whether a face is usable, so check sample footage."
  - q: "How do I work out pixel density for a camera?"
    a: "Divide the pixels across the image by the width of the scene at the target distance. This example assumes a configured stream width of 2560 pixels. Check the actual stream dimensions in the camera or recorder. If its lens shows a scene 20 m wide at 10 m, the density is 2560 divided by 20, which is 128 px/m."
---

A brief says "faces must be identifiable at the gate". The drawing shows a camera on a pole and a door 12 m away. Is that camera good enough? The answer is a number, and the number is pixel density.

This post is for architects, MEP consultants and contractors who turn a CCTV brief into a layout. It covers the four common px/m bands, how to calculate density for a camera and lens, and where the number stops being enough.

## What pixel density means

Pixel density is how many image pixels cover one metre of the scene at the distance you care about. It is written px/m. A wide lens spreads the same pixels over a wider scene, so the density falls. Moving the camera back does the same.

Three inputs set it: the pixels across the image, the horizontal angle of the lens, and the distance. Nothing else is needed for a first check on a drawing.

## The four bands designers use

The IEC 62676-4 standard describes a model often called DORI, for Detect, Observe, Recognise and Identify. Axis publishes a clear explanation in its [white paper on pixel density based on IEC 62676-4](https://whitepapers.axis.com/en/pixel-density-based-on-iec-62676-4-2014). The commonly cited planning values are:

| Level | Planning density | Typical use |
|---|---|---|
| Detect | 25 px/m | Presence of a person or vehicle |
| Observe | 62.5 px/m | Clothing and what a person is doing |
| Recognise | 125 px/m | A known person |
| Identify | 250 px/m | A face, to compare with a record |

The Identify value rests on an assumed face width of about 16 cm. At 250 px/m that is roughly 40 pixels across a face. These are planning values, not promises, and the standard has been revised over time, so check which edition your client's brief cites.

## How to calculate density

1. **Take the pixels across the image.** Use the actual configured stream width from the camera or recorder. The examples below assume 2560 or 1920 horizontal pixels; megapixel labels alone do not establish width.
2. **Find the scene width at the target distance.** For a lens with horizontal angle A, width equals 2 times distance times the tangent of half A.
3. **Divide pixels by width.** The result is px/m.

![Step-by-step diagram: How to calculate density. 1. Take the pixels across the image 2. Find the scene width at the target distance 3. Divide pixels by width](/insights/figures/cctv-pixel-density-targets-gates-faces-plates-1.webp)

For a 4 MP camera with a 90 degree lens, the scene is twice the distance wide. At 10 m the scene is 20 m wide, so density is 2560 divided by 20, which is 128 px/m. That sits in the Recognise band, not Identify.

## Worked example: how far each band reaches

The same 4 MP, 90 degree camera reaches each band at a different distance:

| Band | Density | Distance reached |
|---|---|---|
| Identify | 250 px/m | about 5.1 m |
| Recognise | 125 px/m | about 10.2 m |
| Observe | 62.5 px/m | about 20.5 m |
| Detect | 25 px/m | about 51.2 m |

These match the figures our [CCTV lens calculator](/calculators/cctv-lens) gives for 2560 pixels across. A longer lens changes the answer. In the calculator's own example, reaching 250 px/m at 10 m with a 4 MP camera needs a lens near 5.5 mm, a view of about 54 degrees and a scene about 10 m wide. A 2 MP camera needs a longer lens again, because it has fewer pixels to spend.

Our ELV sample coverage model, which is linked from the [ELV consulting overview](/elv-consulting), uses the same bands on a plan, with 4 MP cameras and 90 degree lenses, and shades how much of a marked area is seen at Observe or better. It is plan view only. Height, tilt and changing light are not in it.

## Match the band to the job

- **Overview of a yard or car park:** Detect or Observe is usually the aim. A wide view with few cameras is fine.
- **Entrances and corridors:** Observe to Recognise, so staff can describe who and what happened.
- **Gate or door where a face may need to be compared:** plan for Identify at the door itself, and put the camera close and at eye level rather than far and high.
- **Number plates:** do not use a general band. Plate reading depends on angle, shutter speed and lighting. See the [ANPR page](/anpr-number-plate-recognition) for how PGAK describes it.

## Where the number stops

Meeting a density target does not settle the result. Light direction, backlight at a gate, lens quality, focus, motion blur and compression all matter. A camera that meets 250 px/m on paper can still give a poor face at night.

Mounting also matters. A high camera looking steeply down sees the top of a head, not a face. Our post on [camera resolution against distance](/insights/camera-resolution-vs-distance) and the note on [2 MP against 5 MP cameras](/insights/2mp-vs-5mp-cctv-camera) show why more pixels do not fix a bad angle.

## Put it in the design package

1. **State the task per camera:** Detect, Observe, Recognise or Identify.
2. **Show the target distance** on the drawing.
3. **Record resolution and lens angle.**
4. **Give the calculated px/m** and the band it falls in.
5. **Add a test line:** check recorded footage at the target distance before sign-off.

![Step-by-step diagram: Put it in the design package. 1. State the task per camera 2. Show the target distance 3. Record resolution and lens angle 4. Give the calculated px/m 5. Add a test line](/insights/figures/cctv-pixel-density-targets-gates-faces-plates-2.webp)

Storage follows resolution, so see the [CCTV storage calculator](/calculators/cctv-storage) once the camera list is fixed. For how PGAK approaches layout and drawings, see [ELV CCTV design](/elv-consulting/cctv-design) and the [ELV consulting overview](/elv-consulting).

## Frequently asked questions

### What is pixel density in CCTV design?

Pixel density is the number of image pixels that cover one metre of the scene at the target distance, written as px/m. It links the camera resolution, the lens angle and the distance. Designers use it to decide whether a camera can show the detail the client needs.

### What px/m is needed to identify a face?

The commonly cited planning value for Identify is 250 px/m, which comes from the IEC 62676-4 DORI model. It is a design guide, not a promise. Light, angle, focus, motion and compression still decide whether a face is usable, so check sample footage.

### How do I work out pixel density for a camera?

Divide the pixels across the image by the width of the scene at the target distance. This example assumes a configured stream width of 2560 pixels. Check the actual stream dimensions in the camera or recorder. If its lens shows a scene 20 m wide at 10 m, the density is 2560 divided by 20, which is 128 px/m.

[Book a call about your ELV design](/elv-consulting#book-call).

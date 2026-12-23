---
title: "How much area does a CCTV camera cover? Work it out from the lens"
metaTitle: "How Much Area Does a CCTV Camera Cover? Lens Table"
date: "2026-12-10"
category: "Camera Setup"
excerpt: "A camera's coverage is a width at a distance, and detail falls as it widens. Work out both from lens angle and resolution, with a worked table."
metaDescription: "How much area a CCTV camera covers depends on lens angle, distance and pixels. See a worked table for 2.8, 4 and 6 mm lenses and how to check yours."
readTime: 6
image: "/insights/covers/how-much-area-does-a-cctv-camera-cover.webp"
faqs:
  - q: "How much area does a CCTV camera cover?"
    a: "There is no single figure. Coverage is the width the lens sees at a given distance, and it depends on the horizontal angle of view. A wider angle sees more width but gives fewer pixels on each person, so decide the detail you need first."
  - q: "Does a higher resolution camera cover more area?"
    a: "Not by itself. The lens angle sets the width. Higher resolution puts more pixels across that same width, so people stay clearer at a greater distance. The two work together."
  - q: "How do I check what my camera really covers?"
    a: "Use the datasheet angle and selected recording mode, then verify representative recorded footage at the relevant distance and lighting. Include the movement expected in the real task. Calculations are planning aids, not proof of usable detail."
---

## Coverage is a width at a distance

People ask how many square feet one CCTV camera covers. The camera does not see an area. It sees a **wedge**. The wedge gets wider as you move away from the lens, and the picture of a person gets smaller.

So two numbers matter together:

- **Scene width** at the distance of your target. A wider scene means more is in view.
- **Pixels per metre** across that width. More pixels per metre means more detail on a face or a plate.

A camera that "covers" a whole yard may give you only a dot for a person at the far end. Decide what you need to see first, then check what the camera gives.

## What decides the width

Three things set the scene width:

1. **Horizontal angle of view.** A 2.8 mm lens on a common 1/2.8 inch sensor gives about 90 degrees. A 4 mm lens gives about 70. A 6 mm lens gives about 50.
2. **Distance** from the camera to the target.
3. **Mounting height**, which lengthens the line of sight a little when the camera looks down.

The pixel count then spreads across that width. A 4 MP camera (2560 pixels across) puts more pixels on the same scene than a 2 MP camera (1920 across).

## A worked table

These numbers come from the geometry used in our [lens calculator](/calculators/cctv-lens). The inputs: a 1/2.8 inch sensor (about 5.6 mm wide), a camera mounted 3 m high, and a target at 1.6 m, which is roughly a person's face. These are illustrative geometric assumptions, not a guaranteed best case. The actual sensor crop, lens distortion, camera aim and selected recording mode can change both coverage and usable detail.

| Lens | Resolution | Distance | Scene width | Pixels per metre |
| --- | --- | --- | --- | --- |
| 2.8 mm (about 90°) | 2 MP, 1920 across | 5 m | 10.4 m | 185 |
| 2.8 mm (about 90°) | 2 MP, 1920 across | 10 m | 20.2 m | 95 |
| 2.8 mm (about 90°) | 4 MP, 2560 across | 10 m | 20.2 m | 127 |
| 4 mm (about 70°) | 4 MP, 2560 across | 10 m | 14.1 m | 181 |
| 4 mm (about 70°) | 4 MP, 2560 across | 15 m | 21.1 m | 121 |
| 6 mm (about 50°) | 4 MP, 2560 across | 15 m | 14.1 m | 182 |
| 6 mm (about 50°) | 4 MP, 2560 across | 20 m | 18.7 m | 137 |

Read the table in pairs. At 10 m, the 2.8 mm lens sees 20 m of width but gives 127 pixels per metre. The 4 mm lens sees 14 m and gives 181. You pay for the extra detail with a narrower view.

## Match pixels per metre to the job

The calculator uses commonly cited planning values for what a picture is good for:

| Job | Planning value |
| --- | --- |
| See that someone is there | about 25 pixels per metre |
| See clothing and actions | about 62 pixels per metre |
| Recognise a known person | about 125 pixels per metre |
| Human identification planning | about 250 pixels per metre |

![Comparison: Match pixels per metre to the job. Columns: Job, Planning value. Rows: See that someone is there; See clothing and actions; Recognise a known person; Human identification planning](/insights/figures/how-much-area-does-a-cctv-camera-cover-1.webp)

These DORI values are planning guidelines for human viewing, not an automatic recognition or plate-reading specification. [Axis explains the pixel-density model](https://whitepapers.axis.com/en-us/pixel-density-based-on-iec-62676-4-2014). [Plate capture has separate requirements](https://whitepapers.axis.com/en-us/license-plate-capture), including plate size, motion, angle, lighting and exposure. Verify the recorded result for the actual task.

Now compare with the table. A 2.8 mm, 4 MP camera at 10 m gives 127 pixels per metre. That is close to the 125 pixels-per-metre human-recognition planning value; it does not prove a particular person can be recognised, even in good light. At 20 m with the 6 mm lens, 137 is similar. To identify people at the gate, you would need to bring the target closer or use a narrower lens.

## Why one wide camera rarely does everything

A wide lens is tempting because the picture looks full. But detail drops fast as the width grows. A common pattern is two roles:

- A wide camera that shows the whole scene and where people move.
- A narrower camera aimed at the entry, the counter or the gate, where you need detail.

For where each camera might go, see the [mounting height guide](/insights/cctv-camera-mounting-height-guide) and [camera resolution against distance](/insights/camera-resolution-vs-distance).

## Things the calculation does not show

The table is an illustrative model. Check these on site:

- **Lens distortion.** Wide lenses bend the image at the edges, so a datasheet angle beats one computed from focal length.
- **Obstructions.** Pillars, racks, shutters and trees remove parts of the scene.
- **Light.** At night, detail depends on lighting and the camera's low-light performance. See [how to test CCTV night vision](/insights/how-to-test-cctv-night-vision).
- **Blind spots.** The area under the camera, and behind obstacles, is not covered. Read [where thieves look for blind spots](/insights/cctv-blind-spots-where-thieves-look).

## A simple test on site

1. Mark the farthest point where you need detail.
2. Ask a person to stand there, facing the camera.
3. View the live picture on the recorder or phone.
4. Ask: can I recognise this person? Can I read the colour of clothing?
5. If not, move the camera closer, narrow the lens or add a second camera.

![Step-by-step diagram: A simple test on site. 1. Mark the farthest point where you need detail 2. Ask a person to stand there, facing the camera 3. View the live picture on the recorder or phone 4. Ask: can I recognise this person? 5. If not, move the camera closer, narrow the lens or add a second](/insights/figures/how-much-area-does-a-cctv-camera-cover-2.webp)

Do this at the time of day you care about most. A quick test saves a wrong purchase.

## Frequently asked questions

### How much area does a CCTV camera cover?

There is no single figure. Coverage is the width the lens sees at a given distance, and it depends on the horizontal angle of view. A wider angle sees more width but gives fewer pixels on each person, so decide the detail you need first.

### Does a higher resolution camera cover more area?

Not by itself. The lens angle sets the width. Higher resolution puts more pixels across that same width, so people stay clearer at a greater distance. The two work together.

### How do I check what my camera really covers?

Use the datasheet angle and selected recording mode, then verify representative recorded footage at the relevant distance and lighting. Include the movement expected in the real task. Calculations are planning aids, not proof of usable detail.

[Ask for a free feasibility check](#dealer).

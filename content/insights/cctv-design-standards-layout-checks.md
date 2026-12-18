---
title: "CCTV design standards: what a camera layout is checked against"
metaTitle: "CCTV Design Standards: What a Layout Is Checked On"
date: "2026-12-18"
category: "Camera Setup"
excerpt: "There is no single CCTV design standard for every building. See what a camera layout is actually checked against: the task per area, image detail, mounting, privacy and storage."
metaDescription: "No one CCTV design standard fits every building. See the checks a layout is reviewed against: task, pixel density, mounting, privacy and storage."
readTime: 5
image: "/insights/covers/cctv-design-standards-layout-checks.webp"
imageCaption: "Illustrative image; not a customer site."
faqs:
  - q: "Is there one CCTV design standard for every building?"
    a: "No. Different sectors and countries use different documents, such as transport, government facility or alarm-system specifications. For most commercial buildings the practical standard is the project brief: what each camera must show, at what image detail, and for how many days."
  - q: "What is image detail in CCTV design?"
    a: "It is the number of pixels that cover one metre of the scene at the subject's position. Commonly cited planning values are 25 pixels per metre to detect a person, 62.5 to observe actions, 125 to recognise a known person and 250 to identify a person or read a plate."
  - q: "How do I check a CCTV layout before the cameras are bought?"
    a: "Mark the task for each area, work out the distance from each camera to the subject, and calculate pixels per metre for the chosen lens and resolution. Then check privacy zones, mounting heights, storage days and the network and power each camera needs."
  - q: "Who should sign off a CCTV layout?"
    a: "The client or security owner should confirm the task for each area, and the architect, MEP consultant or contractor should confirm that the drawing can be built. Record what was agreed on the drawing, and test real footage on site after installation."
---

An architect sends a CCTV layout to a client for approval. The client asks a fair question: "Is this to standard?" There is no easy answer, because there is no one standard that every camera layout is measured against.

This post is for architects, MEP consultants and contractors. It sets out what a layout is really checked against in practice, so that the check can be written down before the cameras are bought.

## There is no single standard

Look at the documents that exist. Transport agencies publish CCTV specifications for roads and stations. Universities and government bodies write facility specifications. Alarm-system standards cover intrusion alarms, and some guides link camera placement to them. Practitioner bodies publish guidance on camera layouts, and the pixel-density values used in design come from IEC 62676-4, explained in [Axis's pixel-density white paper](https://whitepapers.axis.com/en-us/pixel-density-based-on-iec-62676-4-2014).

None of these is "the" standard for an office, a school or a warehouse in India. So the layout is checked against something you write: the brief. A good brief has a task for each area, an image-detail goal for that task, and the conditions the footage must survive.

## Check 1: the task for each area

Every camera needs one sentence: what must this camera let a reviewer do? Typical tasks are:

- Detect that a person is present.
- Observe what a person is doing.
- Recognise a person already known to the reviewer.
- Identify a person or read a number plate.

A lobby camera and a gate camera rarely have the same task. If the task is not written, the camera cannot be checked.

## Check 2: image detail at the subject

Image detail is pixels per metre at the subject's position. The commonly cited planning values are 25 for detect, 62.5 for observe, 125 for recognise and 250 for identify. The [camera resolution vs distance](/insights/camera-resolution-vs-distance) post shows the arithmetic.

The table below is an illustration, not a product claim. It assumes a 2,560-pixel-wide image and a 90° horizontal field of view, so the scene is about twice the distance wide.

| Task | Planning value (px/m) | Greatest distance for this example |
| --- | --- | --- |
| Detect | 25 | about 51 m |
| Observe | 62.5 | about 20 m |
| Recognise | 125 | about 10 m |
| Identify | 250 | about 5 m |

The sums are 2,560 divided by twice the distance. A camera that is fine for observing a corridor at 18 m will not identify anyone there. This is the check designers skip most often. The same bands drive the coverage model in our [sample deliverables](/elv-consulting/sample-deliverables), which uses a made-up building.

## Check 3: mounting and angle

Height, tilt and the angle at which people approach the camera all change what is visible. A camera looking down steeply sees the top of a head. Write the mounting height and the direction of approach on the drawing, and mark any glare from windows or lights. Our [camera placement for AI detection](/insights/where-to-place-cctv-cameras-for-ai-detection) post covers the same points from the analytics side.

## Check 4: privacy zones

Mark what must not be seen: neighbouring property, changing areas, toilets and private desks. State which cameras need a privacy mask and who approves it. Treat the legal side as a question for your adviser, and write the agreed limits on the drawing.

## Check 5: storage, network and power

A layout that cannot be recorded is not finished. Check the days of footage the client wants with the [CCTV storage calculator](/calculators/cctv-storage). Then check each camera's switch port, cable route and backup power. The [CCTV network design](/insights/how-to-design-cctv-network) post gives the network sums.

## Write the check into the drawing

Add a short table to the drawing set: camera number, area, task, distance, pixels per metre at that distance, mounting height and mask. Anyone can then review it without guessing. After installation, test real footage against the same table.

## What this does not settle

These checks do not prove that a camera will identify a face or read a plate in every light. Real footage on site decides that. The distances above are geometric estimates for one example, not results from a project.

For new buildings, see how [CCTV design](/elv-consulting/cctv-design) work is scoped and what our [ELV consulting](/elv-consulting) page covers.

## Frequently asked questions

### Is there one CCTV design standard for every building?

No. Different sectors and countries use different documents, such as transport, government facility or alarm-system specifications. For most commercial buildings the practical standard is the project brief: what each camera must show, at what image detail, and for how many days.

### What is image detail in CCTV design?

It is the number of pixels that cover one metre of the scene at the subject's position. Commonly cited planning values are 25 pixels per metre to detect a person, 62.5 to observe actions, 125 to recognise a known person and 250 to identify a person or read a plate.

### How do I check a CCTV layout before the cameras are bought?

Mark the task for each area, work out the distance from each camera to the subject, and calculate pixels per metre for the chosen lens and resolution. Then check privacy zones, mounting heights, storage days and the network and power each camera needs.

### Who should sign off a CCTV layout?

The client or security owner should confirm the task for each area, and the architect, MEP consultant or contractor should confirm that the drawing can be built. Record what was agreed on the drawing, and test real footage on site after installation.

[Book a call about your ELV design](/elv-consulting#book-call).

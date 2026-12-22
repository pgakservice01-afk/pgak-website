---
title: "AI video analytics for manufacturing: what to monitor first"
metaTitle: "AI Video Analytics for Manufacturing: Where to Start"
date: "2026-12-22"
category: "Proactive Security"
excerpt: "A plant has many things a camera could watch. Start with one observable problem on cameras you already have, and test it before you widen the scope."
metaDescription: "AI video analytics for manufacturing plants: which use cases to test first on existing CCTV, what to leave for later, and how to run a plant pilot."
readTime: 5
image: "/insights/covers/ai-video-analytics-manufacturing-plants-first-use-cases.webp"
imageCaption: "Illustrative image; not a customer site."
faqs:
  - q: "What can AI video analytics do in a manufacturing plant?"
    a: "It can flag defined events on camera views, such as a person in a restricted zone, a missing PPE item, an object crossing a counting line or a vehicle at a gate. Each one must be tested on your own cameras, because lighting, angle and clutter change the result."
  - q: "Which use case should a plant start with?"
    a: "Start with one problem that is visible on a camera you already have and that your team can already count by hand. Safety zones, PPE checks, gate and dock records are common first choices. Avoid starting with several at once."
  - q: "Do we need new cameras for video analytics in a factory?"
    a: "Often not. Many existing IP cameras can supply a stream to analytics software over ONVIF or RTSP. Some views will be unsuitable because of height, glare or distance, so check each camera against the event you want."
  - q: "How do we know a plant pilot worked?"
    a: "Agree a recorded baseline before the pilot, such as the events your team counted manually over the same period. Then compare what the software flagged against it, including misses and false alerts, before deciding to widen the rollout."
---

A plant has hundreds of things a camera could watch: people near machines, vehicles at the gate, goods on a line, a door left open. A supplier will happily list all of them. The risk is trying all of them at once and learning nothing about any.

This post is for plant heads, security heads and operations heads who already have CCTV and want to know where AI video analytics is worth testing first.

## Start from the problem, not the feature list

Ask a different question: what is one thing that goes wrong here that a camera could show?

Good first problems share three traits. They are visible from a camera you already have. They happen often enough to count in a month. Your team can already check them by hand, so there is a baseline to compare with.

## Use cases to consider, in order of readiness

| Use case | What a camera can show | What to settle before a test |
|---|---|---|
| Restricted zones and machine areas | A person entering a marked area | Zone shape, shifts when entry is allowed |
| PPE checks | A visible item such as a helmet or vest | Which item, which camera, what counts as a miss |
| Gate and vehicle records | A vehicle at the gate, its plate | Angle, lighting, who reviews exceptions |
| Dock and line counts | Objects crossing a defined line | Item type, direction, what counts as a repeat |
| Forklift and pedestrian crossings | A person near a moving truck | Agreed distance, view of the crossing |

Take [forklift and pedestrian crossings](/ai-video-analytics/safety) or [PPE vest detection on existing CCTV](/insights/ppe-vest-detection-existing-cctv) as examples of how narrow a first test should be.

## What PGAK has shown, and where it stops

Our [evidence page](/resources/evidence) lists recorded demonstrations with their conditions. Two relate to plants: a glove check on an existing overhead line camera, and a hot-work activity flagged beside flammable storage in PGAK's own test setup. Each is a recording of one scene. Neither proves how it would work on your cameras, and neither is a measured accuracy result.

The [capability register](/platform/capabilities) says the same in a table: most functions are marked as needing a site test before they can be called available. Use that as your checklist for any supplier, including us.

## Choose cameras before choosing software

Software cannot flag what the camera does not show. Walk the plant with a list of the cameras and, for each, note:

1. **Height and angle.** Is the camera looking at the event or at the ceiling?
2. **Light.** Check the view at the hardest time, such as a night shift or a bright dock door.
3. **Distance.** Can you see the object or person clearly at the place where the event happens?
4. **Obstruction.** Racking, machines and stacked goods hide people.
5. **Stream access.** Check the camera or recorder gives a stream over ONVIF or RTSP. See [RTSP explained for CCTV integration](/insights/rtsp-cctv-integration-explained).

![Step-by-step diagram: Choose cameras before choosing software. 1. Height and angle 2. Light 3. Distance 4. Obstruction 5. Stream access](/insights/figures/ai-video-analytics-manufacturing-plants-first-use-cases-1.webp)

Cameras that fail this walk are not a reason to give up. They are a reason to fix the view first.

## Plan the response, not only the alert

An alert nobody acts on changes nothing. Before the pilot, write down:

- who receives each alert, on which shift
- what they are expected to do, and in what time
- who reviews the clips weekly, and what decisions that review leads to
- where privacy applies, such as video of staff

Our post on [alert response ownership across many feeds](/insights/nobody-can-watch-120-camera-feeds) goes through this step.

## Run a short pilot on one area

1. **Pick one problem and one area.** One line, one gate, or one crossing.
2. **Record the baseline.** Count the real events by hand for a set period.
3. **Run the software on existing cameras.** No new hardware unless the view demands it.
4. **Review every flag.** Mark each as correct, false or unclear.
5. **Compare with the baseline.** Note what was missed.
6. **Decide.** Widen, change the setup or stop.

PGAK does not publish accuracy or savings figures for Ai Alerto. A pilot on your own cameras measures them against a recorded baseline. See the [AI video analytics overview](/ai-video-analytics) and the [safety solution page](/ai-video-analytics/safety), then [book an enterprise assessment](/enterprise-assessment).

## Frequently asked questions

### What can AI video analytics do in a manufacturing plant?

It can flag defined events on camera views, such as a person in a restricted zone, a missing PPE item, an object crossing a counting line or a vehicle at a gate. Each one must be tested on your own cameras, because lighting, angle and clutter change the result.

### Which use case should a plant start with?

Start with one problem that is visible on a camera you already have and that your team can already count by hand. Safety zones, PPE checks, gate and dock records are common first choices. Avoid starting with several at once.

### Do we need new cameras for video analytics in a factory?

Often not. Many existing IP cameras can supply a stream to analytics software over ONVIF or RTSP. Some views will be unsuitable because of height, glare or distance, so check each camera against the event you want.

### How do we know a plant pilot worked?

Agree a recorded baseline before the pilot, such as the events your team counted manually over the same period. Then compare what the software flagged against it, including misses and false alerts, before deciding to widen the rollout.

[Get a free enterprise security cost assessment](/enterprise-assessment).

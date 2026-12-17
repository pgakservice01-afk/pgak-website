---
title: "AI video analytics modules: which can run on existing CCTV"
metaTitle: "AI Video Analytics Modules for Existing CCTV Cameras"
date: "2026-12-17"
category: "Proactive Security"
excerpt: "AI video analytics modules are separate detection functions, such as intrusion or counting. See how to match each one to your cameras, and what to test first."
metaDescription: "AI video analytics modules explained: what each does, what your cameras must provide, how to test one on existing CCTV and how to read capability claims."
readTime: 6
image: "/insights/covers/ai-video-analytics-modules-existing-cctv.webp"
imageCaption: "Illustrative image; not a customer site."
faqs:
  - q: "What are AI video analytics modules?"
    a: "They are separate detection functions that run on video, such as intrusion in a zone, object counting across a line, or number-plate reading. A product usually sells them as individual modules, so you can switch on only those your site needs and test each one on its own."
  - q: "Can AI video analytics modules run on existing CCTV cameras?"
    a: "Often yes, if the cameras give a usable stream and the view suits the task. Camera angle, light, resolution at the working distance and a network path to the analytics server matter more than the camera brand. A site trial on your own cameras is the reliable answer."
  - q: "Do all modules need the same camera quality?"
    a: "No. Counting across a line and reading plates need a steady, well-framed view, while zone presence may tolerate a wider one. Each module has its own needs for height, angle, light and pixels on the subject, so check them per camera, not per site."
  - q: "How do I test a module before buying?"
    a: "Pick one camera and one clear task. Record a defined set of real events, run the module, and compare its output with what a person counts, including misses and wrong alerts. Agree who receives alerts and test that delivery separately from detection."
---

A vendor sends a brochure with twenty-two analytics functions. Your site has eight old cameras and one worry: after-hours entry at the back gate. How many of those functions do you need, and will they work on the cameras you already own?

This post explains what an analytics module is, what each one asks of a camera, and how to test one properly. It is written for site owners, installers and dealers.

## What a module is

A module is one detection function. Zone presence is a module. Counting objects across a line is another. Number-plate reading is another. Vendors bundle them in different ways, but the idea is the same: each module looks for one kind of event in the video.

Because modules are separate, their needs differ. A module that counts items at a loading bay does not need the same view as one that watches a fence. So the useful question is not "does the system have analytics?" It is "which module, on which camera, for which event?"

## Where modules run

Analytics can run on the camera, on a server at the site, or in the cloud. [Milestone compares server-based and cloud-based analytics, and notes the trade-offs in scaling each](https://www.milestonesys.com/articles/intelligent-video-analytics.md). For existing cameras of mixed age, a server at the site that reads each camera's stream is the common route, because it does not depend on the camera's own chip. Our comparison of an [AI NVR and an analytics box for existing IP cameras](/insights/ai-nvr-vs-analytics-box-existing-ip-cameras) covers the trade-off, and [adding AI to existing CCTV cameras](/insights/add-ai-to-existing-cctv-cameras) walks through the first checks.

## What each module asks of a camera

The table below is our own working checklist. It is a starting point, not a specification.

| Module | What the view must show | Common reason it fails |
|---|---|---|
| Zone presence / intrusion | The whole zone, with the people large enough to see | Camera set too high or too wide |
| Line crossing and counting | A steady view across the line, objects not stacked | Items overlap; camera moves |
| Number-plate reading | Plate at a fixed point, right angle, even light | Glare, speed, plate at a steep angle |
| PPE check | Person large in frame, front or side | Distance too long; poor light |
| Loitering | Zone plus a defined time limit | Queues and staff trigger it |
| Camera-feed health | Any stream | No tested alert destination |

Check pixels on the subject before anything else. Our guide to [camera resolution versus distance](/insights/camera-resolution-vs-distance) shows how to do it, and [where to place cameras for AI detection](/insights/where-to-place-cctv-cameras-for-ai-detection) covers height and angle.

## What is proven and what is not

Be careful with module lists. A name on a list is not evidence that it works on your site.

PGAK keeps a public [capability register](/platform/capabilities) that states this plainly. At the time of writing, PPE check, line counting, number-plate reading and hot-work detection are shown as a limited pilot, evidenced by a recorded demonstration of one scene. Intrusion, loitering, attendance exceptions and camera-feed health are shown as unverified, meaning they are evaluated per site. None is listed as available. The recorded demonstrations are on the [evidence page](/resources/evidence), each with its conditions and what it does not prove.

You can use the same standard on any vendor. Ask which of their modules have a recorded demonstration, what the conditions were, and what the demonstration does not show.

## How to test one module

1. **Choose one camera and one task.** For instance, after-hours entry at the back gate.
2. **Define the event.** Who or what counts, which zone, which hours.
3. **Collect real examples.** Include easy cases and awkward ones: rain, headlights, staff at odd hours.
4. **Run the module and compare.** Have a person review the same footage. Record hits, misses and wrong alerts separately.
5. **Test alert delivery.** Check that the right phone or desk gets the message, and how long it takes.
6. **Decide what response follows.** An alert nobody acts on is only noise.

Do not accept matching totals alone as proof. A module can reach the right count by two mistakes that cancel out.

## Choosing the first module

Start with the problem that costs you most and that one camera can see clearly. A single gate, one loading bay or one cash counter is a better trial than a whole site. Once one module works on one camera, add the next.

## What to ask a supplier

- Which stream does the module read from my camera, and at what resolution?
- Which exact modules do you offer, and which have a recorded demonstration?
- What views and lighting does each module need?
- How are alerts sent and how do you test them?
- What happens to video and events: where stored, for how long, who can view?

Keep the answers in writing. They become your acceptance test.

## Frequently asked questions

### What are AI video analytics modules?

They are separate detection functions that run on video, such as intrusion in a zone, object counting across a line, or number-plate reading. A product usually sells them as individual modules, so you can switch on only those your site needs and test each one on its own.

### Can AI video analytics modules run on existing CCTV cameras?

Often yes, if the cameras give a usable stream and the view suits the task. Camera angle, light, resolution at the working distance and a network path to the analytics server matter more than the camera brand. A site trial on your own cameras is the reliable answer.

### Do all modules need the same camera quality?

No. Counting across a line and reading plates need a steady, well-framed view, while zone presence may tolerate a wider one. Each module has its own needs for height, angle, light and pixels on the subject, so check them per camera, not per site.

### How do I test a module before buying?

Pick one camera and one clear task. Record a defined set of real events, run the module, and compare its output with what a person counts, including misses and wrong alerts. Agree who receives alerts and test that delivery separately from detection.

[Ask for a free feasibility check](#dealer).

---
title: "Video Analytics Pilot: Choosing Sites and Success Criteria"
metaTitle: "Video Analytics Pilot: Sites and Success Criteria"
date: "2026-12-28"
category: "Buying Guide"
excerpt: "A video analytics pilot fails when nobody wrote down what success means. How to pick pilot sites, record a baseline and agree the pass mark before day one."
metaDescription: "Video analytics pilot on existing CCTV: pick the sites, check cameras and bandwidth, record a baseline and agree the pass rule before it starts."
readTime: 5
image: "/insights/covers/video-analytics-pilot-site-success-criteria.webp"
faqs:
  - q: "How many sites should a video analytics pilot cover?"
    a: "Enough to test the plan without hiding problems: usually one site where the problem is worst, one typical site and one difficult site. Where you can, keep a similar site unchanged as a comparison. More sites slow the review and blur the result."
  - q: "What should be decided before a video analytics pilot starts?"
    a: "The event being tested, the baseline from your own records, the pass mark and the stop rule, agreed with security, operations and finance. If these are written after the pilot, the result will be argued instead of read."
  - q: "How long should a video analytics pilot run?"
    a: "Long enough to cover the events you care about on the shifts that matter, including nights or weekends if the problem happens then. Set the end date at the start, and review at fixed points instead of when someone remembers."
---

The pilot ran for six weeks. At the review, security said it worked. Operations said it was noisy. Finance asked what "worked" meant. Nobody had written it down.

This is the usual way a video analytics pilot fails. The technology is rarely the first problem. The pilot has no site logic, no baseline and no pass mark. This post is for security heads, operations heads and CFOs who are about to run one on existing CCTV.

## Pick the sites for a reason

Do not pick the easiest site. Do not pick the one with the best cameras, either. A pilot that only runs where everything is ideal tells you little about the other sites. A good pilot set has three kinds of site:

- **The problem site.** Where the losses, incidents or delays you want to cut are highest.
- **A typical site.** Where cameras, lighting and staffing look like most of your estate.
- **A hard site.** Where something is difficult, such as an outdoor yard, a dim corridor or a long cable run.

![Checklist: Pick the sites for a reason. The problem site; A typical site; A hard site](/insights/figures/video-analytics-pilot-site-success-criteria-1.webp)

If you can, keep one similar site unchanged. Comparing it with a pilot site helps you separate the effect of the pilot from other changes, such as new staff or a seasonal rush.

## Check the cameras before you commit

Analytics reads the video your cameras give it. If the view is poor, the result will be poor. Before choosing the pilot cameras, walk the site and check these:

1. Each camera shows the area where the event happens.
2. The subject is large enough in the picture to judge.
3. Light is acceptable at the hours that matter.
4. The camera can give a stream to the analytics software.
5. The network can carry the stream, and any alerts out of the site.
6. Someone is named to receive and act on alerts.

![Step-by-step diagram: Check the cameras before you commit. 1. Each camera shows the area where the event happens 2. The subject is large enough in the picture to judge 3. Light is acceptable at the hours that matter 4. The camera can give a stream to the analytics software 5. The network can carry](/insights/figures/video-analytics-pilot-site-success-criteria-2.webp)

Item five is often missed. Alerts and live viewing depend on the upload speed from the site, which is usually lower than the download speed on the line. Our guides on [integrating existing CCTV with analytics](/insights/integrate-existing-cctv-with-ai-analytics-checklist) and [choosing the processing location](/insights/edge-analytics-cctv-processing-location) cover these checks in more detail.

## Record a baseline first

A baseline is what happens today, in your own records, before anything changes. Without it, a pilot cannot show improvement. Use the records you already keep:

- Incident or loss registers for the event being tested
- Time taken to find and review footage after an incident
- Guard or control room logs for alerts and responses
- Dispatch, gate or attendance records, if the event touches them

Be honest about weak numbers. If the register is incomplete, say so and mark it. A weak baseline is better than an invented one, and a finance team will trust a case that admits it.

## Write the success criteria before day one

Success criteria turn a pilot into a test. Agree them in writing with security, operations and finance. A simple table does the job:

| Measure | Baseline source | Decide before the pilot |
|---|---|---|
| Events found | Incident register | The pass mark |
| Wrong alerts | Reviewer log | The most you will accept |
| Response time | Control room log | The target |
| Review effort | Time sheet | The expected change |
| Stop rule | Steering group | What ends the pilot early |

We leave the actual numbers out on purpose. They depend on your sites, your event and your risk. What matters is that each number is written down before the pilot starts and cannot be moved after the results come in. Keep cash effects and time effects in separate columns, as our [CFO business case guide](/insights/ai-video-analytics-business-case-cfo) explains.

## Treat demonstrations as a starting point

Any vendor, including PGAK, will show a clip of the function working. A recorded demonstration shows that a function ran under the conditions on the clip. It does not show that it will run on your camera at your site.

PGAK's [evidence page](/resources/evidence) states this on each recorded demonstration, with its conditions and limits. The [capability register](/platform/capabilities) gives the state of each function, and many are "limited pilot" or "unverified". That is why the pilot has to test your cameras, with your pass mark. PGAK also publishes a [pilot evaluation worksheet](/resources/evaluation-method) you can adapt.

## Run it with fixed review points

Set the end date at the start. Then agree review points, for example weekly for the first month. At each one, look at three things:

- Events the system found and events it missed
- Alerts that were wrong, and why
- Whether the people who should respond actually did

Log changes to camera angles, zones or settings, with the date. If you change something mid-pilot, the results before and after are not directly comparable, and the log tells you where to split them.

## Decide at the end, and write down why

At the end, compare the results with the pass mark and apply the stop rule. There are three honest outcomes: proceed, proceed with changes, or stop. Stopping on one site is a valid result. A pilot that can say "not at site X" is more believable than one that says yes everywhere.

Write the decision and its reasons in one page, with the tables attached. If you proceed, the pilot sites become the template for the rollout.

To see how a pilot on your existing CCTV would be scoped, read about [AI video analytics for enterprises](/ai-video-analytics). PGAK measures any benefit against your recorded baseline during the pilot, not before it.

## Frequently asked questions

### How many sites should a video analytics pilot cover?

Enough to test the plan without hiding problems: usually one site where the problem is worst, one typical site and one difficult site. Where you can, keep a similar site unchanged as a comparison. More sites slow the review and blur the result.

### What should be decided before a video analytics pilot starts?

The event being tested, the baseline from your own records, the pass mark and the stop rule, agreed with security, operations and finance. If these are written after the pilot, the result will be argued instead of read.

### How long should a video analytics pilot run?

Long enough to cover the events you care about on the shifts that matter, including nights or weekends if the problem happens then. Set the end date at the start, and review at fixed points instead of when someone remembers.

[Get a free enterprise security cost assessment](/enterprise-assessment).

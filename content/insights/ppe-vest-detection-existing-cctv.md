---
title: "Safety vest detection with existing CCTV: what it can see"
metaTitle: "Safety Vest Detection on CCTV: What It Can See"
date: "2026-11-26"
updated: "2026-12-30"
category: "Monitoring"
excerpt: "Thinking of checking reflective jackets and safety vests with the cameras you already have? Here is what a vest check needs from the camera view, and how to test it before you rely on it."
metaDescription: "Can existing CCTV check safety vests and reflective jackets? See what camera angle, distance and light a vest check needs, and how to test it on your site."
readTime: 7
image: "/insights/covers/ppe-vest-detection-existing-cctv.webp"
imageCaption: "Illustrative factory entrance; not a PGAK installation or PPE detection test."
faqs:
  - q: "Can existing CCTV cameras detect safety vests?"
    a: "Sometimes. First confirm that the proposed software and camera configuration support the vest types you need to check. Then test body visibility, angle, distance, lighting, movement and video quality on representative recordings. A suitable view alone does not establish support or accuracy. Keep human safety supervision and the agreed review process in place."
  - q: "Does vest detection replace a safety supervisor?"
    a: "No. A vest alert is a prompt for a person to look at the video and act. Supervisors still decide what a missing vest means, because a worker may be in a permitted area or may have just removed it. The software only points to where to look."
  - q: "What conditions make vest detection harder?"
    a: "Distance, a camera mounted too high, backlight at a gate, dust, rain, night footage, and people overlapping each other can all reduce clarity. Vests in unusual colours or covered by another layer can also be difficult. Run the test in the worst conditions you expect, not only in the best."
---

## The question behind the camera

A supervisor walks the yard and sees a worker without a reflective jacket near moving vehicles. He tells the worker. Ten minutes later it happens again at another gate. Nobody can stand at every gate all day.

So the question comes up: can the cameras we already have check for safety vests? The answer depends on the supported software, camera configuration and view together. This guide explains what to confirm, where a visual check can fail, and how to evaluate it alongside existing safety procedures.

## What a vest check actually does

A supported application can evaluate visible equipment on detected people within a configured area. People or vests may be missed, obscured or classified incorrectly. Confirm the supported vest classes, rule and event output before testing; a missing-vest indication is a prompt for review, and an unclear view is not proof that a vest is absent.

Two things matter here.

- It is a visual guess about what the camera sees, not a fact about the worker.
- It runs on a chosen zone and a chosen rule. "Vest required at the loading gate" is a rule. "Check everyone everywhere" is not a good rule to start with.

PGAK's published PPE demonstration covers one class, gloves, on an existing overhead line camera, and states its conditions. See the [PPE detection guide](/features/guides/ppe-detection) for what that recording does and does not show. It is not a claim about vests on your site, and any vest check needs its own test.

## What the camera view must give you

Image quality, equipment appearance, application support and configuration can all affect the result. A still frame helps screen the view, but representative recordings are needed to assess movement and missed or incorrect observations. Start with these questions.

- **Can you see the upper body clearly?** If people appear as small figures far away, the vest may be only a few pixels wide.
- **Does the angle show the equipment being checked?** An overhead or steep view may hide relevant parts of the body. Review the selected application guidance and actual walking or working positions; a fixed mounting height alone does not establish suitability.
- **What is behind the person?** A bright sky or open gate behind a walking person can turn them into a dark shape.
- **How many people overlap?** At shift change, workers walk in a group and cover each other.

![Checklist: What the camera view must give you. Can you see the upper body clearly?; Does the angle show the equipment being checked?; What is behind the person?; How many people overlap?](/insights/figures/ppe-vest-detection-existing-cctv-1.webp)

You can estimate how far a camera can see useful detail with the [resolution and distance guide](/insights/camera-resolution-vs-distance). It is a good first filter before you test anything.

## Where vest detection struggles

Plan for these cases before you trust any alert.

- **Night and low light.** Infrared video loses colour. Reflective material can glare in an infrared picture and look different from daytime. See [how to test CCTV night vision](/insights/how-to-test-cctv-night-vision) for a way to check your own cameras after dark.
- **Rain, dust and fog.** A dirty lens or heavy dust softens the picture.
- **Other layers.** A coat over a vest, or a vest worn under a jacket, may hide it.
- **Colour and style.** Vests come in different colours and designs. Tell the supplier which ones your site uses, and test those exact ones.
- **Look-alikes.** An orange or yellow shirt may be taken for a vest in some scenes.

None of this means the idea is poor. It means the first test should include your hardest conditions, not your easiest.

## How to test a vest check on your site

Keep the test small and written down.

1. **Pick one place.** A gate, a loading bay or a walkway where the rule is clear and the camera is fixed.
2. **Write the rule.** For example: "Anyone walking on this path between 6 am and 8 pm must wear a vest."
3. **Agree a representative sample.** Use authorized footage covering the working positions, vest styles, lighting and obstructions relevant to the proposed rule. Agree sample size and conditions with the reviewer; one shift is not a universal acceptance standard. Keep required protection in place and do not stage unsafe activity.
4. **Create an independent reference.** Have an authorized reviewer mark the eligible passages or events, visible vest status and cases that cannot be judged. Record unavailable video separately. Do not infer a missing vest from an obscured upper body.
5. **Compare events and alerts.** Match outputs to the independent reference, keeping correct observations, wrong alerts, missed eligible events and unresolved cases separate. Check event delivery and acknowledgement as well as the detection result.
6. **Set acceptance and review rules before testing.** Agree how results will be judged, who reviews unresolved events, what happens when the system or camera is unavailable and who accepts the configuration. Analytics does not replace protective equipment, supervision or other safety controls.

![Step-by-step diagram: How to test a vest check on your site. 1. Pick one place 2. Write the rule 3. Agree a representative sample 4. Create an independent reference 5. Compare events and alerts 6. Set acceptance and review rules before testing](/insights/figures/ppe-vest-detection-existing-cctv-2.webp)

The [evaluation method](/resources/evaluation-method) page describes how PGAK approaches testing in general. For safety rules, never treat a clean test day as proof that every future day will be the same.

## Read the vest test results one passage at a time

Before comparing a supplier's alert count with a supervisor's notes, agree what one event means. For example, count one eligible passage through a marked gate during the agreed test window. Keep repeated alerts for that passage in a separate log. A passage with an obscured upper body may be unassessable. Record it as such instead of assuming the vest was absent.

Have an authorised reviewer label each assessable passage from the permitted reference recording. Then match alerts to those passages using the agreed time window. Keep correct alerts, false alerts, missed eligible events and correctly quiet passages separate. Record unmatched alerts and missing video for review.

### A worked example for a discussion

Suppose a hypothetical sample has 12 assessable passages. The reviewer marks three as missing the required vest and nine as wearing it. The system produces three matched alerts. Two match missing vests and one matches a person wearing a vest. One missing-vest passage had no alert. The other eight compliant passages had no alert.

| Review category | Illustrative count |
| --- | --- |
| Correct alerts | 2 |
| False alerts | 1 |
| Missed missing-vest passages | 1 |
| Correctly quiet passages | 8 |

In this example, two of three matched alerts are correct. Two of three missing-vest passages produced an alert. These measures answer different questions. If two further passages were unassessable, record those separately and explain why. The example is arithmetic only and does not describe a PGAK test or product performance.

### Decide what happens next

Review obscured views, duplicates, unmatched alerts and gaps in the reference recording with the site safety lead. Record the camera, software version, rule, sample conditions and reviewer. Agree the acceptance criteria before a representative test and retain the unresolved cases. Do not use a clean sample to promise future results or replace safety supervision.

See the [PPE detection feature guide](/features/guides/ppe-detection). To discuss a scoped site review, [request an assessment](/free-audit). Installers can use the [partner route](/partner-program).

The [NIST AI Risk Management Framework](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf) provides context for evaluating errors and human review under representative conditions.

## Who looks at the alert, and what happens next

An alert that nobody reads is no better than no alert. Decide these points early.

- Who gets the alert, and on which device?
- How quickly should they look at the video?
- What do they do if a vest is truly missing? Speak to the worker, call a supervisor, stop vehicles?
- What do they do if the alert is wrong? Is there a simple way to note it so the rule can be reviewed?

Workers should also know the cameras are used for this purpose. If you record people at work, read [what you may and may not record](/insights/cctv-workplace-privacy-india) and decide who may view the footage. A safety check should help workers, not feel like a trap.

## Should you do it with the cameras you have?

An assessment should first confirm the proposed application, supported PPE classes, camera model and firmware, stream access and processing arrangement. Then review the actual view and representative conditions. A clear gate image is a useful starting point, not confirmation that vest detection is supported or reliable; record any required equipment or layout changes in the scope.

Start with one defined area and rule, a representative agreed sample, and an accepted reviewer. Record the result and unresolved limits before considering a wider scope.

## Frequently asked questions

### Can existing CCTV cameras detect safety vests?

Sometimes. First confirm that the proposed software and camera configuration support the vest types you need to check. Then test body visibility, angle, distance, lighting, movement and video quality on representative recordings. A suitable view alone does not establish support or accuracy. Keep human safety supervision and the agreed review process in place.

### Does vest detection replace a safety supervisor?

No. A vest alert is a prompt for a person to look at the video and act. Supervisors still decide what a missing vest means, because a worker may be in a permitted area or may have just removed it. The software only points to where to look.

### What conditions make vest detection harder?

Distance, a camera mounted too high, backlight at a gate, dust, rain, night footage, and people overlapping each other can all reduce clarity. Vests in unusual colours or covered by another layer can also be difficult. Run the test in the worst conditions you expect, not only in the best.

[Ask for a free feasibility check](#dealer).

---
title: "Data Centre Tailgating: What CCTV Checks at the Entry"
metaTitle: "Data Centre Tailgating: CCTV Checks at Entry"
date: "2027-01-02"
category: "Proactive Security"
excerpt: "A badge opens the door, but two people walk through. What CCTV can and cannot show at a data centre mantrap or entry vestibule, and how to test it before an audit."
metaDescription: "Data centre tailgating: what CCTV at a mantrap or entry can show, where it falls short, and a test plan for security and IT heads before an audit."
readTime: 5
image: "/insights/covers/data-centre-tailgating-mantrap-cctv-checks.webp"
imageCaption: "Illustrative image; not a customer site."
faqs:
  - q: "Can CCTV stop tailgating at a data centre entry?"
    a: "No. A camera records and can raise an alert, but it does not hold a door shut. Physical controls such as a mantrap or turnstile stop a second person. CCTV helps you review who passed on one badge and supports the guard's response."
  - q: "Where should cameras go at a data centre mantrap?"
    a: "Place one camera so it sees the outer door, the inside of the vestibule and the inner door in one view if possible. Use a second camera for faces at the reader. Check the view at night and with a door held open."
  - q: "How do I test tailgating detection before buying?"
    a: "Run a scripted test at your own entry. Have staff walk through on one badge, with a trolley, with a held door and in a group. Count what is recorded, what is alerted and how long each alert takes to reach a person."
---

A technician badges in at the outer door of a data hall. A second person steps in behind, head down. The reader logged one entry. The door log is clean. Your audit question is simple: who was the second person?

This post is for security heads, IT heads and facility managers at data centres and server rooms. It covers what CCTV can and cannot show at an entry or mantrap, and how to test your own cameras before an auditor asks.

## A badge log counts cards, not people

A card reader checks a credential. It does not check how many people passed. That gap is what tailgating uses: one badge, two bodies, or a door held open for a colleague.

Mantraps and turnstiles exist to close the gap physically. Cameras come in where the physical control cannot be complete, such as a staff door, a loading dock or a door that is propped during maintenance. Video gives you the answer to "who else was there?" after the fact, and with analytics it may give an earlier warning.

## What CCTV can show at the entry

Used well, cameras at the entry give you four things:

| Question | What the camera can show | Limit |
|---|---|---|
| Did two people pass on one badge? | Two bodies against one reader event | Needs the clip time tied to the log |
| Was the door held open? | The door state and who held it | Needs a clear door view |
| Who was the second person? | A face or a badge worn at chest level | Depends on pixel density and light |
| Did anyone carry equipment out? | A bag, box or trolley at the exit | A rough view, not an inventory |

Treat the clip as evidence that a person then reviews. It is not a finding on its own.


## What CCTV cannot do

Be plain about the limits before you write them into a policy:

- **It cannot hold a door shut.** Only a mantrap, turnstile or interlock does that.
- **It cannot name the second person** unless the face is clear enough and a separate process matches it to a list.
- **It cannot see a blind corner** inside the vestibule or behind a rack row.
- **It can fail when you need it,** through a recorder fault, a power cut or a clock that has drifted.

![Checklist: What CCTV cannot do. It cannot hold a door shut; It cannot name the second person; It cannot see a blind corner; It can fail when you need it](/insights/figures/data-centre-tailgating-mantrap-cctv-checks-1.webp)

PGAK does not claim tailgating detection as an available function. The [capability register](/platform/capabilities) lists what has a dated demonstration and at what state, and the [tailgating guide](/features/guides/tailgating) explains the general approach and what a feasibility check would measure on your own doors.

## Where to put the cameras

Before you rely on a view, check these:

1. **One camera for the whole vestibule**, seeing the outer door, the space between the doors and the inner door.
2. **One camera at the reader** for faces and badge height, at a distance your lens supports.
3. **A view of the door edge**, so a held-open door is visible.
4. **Lighting that stays steady**, so a dim vestibule does not turn people into silhouettes.
5. **Clocks set from one source**, so a clip matches the door log to the second.

![Step-by-step diagram: Where to put the cameras. 1. One camera for the whole vestibule 2. One camera at the reader 3. A view of the door edge 4. Lighting that stays steady 5. Clocks set from one source](/insights/figures/data-centre-tailgating-mantrap-cctv-checks-2.webp)


The [CCTV lens calculator](/calculators/cctv-lens) helps you check a lens against a distance, and our post on [pixel density targets for gates, faces and plates](/insights/cctv-pixel-density-targets-gates-faces-plates) explains what detail a view needs.

## A scripted test you can run this week

Do not judge a system by a demo. Run a short script at your own entry, with the site's security lead present:

- **One person, one badge.** The normal case, to see the baseline.
- **Two people, one badge.** One follows closely, then at a distance.
- **A door held open.** For a few seconds, then longer.
- **A trolley or a box.** To see whether a carried item is mistaken for a person.
- **A group of three.** A common case at shift change.

Record what each test produced: the clip, any alert, and the minutes from event to a person seeing it. The same method is in our [evaluation method](/resources/evaluation-method). The [security solution page](/ai-video-analytics/security) shows how analytics fits a wider site plan.

## Work with your access control, not around it

Video helps most when it is matched to the door log. Ask your access control team whether reader events can be exported with timestamps, and whether the recorder clock is checked regularly. Without that match, a reviewer scrolls footage by hand.

Footage of staff entering a controlled room is personal data. Limit who can view it and set a retention period. Our post on [CCTV footage retention in India](/insights/cctv-footage-retention-period-india) covers the questions to settle first.

## Frequently asked questions

### Can CCTV stop tailgating at a data centre entry?

No. A camera records and can raise an alert, but it does not hold a door shut. Physical controls such as a mantrap or turnstile stop a second person. CCTV helps you review who passed on one badge and supports the guard's response.

### Where should cameras go at a data centre mantrap?

Place one camera so it sees the outer door, the inside of the vestibule and the inner door in one view if possible. Use a second camera for faces at the reader. Check the view at night and with a door held open.

### How do I test tailgating detection before buying?

Run a scripted test at your own entry. Have staff walk through on one badge, with a trolley, with a held door and in a group. Count what is recorded, what is alerted and how long each alert takes to reach a person.

[Get a free enterprise security cost assessment](/enterprise-assessment).

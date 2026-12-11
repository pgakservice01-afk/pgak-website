---
title: "Is AI CCTV legal in India? Consent and the DPDP Act"
date: "2026-08-30"
updated: "2026-10-10"
category: "Compliance"
excerpt: "Plan workplace CCTV around its purpose, identifiable footage, access and retention. Separate detection from recognition, and check the applicable rules and commencement dates."
metaDescription: "Review workplace CCTV purpose, identifiable footage, access and retention. Check detection, recognition and phased DPDP requirements with your adviser."
readTime: 8
image: "/insights/covers/is-ai-cctv-legal-in-india-dpdp-act.webp"
faqs:
  - q: "Is CCTV legal in workplaces in India?"
    a: "A workplace CCTV proposal needs a review of its purpose, location, people recorded, access and applicable rules. The DPDP Act is not a blanket permission for a particular installation. Video can contain personal data without face recognition. Its commencement is phased; see the dated note and ask your adviser to assess the actual deployment."
  - q: "Do I need employee consent for face recognition attendance in India?"
    a: "You need, at minimum, clear notice of what is collected and why, and a defined and proportionate purpose. Whether signed consent is strictly required depends on which basis you rely on under the DPDP Act, 2023 — the Act contains a legitimate-uses provision covering employment purposes that many summaries overlook. The safe operating posture, and the one we build for, is enrolled-only and consent-based: nobody is in the face database unless they were enrolled deliberately and told why. Confirm your specific basis with your own legal counsel."
  - q: "Can AI CCTV recognise people who are not employees?"
    a: "For an enrolled-person workflow, ask how enrolment, matching and unknown-person handling are configured and tested. Do not assume every person outside the enrolled set will always remain unmatched. Detection without a returned name can still involve identifiable footage or linked records. Assess the actual system and data handling with your adviser."
  - q: "Is audio recording on CCTV legal in India?"
    a: "Audio is treated much more strictly than video, and covert recording of conversations carries risks that ordinary video surveillance does not. Most workplace deployments deliberately leave audio off. If you are considering recording sound, take specific legal advice first rather than treating it as a camera setting."
---
> **Update, 10 October 2026.** The Digital Personal Data Protection Act's main duties on businesses — notices, consent, security safeguards, breach reporting and people's rights over their data — apply at the end of an eighteen-month phase-in that began when the DPDP Rules were notified in November 2025, which puts them in May 2027 ([PIB explainer, 17 November 2025](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf)). Where this article describes those duties, read them as what to prepare for, not as already enforceable. A revised version of this article is with a legal reviewer. This is general information, not legal advice.

**Start with the actual deployment: its purpose, camera views, people recorded, access and retention. AI analysis does not by itself settle legality. Ordinary video may already contain personal data where someone is identifiable; a name-returning recognition feature is not the only way this can happen. Detection, counting and recognition describe different outputs, while the identifiable material retained around those outputs also needs review.**

*This is a practitioner's summary of how the question comes up in deployments, not legal advice. Data protection obligations turn on your specific facts, and the rules under the DPDP Act have been phasing in — take your own counsel before you rely on any of it.*

Factory and warehouse owners can receive conflicting advice about face-based attendance. A blanket assurance or objection does not resolve the particular deployment; give your adviser the actual purpose, configuration and data-handling facts.

## What the law actually starts from

Two separate things are going on when a camera watches a workplace.

**Video of a space** still needs a purpose and privacy review. Consider who may be recorded, what is visible, whether audio is enabled, and who can access or retain the material. Avoid intrusive views, and have your adviser assess the proposed locations and applicable rules. Common use of workplace CCTV does not establish that a particular placement or recording practice is appropriate.

**Personal data about identifiable individuals** is the part the DPDP Act, 2023 addresses. A face template can identify a person, but a wide yard view may also do so through the image or linked records. Assess the actual footage and associated data rather than treating the camera angle as an exemption. Read the duties discussed here with the staged-commencement note above.

The Act's underlying logic is not exotic. Collect for a stated purpose. Tell people. Don't collect more than the purpose needs. Don't keep it forever. Keep it secure.

## The distinction that decides most of it

Almost every compliance conversation we have resolves once this is on the table:

| | What the system does | Is anyone identified? |
|---|---|---|
| **Detection** | Registers a configured event, such as a person entering a zone | A name is not required; retained footage or linked records may still identify someone |
| **Counting** | Reports a count for the configured passage or area | A name is not required; retained footage or linked records may still identify someone |
| **Recognition** | Matches a face against a database of enrolled people and returns a name | **Yes** |

A yard-presence question may be answered without returning a name. Check whether the proposed system also stores identifiable images, event clips or linked records. A nameless alert or total does not, by itself, establish that the surrounding processing has fewer legal obligations.

This is worth knowing before you buy, because it means you can often get the outcome you actually want with a much lighter footprint. If the goal is perimeter security, you do not need a face database at all.

## Where face recognition genuinely comes in

Two use cases usually justify it: attendance, and knowing whether a person in a sensitive area is a person who belongs there.

If the site already uses a biometric punch machine, document how the proposed system changes capture, enrolment, records and access. A site moving from a paper register has a different starting point. Existing data collection does not, by itself, justify a new collection method or purpose.

The posture we build for, and would recommend to anyone regardless of vendor:

- **Enrolment scope checked.** Specify whose reference templates may be enrolled and verify how the proposed system handles other people, temporary detections and retained images. An enrolled-only design requirement is not proof that every output is correct or every image anonymous.
- **Told, in writing, in a language people read.** What is collected, why, who sees it, how long it is kept. A notice on the gate and a line in the joining formalities, not a clause buried in an English-language contract nobody was given a copy of.
- **Purpose-limited.** Attendance data used for attendance and payroll. Not quietly repurposed into productivity surveillance, because that is a different purpose and needs its own justification.
- **Retention that ends.** Face templates deleted when someone leaves. This is the step most often skipped and the easiest to get wrong.
- **Access controlled.** HR sees attendance. The whole office does not.

On consent specifically, there is a nuance that most generic articles miss: the DPDP Act does not treat consent as the only lawful basis. It sets out certain legitimate uses, including purposes connected to employment and to safeguarding an employer from loss or liability. Whether your particular deployment sits inside that provision or needs express consent is exactly the kind of question to put to your own counsel with your own facts — but do not accept a flat "you must have signed consent from every employee" or a flat "employers are exempt" from a vendor. Both are oversimplifications, and the person selling you cameras is not your lawyer.

## What you should ask any AI CCTV vendor

Five questions. The answers tell you a lot, quite quickly.

1. **Where is the video processed?** Map the actual devices, recipients, remote access and retained copies. Compare the proposed local and hosted arrangements; processing location alone does not establish a smaller privacy footprint or fewer obligations. [Review the reliability dependencies too](/insights/does-ai-cctv-work-without-internet).
2. **What exactly is stored, and for how long?** "Video" is not an answer. Ask specifically about face templates, event records and clips, each with a retention period.
3. **Who can see it?** Ask to see the actual permission model, not a promise.
4. **Can we run detection without recognition?** If the answer is no, you are being sold more data collection than you may need.
5. **What happens when an employee leaves?** If there is no deletion process, there is no retention policy — there is just a database growing forever.

A vendor who has done this in Indian workplaces will have crisp answers. One who hasn't will tell you it is all perfectly legal and move on.

## The practical checklist

If you are deploying this quarter, this is the short version of getting your house in order:

- Write down, for each camera, what it is for. This is your purpose record and it takes an hour.
- Put up visible notice where cameras operate, in the languages your workforce actually reads.
- Keep cameras out of washrooms, changing areas and rest spaces. No exceptions, no matter what someone is stealing.
- Leave audio off unless you have taken specific advice.
- Decide retention periods before go-live, not after.
- Separate attendance access from security access.
- Have the whole thing looked at by your own legal counsel before enrolment starts, not after the first dispute.

None of this is onerous, and most of it is documentation you should have anyway. The businesses that get into trouble are rarely the ones that thought about it and got a detail wrong — they are the ones that never wrote anything down.

## The short version

There is no blanket legality conclusion for an unspecified AI CCTV or workforce-recognition deployment. Review the actual purpose, identifiable data, access and retention with your adviser, including applicable law and commencement dates. Detection or counting can avoid a name-returning feature, but does not automatically make the associated footage anonymous.

If you want to talk through what your site actually needs — including whether you need face recognition at all, which for a lot of perimeter and theft problems you don't — [tell us what you're trying to prevent](/#assessment) and we'll be straight about the lightest thing that solves it.

*Again: practitioner's summary, not legal advice. Your counsel gets the final word.*

## Sources

- [The Digital Personal Data Protection Act, 2023](https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf) — the Act as published in the Gazette of India, hosted by the Ministry of Electronics and Information Technology. Section 7 sets out the legitimate uses this article refers to.
- [DPDP commencement notification, G.S.R. 843(E), 13 November 2025](https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf) — the official staged-commencement schedule.
- [Ministry of Labour and Employment](https://www.labour.gov.in/) — central labour legislation and the rules that govern workplace records.

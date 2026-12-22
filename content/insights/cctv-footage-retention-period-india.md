---
title: "CCTV footage retention period in India: plan days and test retrieval"
metaTitle: "CCTV Footage Retention in India: Days and Retrieval"
date: "2026-12-22"
category: "Compliance"
excerpt: "Plan a CCTV retention period, check recording gaps and verify a playable export. Includes a worked storage example and a retrieval acceptance record."
metaDescription: "CCTV footage retention in India: distinguish site requirements from storage estimates and use a practical checklist to verify recording and export."
readTime: 5
image: "/insights/covers/cctv-footage-retention-period-india.webp"
imageCaption: "Illustrative image; not a customer site."
faqs:
  - q: "How long should CCTV footage be kept in India?"
    a: "The Supreme Court order dated 2 December 2020 addresses 18-month storage for police stations, with a qualified equipment-availability provision. It does not set a general period for every private premises. Identify applicable rules and preservation requirements for your site before setting a documented period."
  - q: "Is there a legal minimum CCTV retention for a shop?"
    a: "This article does not establish a universal shop retention minimum. Confirm applicable local or sector-specific requirements, licence conditions and preservation directions for your particular premises with the responsible authority or legal adviser."
  - q: "Does a longer retention period need a bigger hard disk?"
    a: "Yes. Disk size grows in step with the number of days kept. Doubling the days doubles the footage, so a 60-day plan needs twice the disk of a 30-day plan at the same bitrate and recording hours."
  - q: "Should old CCTV footage be deleted?"
    a: "Use a documented retention and review policy appropriate to the purpose and applicable requirements. Before authorising deletion or overwriting, check whether footage must be preserved for a complaint, investigation, court direction or other lawful requirement. Keep access restricted and record who is responsible."
---

A dispute comes up on day 40. A customer says a payment was made, or a stock count is short. You open the recorder and the oldest footage is from day 28. The retention period was never chosen, so the disk size chose it.

This post helps you pick a number on purpose. It covers what the sources say for India, where they stop, and how many days of footage a disk really holds.

## What is clear: police stations

The Supreme Court's [2 December 2020 order in Paramvir Singh Saini v. Baljit Singh](https://api.sci.gov.in/pdfdate/index1.php?dno=133462020&dt=2020-12-02&filename=supremecourt%2F2020%2F13346%2F13346_2020_33_1501_24909_Judgement_02-Dec-2020.pdf) addresses police stations and specified investigating agencies. Paragraph 17 requires storage for 18 months. Its equipment-availability provision called for the maximum available period, at least one year, while requiring upgrades to 18-month capability when available. That is a dated, qualified direction, not a general one-year alternative or a retention rule for every shop or home.

For a police-station installation, check the operative orders and current compliance requirements with the responsible authority before specifying equipment.

## What is not clear: shops, offices and homes

The police-station order above does not set a general retention period for shops, offices or homes. Before choosing a period, identify the requirements for the actual premises and purpose, including any applicable local or sector-specific rule, licence condition, investigation or court preservation direction. Confirm these with the responsible authority or legal adviser; this article is not an exhaustive review of private-premises requirements.

Footage can identify people. Document why it is kept, who may access it and when retention is reviewed. Check applicable privacy and preservation requirements for the actual use before authorising deletion or overwriting; a general preference for shorter storage does not override a duty to preserve evidence.

## How to choose a number

Ask three questions.

1. **How long before you notice a problem?** A shop that counts stock weekly finds a loss faster than a godown counted twice a year.
2. **How long do disputes take to arrive?** Payment and staff disputes often surface weeks later.
3. **Which requirements apply?** Record any applicable minimum, limit or preservation direction, and agree the period with the responsible person before configuring storage.

![Step-by-step diagram: How to choose a number. 1. How long before you notice a problem? 2. How long do disputes take to arrive? 3. Which requirements apply?](/insights/figures/cctv-footage-retention-period-india-1.webp)

Use a period justified by those requirements and the documented purpose. The examples below compare storage sizes; they do not recommend a retention period.

## What each retention period costs in disk

Disk need is simple arithmetic: bitrate times hours recorded times days kept. We used our [CCTV storage calculator](/calculators/cctv-storage) with illustrative inputs: eight cameras, each recorded at 2 Mbps for 24 hours a day, with four-fifths of the disk usable.

| Days kept | Footage recorded | Disk needed (four-fifths usable) |
| --- | --- | --- |
| 7 | 1.21 TB | 1.51 TB |
| 15 | 2.59 TB | 3.24 TB |
| 30 | 5.18 TB | 6.48 TB |
| 60 | 10.37 TB | 12.96 TB |
| 90 | 15.55 TB | 19.44 TB |

![Comparison: What each retention period costs in disk. Columns: Days kept, Footage recorded, Disk needed (four-fifths usable). Rows: 7; 15; 30; 60; 90](/insights/figures/cctv-footage-retention-period-india-2.webp)

Each camera writes 21.6 GB a day at 2 Mbps, so eight cameras write 172.8 GB a day. Your own bitrate is on the recorder's stream settings. Use that figure, not ours. If usable storage is insufficient, a system configured to overwrite may retain fewer days; other configurations can stop recording or report a storage error. Check the actual behaviour and capacity instead of assuming the written target is being met.

## Check what your recorder really holds

Set a review interval with the responsible team. At handover, and again at the agreed interval, record the result for each required channel.

- For each required channel, note the oldest available recording and check playback at representative points throughout the required period.
- Record missing intervals, recording schedules and failures. An old clip alone does not demonstrate uninterrupted retention or adequate detail.
- If coverage is short, investigate capacity, storage health and configuration with the authorised installer. Preserve required evidence before changes. Do not shorten required recording hours or reduce necessary image detail just to extend the date span; agree any change and verify playback afterwards. See [NVR hard disk size and checks](/insights/nvr-hard-disk-size-and-checks).
- Read [how many days your CCTV can store](/insights/cctv-storage-how-many-days) for the same sum from the other direction.

## Retrieval acceptance record

A date on the timeline is a starting point. Before accepting a system, agree which channels, time windows and recording modes must be available. Have an authorised operator run the checks on the installed recorder and record the result.

| Check | Record | If it fails |
| --- | --- | --- |
| Find the interval | Channel, local time zone, requested start/end and oldest available clip | Check the camera clock, recording schedule and timeline gaps. |
| Play the source | Whether the beginning, middle and end play with the needed detail | Note missing intervals or poor detail and refer the cause to the installer. |
| Export and play | Approved export method, destination, playback result and any required player | Check the product-specific export instructions and retest the copy. |
| Close the handoff | Operator, date, access restrictions, exceptions and next owner | Keep unresolved items open until an authorised reviewer accepts them. |

For a boundary check, use an interval near the start of the required retention window and another near the present. Sample more than one channel. A successful sample does not establish continuous coverage for every camera or every day. Agree how gaps will be investigated and when the next review will occur.

For example, [AXIS Camera Station 5 documentation](https://help.axis.com/en-us/axis-camera-station-5) describes selecting a recording interval, exporting it and playing the export in AXIS File Player. Other recorders have different workflows and formats. Use the instructions for the installed model and preserve originals according to the site's approved process.

## Keeping footage after an incident

Where routine overwriting is enabled, preserve relevant footage before it is lost. For an incident, complaint, investigation or other preservation requirement, have an authorised person retain the relevant interval and context, keep the original export and available timestamps/metadata, and record who exported it and when. Verify the copy plays and restrict access. Follow any preservation direction before changing or deleting the source. Our post on [whether a hotel can give CCTV footage](/insights/can-hotel-give-cctv-footage-india) discusses requests for a copy.

## Frequently asked questions

### How long should CCTV footage be kept in India?

The Supreme Court order dated 2 December 2020 addresses 18-month storage for police stations, with a qualified equipment-availability provision. It does not set a general period for every private premises. Identify applicable rules and preservation requirements for your site before setting a documented period.

### Is there a legal minimum CCTV retention for a shop?

This article does not establish a universal shop retention minimum. Confirm applicable local or sector-specific requirements, licence conditions and preservation directions for your particular premises with the responsible authority or legal adviser.

### Does a longer retention period need a bigger hard disk?

Yes. Disk size grows in step with the number of days kept. Doubling the days doubles the footage, so a 60-day plan needs twice the disk of a 30-day plan at the same bitrate and recording hours.

### Should old CCTV footage be deleted?

Use a documented retention and review policy appropriate to the purpose and applicable requirements. Before authorising deletion or overwriting, check whether footage must be preserved for a complaint, investigation, court direction or other lawful requirement. Keep access restricted and record who is responsible.

[Request a site assessment](/free-audit) to discuss the required channels, retention window and retrieval test. Share sensitive footage only through an agreed authorised process.

[Partner enquiries](/partner-program) for installation and support coordination.

---
title: "NVR recording settings: continuous, motion or schedule"
metaTitle: "NVR Recording Settings: Continuous, Motion, Schedule"
date: "2026-12-04"
category: "Camera Setup"
excerpt: "Which NVR recording mode should you use? Compare continuous, motion and scheduled recording, with a worked storage example, so the footage you need is on the disk when you need it."
metaDescription: "NVR recording settings explained: continuous, motion and schedule modes compared, with a worked storage example and a checklist to set them safely."
readTime: 5
image: "/insights/covers/nvr-recording-settings-continuous-motion-schedule.webp"
imageCaption: "Illustrative image; not a customer site."
faqs:
  - q: "Should an NVR record continuously or on motion?"
    a: "Continuous recording is the safer base for areas where you may need to see what happened before an event. Motion recording saves disk but can miss the moments before a trigger. Many sites record continuously at a lower setting and add motion recording at a higher one."
  - q: "How do I set an NVR recording schedule?"
    a: "Most NVRs show a weekly grid of hours for each camera. Pick a mode for each block: continuous, motion or off. Check each camera separately, save, then test by walking in front of the camera and looking for the recording in playback."
  - q: "Does motion recording use less storage?"
    a: "Motion recording can use less storage if it records fewer hours at comparable settings. Scene activity, trigger configuration, bitrate and any pre-record or post-record buffer affect the result. Check the actual recorded hours and storage use before relying on a saving."
  - q: "How do I check that the NVR is really recording?"
    a: "Open playback for each camera and look at yesterday's footage at three different times. Check the date and time on the screen, confirm the disk shows as healthy, and confirm the oldest footage matches the days you planned to keep."
---

The NVR is on, the green light is blinking, and everyone assumes it is recording. Then something goes missing, and the footage for the one hour that matters is not there. The recorder was set to motion only, and the camera did not trigger.

Recording mode is the setting that decides this. This post compares the three common modes, shows what each does to disk space with a worked example, and ends with a short check to run on your own recorder.

## The three recording modes

Almost every NVR offers the same three choices, though the menu names differ by brand.

**Continuous.** The recorder is configured to write video throughout the enabled schedule. This still depends on supported camera/recorder settings, power, the video connection and available storage; the mode label does not prove a gap-free recording. At the same bitrate and retention period, more recorded hours require more storage.

**Motion (or alarm).** The recorder writes around an enabled supported trigger, using the configured recording window and any supported pre-record or post-record buffer. Reolink's [record schedule guide](https://support.reolink.com/articles/360007169274-How-to-Set-Up-Record-Schedule-for-Reolink-NVRs/) notes that on cameras with smart detection you can limit this to people or vehicles.

**Schedule.** A weekly grid of hours, set per camera and often per day. Each block holds one mode. This is not a third kind of recording, only a way to choose when each mode applies.

Brand guides, such as the [TP-Link VIGI recording and storage chapter](https://tp-link.com/us/user-guides/vigi-network-video-recorder/chapter-4-recording-and-storage.html), show the same three ideas under their own menu names.

## Where motion recording goes wrong

Motion recording looks efficient, and it is, until it misses something. Three things go wrong most often.

- **The trigger lags.** The camera notices movement a moment after it starts, so the first seconds may be missing. Some recorders have a pre-record buffer; check that yours does and how long it is.
- **Weak triggers.** A person walking slowly in a dim area may not move enough pixels to trigger. Rain, insects and headlights trigger it too much, which fills the disk with nothing useful.
- **A silent change.** After a firmware update or a factory reset, a camera can return to a default mode. Nobody notices until the footage is needed.

## What each mode does to disk space

Disk use is simple arithmetic: bitrate times the hours recorded times the days kept. The [CCTV storage calculator](/calculators/cctv-storage) on our site does it for you, using decimal terabytes and a reserve for a disk that is never filled to the brim.

Here is a worked example. The inputs are made up for illustration: eight cameras, each recording at 2 Mbps, thirty days of retention, and four-fifths of the disk usable.

| Mode | Hours recorded a day | Footage for 30 days | Disk size needed (four-fifths usable) |
| --- | --- | --- | --- |
| Continuous | 24 | 5.184 TB | 6.48 TB |
| Motion, assumed 8 hours of triggers | 8 | 1.728 TB | 2.16 TB |

The figures come from the calculator's formula: 2 Mbps for 24 hours is 21.6 GB per camera a day, and 7.2 GB for 8 hours. The eight-hour figure is an assumption. Your real number depends on how busy each scene is, so treat the table as the shape of the saving and not a promise. Measure it on your own recorder after a week.

## A setup that many sites use

You do not have to choose one mode for the whole site. A common approach is to set each camera by what it watches.

- **Entrances, cash counters and stock rooms:** continuous, so the minutes before an event are on record.
- **Quiet corridors and back areas at night:** motion, with people detection if the camera supports it.
- **Outdoor cameras facing the road:** motion with a smaller zone, so passing traffic does not fill the disk.
- **Everything:** a weekly schedule that matches opening hours, with a continuous block for closed hours if theft is the worry.

Remember the other settings that sit beside the mode. Stream bitrate, frame rate and the main or sub stream used for recording change disk use as much as the mode does. Our post on [NVR hard disk size and checks](/insights/nvr-hard-disk-size-and-checks) covers disk sizing, and [how many days your CCTV can store](/insights/cctv-storage-how-many-days) explains how retention follows.

## Check what the recorder is really doing

Settings on screen are a plan, not proof. Once a month, run this short check.

1. Open playback for each camera and look at yesterday's footage at three different times, including night.
2. Confirm the date and time on the screen are correct.
3. Look at the oldest footage on the disk. Does it match the days you planned to keep?
4. Check the disk status in the recorder menu, and note any warning.
5. Walk in front of one motion-only camera and confirm the clip appears.

If playback shows gaps, preserve the current settings, relevant logs and any footage you need. Check the affected camera, time range, enabled schedule, trigger or pre-record settings, connection and storage status before choosing a change. After an authorised change, verify that the required interval and image detail are actually recorded.

## Where analytics changes the picture

If your cameras also run video analytics, the recorder is only half of the picture. Analytics can raise an alert on a defined event, but it relies on the same clear view and stream the recorder uses. Which functions suit a site is confirmed on its own footage first. See [what Ai Alerto has demonstrated and what it has not](/platform/capabilities).

## Frequently asked questions

### Should an NVR record continuously or on motion?

Continuous recording is the safer base for areas where you may need to see what happened before an event. Motion recording saves disk but can miss the moments before a trigger. Many sites record continuously at a lower setting and add motion recording at a higher one.

### How do I set an NVR recording schedule?

Most NVRs show a weekly grid of hours for each camera. Pick a mode for each block: continuous, motion or off. Check each camera separately, save, then test by walking in front of the camera and looking for the recording in playback.

### Does motion recording use less storage?

Motion recording can use less storage if it records fewer hours at comparable settings. Scene activity, trigger configuration, bitrate and any pre-record or post-record buffer affect the result. Check the actual recorded hours and storage use before relying on a saving.

### How do I check that the NVR is really recording?

Open playback for each camera and look at yesterday's footage at three different times. Check the date and time on the screen, confirm the disk shows as healthy, and confirm the oldest footage matches the days you planned to keep.

[Ask for a free feasibility check](#dealer).

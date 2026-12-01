---
title: "NVR hard disk: does it need one, what size, and how to check it"
metaTitle: "NVR Hard Disk: What Size You Need and How to Check It"
date: "2026-12-01"
category: "Camera Setup"
excerpt: "An NVR shows live video without a hard disk, but it records nothing. How to size the disk for your cameras and days, and how to check it is still recording."
metaDescription: "NVR hard disk basics: why the recorder needs one, how big it should be for your cameras and days, and five checks that show it is still recording."
readTime: 5
image: "/insights/covers/nvr-hard-disk-size-and-checks.webp"
faqs:
  - q: "Does an NVR need a hard disk?"
    a: "To keep recordings on site, yes. Without a disk most NVRs still show live video, but nothing is saved. Some cameras can record to their own memory card, which is small and can be taken away with the camera, so treat it as a backup rather than the main record."
  - q: "What size hard disk do I need for an NVR?"
    a: "Multiply cameras by bitrate by hours by days. As a worked example from our storage calculator, 8 cameras at 2 Mbps recording 24 hours for 30 days need about 5.18 TB, or about 6.48 TB of disk if a fifth is kept free, before any RAID overhead."
  - q: "How do I check if my NVR hard disk is working?"
    a: "Open the recorder's storage or HDD screen and confirm the disk shows as normal, not as an error or unformatted. Then play back footage from last night and from the oldest day you need to keep. If the oldest recording is newer than your target, check the disk and the schedule."
  - q: "Should I format the NVR hard disk if it shows an error?"
    a: "Not before you know what is on it. Formatting erases the recordings. If the disk may hold footage of an incident, export that footage first, or ask your installer to, and only then format or replace the disk."
---

The live view works. Every camera shows a picture. Then something happens, you go to play back last Tuesday, and the timeline is empty. In many of these cases the cameras were fine all along. The recorder had no working hard disk, or the disk filled up and stopped, and nobody noticed.

This guide covers the three questions behind most NVR storage problems: does it need a disk, how big should it be, and how do you know it is still recording.

## Does an NVR need a hard disk?

An NVR (network video recorder) is a small computer that takes the video streams from IP cameras and writes them to a hard disk. Without a disk, most NVRs still show live video on a screen or phone, but they save nothing. There is nothing to play back.

Some cameras can also record to a memory card inside the camera. That card is small, it fills quickly, and it goes with the camera if someone pulls the camera down. Treat it as a backup, not the main record.

If you are not sure whether you have an NVR or a DVR, our guide to [DVR vs NVR](/insights/dvr-vs-nvr-which-do-you-have) shows how to tell. Both need a disk for the same reason.

## How much disk: a worked table

The size comes from four numbers: how many cameras, the bitrate each one records at, the hours a day it records, and the number of days you want to keep. Our [CCTV storage calculator](/calculators/cctv-storage) multiplies them for you.

The table below comes from that calculator. Every row assumes 2 Mbps per camera, recording 24 hours a day, with a fifth of the disk kept free.

| Cameras | Days kept | Footage recorded | Disk to buy |
| --- | --- | --- | --- |
| 4 | 15 | about 1.30 TB | about 1.62 TB |
| 4 | 30 | about 2.59 TB | about 3.24 TB |
| 8 | 15 | about 2.59 TB | about 3.24 TB |
| 8 | 30 | about 5.18 TB | about 6.48 TB |
| 16 | 30 | about 10.37 TB | about 12.96 TB |

Each camera at 2 Mbps records about 21.6 GB a day. Disks are sold in fixed sizes, so round up to the next one you can buy. If the recorder mirrors two disks for safety, you need roughly twice the space.

## What changes the number

The 2 Mbps in the table is an assumption for the example. Your real figure depends on the camera's resolution, frame rate, compression and how busy the scene is. A busy shop floor at night with rain on the lens can record far more than an empty corridor.

Read the actual bitrate from the recorder's stream or recording settings, and use that. Do not apply a compression saving on top of a figure you have measured, because the measurement already includes it. If cameras record only when there is motion, the disk lasts longer, but you lose the minutes before an event. Our guide to [how many days CCTV footage is stored](/insights/cctv-storage-how-many-days) covers retention in more detail.

## Which disk to buy

Buy a disk made for surveillance recorders. These are designed to write video around the clock, which ordinary desktop disks are not. Before buying, check three things in the recorder's manual:

1. How many disk bays the recorder has.
2. The largest disk size each bay supports.
3. Whether it supports mirroring two disks, if you want that safety.

A disk bigger than the recorder supports may not be detected at all.

## Five checks that it is still recording

Most recorders keep recording until the disk fails or fills, and many are set to overwrite the oldest footage when full. Either way, nobody notices until they need the footage. Do these checks once a month:

1. **Disk status.** Open the storage or HDD screen. The disk should show as normal. "Unformatted", "error" or "no disk" means nothing is being saved.
2. **Recording schedule.** Check every camera is set to record, and at the hours you expect.
3. **Last night's footage.** Play back a few minutes from last night on two or three cameras. Live view proves nothing.
4. **Oldest recording.** Find the earliest footage on the disk. If you need 30 days and the oldest is 9 days old, the disk is too small or recording stopped for a while.
5. **Event log.** Look for messages such as disk full, disk error or video loss. For video loss on a camera, see [how to trace CCTV video loss](/insights/cctv-video-loss-causes-how-to-trace).

## When the disk shows an error

Do not format first. Formatting erases everything on the disk. If it may hold footage of an incident, export that footage before anyone touches the disk. Our guide to [downloading CCTV footage to a USB drive](/insights/download-cctv-footage-to-usb-keep-original) explains how to keep the original file.

Then ask your installer to test the disk and its cable, and replace it if it keeps failing. Note the date it stopped recording, so you know which days are missing.

Our analytics software reads camera streams. It does not replace your recorder or change how long footage is kept, so the recorder and its disk still need these checks. Our page on [VMS and recorder integration](/platform/vms-integration) explains how the two fit together.

## Frequently asked questions

### Does an NVR need a hard disk?

To keep recordings on site, yes. Without a disk most NVRs still show live video, but nothing is saved. Some cameras can record to their own memory card, which is small and can be taken away with the camera, so treat it as a backup rather than the main record.

### What size hard disk do I need for an NVR?

Multiply cameras by bitrate by hours by days. As a worked example from our storage calculator, 8 cameras at 2 Mbps recording 24 hours for 30 days need about 5.18 TB, or about 6.48 TB of disk if a fifth is kept free, before any RAID overhead.

### How do I check if my NVR hard disk is working?

Open the recorder's storage or HDD screen and confirm the disk shows as normal, not as an error or unformatted. Then play back footage from last night and from the oldest day you need to keep. If the oldest recording is newer than your target, check the disk and the schedule.

### Should I format the NVR hard disk if it shows an error?

Not before you know what is on it. Formatting erases the recordings. If the disk may hold footage of an incident, export that footage first, or ask your installer to, and only then format or replace the disk.

[Ask for a free feasibility check](#dealer).

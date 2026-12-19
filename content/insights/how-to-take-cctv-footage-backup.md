---
title: "How to take a CCTV footage backup before it is overwritten"
metaTitle: "How to Take CCTV Footage Backup: Steps and Checks"
date: "2026-12-09"
category: "Security Basics"
excerpt: "Something happened on camera and the recorder will overwrite it. Here is how to export CCTV footage to a pen drive, size the drive, and check the copy plays."
metaDescription: "How to take a CCTV footage backup from a DVR or NVR to a USB drive: pick the time and cameras, size the drive and export a copy that plays."
readTime: 5
image: "/insights/covers/how-to-take-cctv-footage-backup.webp"
faqs:
  - q: "How do I take a CCTV backup to a pen drive?"
    a: "Plug a USB drive into the recorder, open the backup or export menu, choose the cameras and the start and end time, pick a format that plays on a computer, and start the export. Then play the copy on a computer before you leave."
  - q: "How big a pen drive do I need for CCTV footage?"
    a: "Work it out from the recorded bitrate: cameras x bitrate x seconds / 8. At 2 Mbps, one camera makes about 0.9 GB an hour, so four cameras for 30 minutes need about 1.8 GB. Read your own bitrate from the recorder's stream settings."
  - q: "How long does CCTV footage stay before it is overwritten?"
    a: "It depends on storage capacity, recording schedules and recorded bitrate. With loop overwrite enabled, older footage is replaced when its allocated storage fills; other settings may stop recording. Check the actual configuration and export important clips promptly."
  - q: "Should I hand over the original recorder or a copy?"
    a: "Export a copy first and keep the recorder running or switched off safely, as advised for your case. If the matter may reach a court or the police, note the date, time and who exported it, and read the evidence guidance before editing anything."
---

A theft, an accident or a dispute is on camera, and the recorder keeps recording over its oldest footage. The clock is running. You need a copy now, in a form that opens on an ordinary computer.

This post walks through taking a backup from a DVR or NVR to a pen drive, how to size the drive, and the checks that save you from a useless copy.

## Act first: decide what to copy

Do not wait for the police or the insurer to ask. With loop overwrite enabled, older footage can be replaced when allocated storage fills. Export the relevant clips as soon as you know they matter.

Before you plug anything in, write down three things:

- the date and the time window, with ten minutes extra either side;
- the cameras that could have seen it, not only the obvious one;
- the recorder's own clock, and how far it is from the real time.

![Checklist: Act first: decide what to copy. the date and the time window, with ten minutes extra either side; the cameras that could have seen it, not only the obvious one; the recorder's own clock, and how far it is from the real time](/insights/figures/how-to-take-cctv-footage-backup-1.webp)

That last one matters. A recorder clock that runs fast or slow will put the event in the wrong place on the timeline. Note the difference so the copy is not mistaken for a different time.

## The usual steps on a DVR or NVR

The menus differ by brand, but the order is almost always the same. Recorder makers publish the exact screens for each model, so search for your brand and model number with "export recordings USB".

1. Connect a USB mouse and a monitor if the recorder needs them.
2. Plug in a formatted USB drive. Format the drive on a computer, not on the recorder, so you do not format the recorder's own disk by mistake.
3. Open the search or playback menu. Choose the camera and the start and end time.
4. Run the search and play a few seconds to check it is the right scene.
5. Choose backup or export. Select the clips and watch the total size against the free space on the drive.
6. Pick a file format that plays on a computer, such as MP4 or AVI, if the recorder offers one.
7. Start the export and wait for the finished message.

![Step-by-step diagram: The usual steps on a DVR or NVR. 1. Connect a USB mouse and a monitor if the recorder needs them 2. Plug in a formatted USB drive 3. Open the search or playback menu 4. Run the search and play a few seconds to check it is the right scene 5. Choose backup or export 6. Pick a](/insights/figures/how-to-take-cctv-footage-backup-2.webp)

Export short sections, not the whole archive. A smaller export finishes faster and fails less often.

## How big a pen drive do you need?

Size depends on how fast the recorder writes video, which is the bitrate set for each camera. Read it from the recorder's stream settings. Do not guess it from the camera's megapixels.

The arithmetic is simple. Bitrate in megabits per second, times the number of cameras, times the seconds, divided by eight, gives megabytes. Our [CCTV storage and retention calculator](/calculators/cctv-storage) uses the same sum. The table below is our own worked example, using 2 Mbps per camera as an illustration. Your recorder may use a different value.

| Cameras | Time window | Approx. size at 2 Mbps |
| --- | --- | --- |
| 1 | 1 hour | 0.9 GB |
| 4 | 30 minutes | 1.8 GB |
| 4 | 2 hours | 7.2 GB |
| 8 | 4 hours | 28.8 GB |
| 16 | 24 hours | 345.6 GB |

The last row is the calculator's default case of 16 cameras at 2 Mbps for 24 hours. It requires about 345.6 GB before overhead. Check the actual free capacity and the recorder's supported USB device and file-system limits; use a suitably sized supported drive or export the relevant window.

Leave headroom on the drive. If the table says 7.2 GB, use a drive that is at least twice that size, and make sure its file system accepts big files.

## Check the copy before you leave

An export that finishes is not the same as a copy that plays. Do these checks while you are still at the recorder:

- Plug the drive into a computer and play each file from start to end, or at least the key minutes.
- Confirm the camera name and the time stamp are visible, or noted somewhere, so the clip can be placed.
- Check whether the files need a special player. If the export includes one on the drive, copy it too.
- Make a second copy on another drive or a computer, and keep the first drive unchanged.

If the clip is a plain video file, you can share it. If it needs the recorder's own player, keep that player with it.

## Keep the original and the record

Do not edit, trim or rename the first exported file. Work on a second copy if you need a short clip for a message or an insurer.

Keep a short note: who exported it, the date and time, which recorder and cameras, and where the copies are kept. If the footage may be used as evidence, our post on [CCTV footage as legal evidence in India](/insights/cctv-footage-legal-evidence-india) explains what to keep, and our post on [how long CCTV footage is kept](/insights/cctv-footage-retention-period-india) explains why a retention plan matters.

## Plan the retention so you are never in a rush

Most backup panics happen because retention was never calculated. If the disk holds three days and the matter is discovered on day five, the footage is gone.

Work out the days your disk actually holds, from the camera count and the recorded bitrate. If that number is shorter than your risk needs, add disk, lower the bitrate on cameras that do not need it, or record on motion where the site allows. Retention depends on each configured recording destination, its capacity and its policy. A recorder, camera card, VMS or cloud service can have a different archive; an analytics label alone does not establish retention.

## Frequently asked questions

### How do I take a CCTV backup to a pen drive?

Plug a USB drive into the recorder, open the backup or export menu, choose the cameras and the start and end time, pick a format that plays on a computer, and start the export. Then play the copy on a computer before you leave.

### How big a pen drive do I need for CCTV footage?

Work it out from the recorded bitrate: cameras x bitrate x seconds / 8. At 2 Mbps, one camera makes about 0.9 GB an hour, so four cameras for 30 minutes need about 1.8 GB. Read your own bitrate from the recorder's stream settings.

### How long does CCTV footage stay before it is overwritten?

It depends on storage capacity, recording schedules and recorded bitrate. With loop overwrite enabled, older footage is replaced when its allocated storage fills; other settings may stop recording. Check the actual configuration and export important clips promptly.

### Should I hand over the original recorder or a copy?

Export a copy first and keep the recorder running or switched off safely, as advised for your case. If the matter may reach a court or the police, note the date, time and who exported it, and read the evidence guidance before editing anything.

[Ask for a free feasibility check](#dealer).

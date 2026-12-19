---
title: "How to reduce CCTV bandwidth across multiple sites"
metaTitle: "How to Reduce CCTV Bandwidth Across Many Sites"
date: "2026-12-19"
category: "Camera Setup"
excerpt: "Four sites, one slow link, and a video wall that stutters. Here is how to size CCTV bandwidth, cut it with codec and stream settings, and keep recording quality."
metaDescription: "Reduce CCTV bandwidth across multiple sites: size each link, use H.265 and substreams, record locally and send only what the head office needs to see."
readTime: 6
image: "/insights/covers/reduce-cctv-bandwidth-multiple-sites.webp"
imageCaption: "Illustrative image; not a customer site."
faqs:
  - q: "How do I reduce CCTV bandwidth across multiple sites?"
    a: "Keep recording on site, send only substreams or event clips to the head office, switch cameras to H.265 where the recorder supports it, and cap bitrate per camera. Then measure the real traffic on each link for a few days before changing anything else."
  - q: "How much bandwidth does one CCTV camera use?"
    a: "It depends on resolution, frame rate, codec and how busy the scene is, so there is no single figure. Read the average bitrate from the camera or recorder over a full day and night, then multiply by the number of streams that travel over the link at once."
  - q: "Does a substream reduce CCTV bandwidth?"
    a: "Yes. A substream is a lower-resolution copy of the camera's video. Viewing a grid of cameras or watching from a remote site over the substream uses far less of the link than pulling every main stream, while the recorder keeps the main stream on site."
  - q: "Should CCTV footage from every site go to the cloud?"
    a: "Not necessarily. Sending all footage uses the most bandwidth and the most transfer cost. Many multi-site setups record locally, run analytics on site, and send only alerts, short clips and health status to the centre. The right design depends on your links and your retention rules."
---

The head office wants to see four plants on one screen. Each plant has a 20-camera system and a modest internet link. The wall stutters, the plant's own email slows down, and someone suggests buying a bigger link.

A bigger link may be the answer. But first find out what is actually travelling over it. Most CCTV bandwidth problems come from sending too many main streams to too many places.

## Start by measuring, not guessing

Bandwidth for live video is simple arithmetic. The streams that run at the same time, multiplied by the bitrate of each one, give the load on the link. Our [bandwidth and cloud transfer calculator](/calculators/bandwidth-and-cloud-cost) uses exactly this: required Mbps equals simultaneous streams times bitrate, with headroom added separately.

Here is a worked example using the calculator's method. The inputs are illustrative, not measured on any customer site.

| Case | Streams over the link | Bitrate each | Load on the link |
|---|---|---|---|
| All main streams to head office | 20 | 4 Mbps | 80 Mbps |
| Substreams only, head office grid | 20 | 0.5 Mbps | 10 Mbps |
| One main stream opened on demand | 1 | 4 Mbps | 4 Mbps |

The same 20 cameras can load a link with 80 Mbps or 10 Mbps. The cameras did not change. What you send over the link changed.

Read the real bitrate from your recorder or camera over a full day and night. Night scenes with infrared noise often run higher than daytime. The [storage and bandwidth worksheet](/resources/storage-bandwidth) lets you test your own numbers.

## Where the bandwidth goes

- **Remote viewing of main streams.** A full-resolution stream for each tile of a video wall is the biggest single cause.
- **Cloud upload of everything.** Continuous upload of every camera uses the link all day, even when nothing happens.
- **Backups and mirrors.** A second copy at head office doubles the traffic.
- **Mixed traffic.** CCTV sharing a link with ERP, email and calls, with no priority rules.

## Seven ways to reduce it

1. **Record on site.** Keep the full-quality recording at each plant. Head office does not need every frame to be able to find an event.
2. **Send substreams to the centre.** Use the lower-resolution stream for grid views. [Lorex explains that NVRs use the substream for split views](https://www.lorex.com/blogs/help/video-compression-in-a-system-with-network-cameras-and-nvrs).
3. **Use H.265 where supported.** Camera makers list the newer codec among their main ways to lower bitrate. Check first that your recorder and viewing software can decode it.
4. **Cap the bitrate and frame rate.** Corridors do not need 25 frames a second. Gates and counters might.
5. **Open main streams on demand.** Let an operator pull one full stream when an alert needs a closer look.
6. **Process on site, send events.** Analytics that run at the plant send alerts and short clips, not continuous video.
7. **Separate the traffic.** Give CCTV its own priority or its own link so it does not fight with business systems.

![Step-by-step diagram: Seven ways to reduce it. 1. Record on site 2. Send substreams to the centre 3. Use H.265 where supported 4. Cap the bitrate and frame rate 5. Open main streams on demand 6. Process on site, send events 7. Separate the traffic](/insights/figures/reduce-cctv-bandwidth-multiple-sites-1.webp)

Change one setting at a time and measure again. If image detail drops below what your use needs, undo it. Our guide to [camera resolution against distance](/insights/camera-resolution-vs-distance) shows how to check that a lower setting still gives the detail you need.

## What this means for analytics

Analytics need a good stream, but not always across the wide-area link. If the analytics run at the plant, only the alerts travel. Sending every stream to a central server for processing is where the largest bandwidth bills come from. The [multi-site CCTV monitoring page](/multi-site-cctv-monitoring) describes how PGAK approaches central visibility, and the [AI video analytics overview](/ai-video-analytics) lists the solution pages.

No setting here promises a fixed saving. A pilot on one site, measured against its recorded baseline, shows what your cameras and links actually give.

## A simple order of work

1. Measure the current load on each link for a week.
2. List which streams leave each site and why.
3. Move grid viewing to substreams.
4. Test H.265 on one site, check playback at head office.
5. Decide what must be recorded centrally, if anything.
6. Re-measure and record the new baseline.

![Step-by-step diagram: A simple order of work. 1. Measure the current load on each link for a week 2. List which streams leave each site and why 3. Move grid viewing to substreams 4. Test H.265 on one site, check playback at head office 5. Decide what must be recorded centrally, if anything 6.](/insights/figures/reduce-cctv-bandwidth-multiple-sites-2.webp)

## Frequently asked questions

### How do I reduce CCTV bandwidth across multiple sites?

Keep recording on site, send only substreams or event clips to the head office, switch cameras to H.265 where the recorder supports it, and cap bitrate per camera. Then measure the real traffic on each link for a few days before changing anything else.

### How much bandwidth does one CCTV camera use?

It depends on resolution, frame rate, codec and how busy the scene is, so there is no single figure. Read the average bitrate from the camera or recorder over a full day and night, then multiply by the number of streams that travel over the link at once.

### Does a substream reduce CCTV bandwidth?

Yes. A substream is a lower-resolution copy of the camera's video. Viewing a grid of cameras or watching from a remote site over the substream uses far less of the link than pulling every main stream, while the recorder keeps the main stream on site.

### Should CCTV footage from every site go to the cloud?

Not necessarily. Sending all footage uses the most bandwidth and the most transfer cost. Many multi-site setups record locally, run analytics on site, and send only alerts, short clips and health status to the centre. The right design depends on your links and your retention rules.

[Get a free enterprise security cost assessment](/enterprise-assessment).

---
title: "Edge analytics for CCTV: choosing the processing location"
metaTitle: "Edge Analytics for CCTV: Choosing Processing Location"
date: "2026-12-21"
category: "Buying Guide"
excerpt: "Where video analytics runs, at the site or in the cloud, decides your bandwidth, your outage behaviour and who holds the video. Here is how to compare the two."
metaDescription: "Edge vs cloud video analytics for existing CCTV: how bandwidth, outages, data control and cost differ, with questions to put to suppliers."
readTime: 6
image: "/insights/covers/edge-analytics-cctv-processing-location.webp"
imageCaption: "Illustrative image; not a customer site."
faqs:
  - q: "What is the difference between edge and cloud video analytics?"
    a: "Edge analytics processes video at the site, on a camera, a small server or a box beside the recorder. Cloud analytics sends video to remote servers for processing. The choice changes how much bandwidth you need, what keeps working in an outage, and where your footage is held."
  - q: "Does edge analytics work without internet?"
    a: "Some local functions can, depending on the device and setup. Remote access, cloud search and notifications may still need internet. Test the outage behaviour you need during a pilot, rather than relying on the word edge."
  - q: "Is cloud video analytics cheaper than edge?"
    a: "Not automatically. Cloud avoids site hardware but adds uplink and recurring charges that grow with cameras and retention. Edge needs hardware at each site but sends little video. Compare the whole cost over your planned period using your own camera count and bitrates."
  - q: "Can I mix edge and cloud analytics?"
    a: "Yes, and many multi-site companies do. Detection runs at each site, so only events, snapshots or short clips travel over the network. Central search, reports and dashboards then run in the cloud or at head office without every stream leaving the site."
---

A supplier says their analytics is "cloud-based, nothing to install". Another says "edge AI, runs on your premises". Your IT head asks the obvious question: what does each one do to our network when we have thirty sites on ordinary broadband?

This post compares the two designs for security, IT and operations heads who already have CCTV and want to add analytics to it.

## What "edge" and "cloud" mean

**Edge analytics** processes video close to the camera: on the camera itself, on a small server at the site, or on a box beside the recorder. Our [edge AI guide](/features/guides/edge-ai) describes it as analysing supported events on a local processor, which can reduce the need to send continuous video elsewhere just to identify an event.

**Cloud analytics** sends video to remote servers that do the processing and return events.

Both read the video from your cameras or recorders, usually over RTSP or ONVIF. See [RTSP explained for CCTV integration](/insights/rtsp-cctv-integration-explained) if you need the basics.

## Bandwidth: the first test

If the analytics runs in the cloud, every camera it watches must upload its stream.

Our [bandwidth and cloud transfer calculator](/calculators/bandwidth-and-cloud-cost) multiplies streams by bitrate. Take a site where 20 cameras are analysed at 4 Mbps each: that is 80 Mbps of upload, around the clock, from one site. Thirty such sites would each need that uplink.

With edge processing, the site sends only events, snapshots or short clips. The continuous stream stays on the local network. For sites with weak upload speed, that difference often decides the question before anything else.

## What keeps working in an outage

Ask what happens when the internet link drops.

- **Edge:** local detection may continue, depending on the device and setup. Alerts that need the internet, such as WhatsApp or email, may wait until the link returns.
- **Cloud:** detection usually stops for the period, unless the system buffers video locally and processes it later. Buffer size and delay vary.

A pilot should include stream loss, reconnection, a processing restart and an unreachable notification destination. Our [deployment requirements page](/platform/deployment) says the same: test interruption as well as detection, and record what recovers by itself.

## Hardware, upkeep and updates

| Question | Edge | Cloud |
|---|---|---|
| Hardware at each site | Yes, sized to the analytics and number of streams | Little or none beyond cameras and network |
| Uplink needed | Low | High, for every analysed stream |
| Updates | Pushed to each site; plan maintenance windows | Applied centrally |
| Outage behaviour | Local detection may continue | Depends on buffer |
| Where video is held | At the site, unless you copy it out | At the provider, for the period they process or store it |

Do not assume "no additional hardware". Size any local processing against the analytics you tested, the number of simultaneous feeds and the stream settings.

## Data control and privacy

Video of staff, visitors and vehicles is sensitive. Ask where the video is processed, how long it is kept, who at the supplier can see it, and how it is deleted. Put the answers in the contract. Your legal and IT teams should check them against the rules that apply to your sector. If a cloud design is chosen, ask for privacy masking and access logs as part of the scope.

## A common middle path

Many multi-site companies split the work. Detection runs at each site, close to the cameras. Events, snapshots and short clips go to a central place for search, review and reporting. This keeps most video off the network and still gives head office one view across sites.

It is a design choice, not a product claim. Ask each supplier to show their setup with your camera count, your uplink and your retention period.

## Questions to ask a supplier

1. **Where does the analysis run?** At the site, in the cloud, or split.
2. **What leaves the site?** Full streams, clips, snapshots or only event data.
3. **What uplink do you need per camera?** Ask for the number and the assumptions.
4. **What happens when the link fails?** Ask for the buffer size and the behaviour after it fills.
5. **What hardware do I buy, and who maintains it?** Get it in the scope.
6. **Who can see my video, and for how long is it kept?** Get it in writing.
7. **How will we measure results?** Agree a recorded baseline, not a promise.

![Step-by-step diagram: Questions to ask a supplier. 1. Where does the analysis run? 2. What leaves the site? 3. What uplink do you need per camera? 4. What happens when the link fails? 5. What hardware do I buy, and who maintains it? 6. Who can see my video, and for how long is it kept? 7. How will](/insights/figures/edge-analytics-cctv-processing-location-1.webp)


PGAK does not publish accuracy or savings figures for Ai Alerto. A pilot on your own cameras measures them against a recorded baseline. Start from our [AI video analytics overview](/ai-video-analytics) and the [enterprise assessment](/enterprise-assessment).

## Frequently asked questions

### What is the difference between edge and cloud video analytics?

Edge analytics processes video at the site, on a camera, a small server or a box beside the recorder. Cloud analytics sends video to remote servers for processing. The choice changes how much bandwidth you need, what keeps working in an outage, and where your footage is held.

### Does edge analytics work without internet?

Some local functions can, depending on the device and setup. Remote access, cloud search and notifications may still need internet. Test the outage behaviour you need during a pilot, rather than relying on the word edge.

### Is cloud video analytics cheaper than edge?

Not automatically. Cloud avoids site hardware but adds uplink and recurring charges that grow with cameras and retention. Edge needs hardware at each site but sends little video. Compare the whole cost over your planned period using your own camera count and bitrates.

### Can I mix edge and cloud analytics?

Yes, and many multi-site companies do. Detection runs at each site, so only events, snapshots or short clips travel over the network. Central search, reports and dashboards then run in the cloud or at head office without every stream leaving the site.

[Get a free enterprise security cost assessment](/enterprise-assessment).

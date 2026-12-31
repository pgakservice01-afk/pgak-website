---
title: "ONVIF Profile S, T and M Explained for Camera Fleets"
metaTitle: "ONVIF Profile S, T and M: What Each One Covers"
date: "2026-12-29"
category: "Camera Setup"
excerpt: "Profile S, T and M are not good, better and best. Each covers a different job. Here is what each one means when you connect existing cameras to analytics."
metaDescription: "ONVIF Profile S, T and M explained: what each covers, how they differ, and what to record per camera before connecting a fleet to analytics."
readTime: 6
image: "/insights/covers/onvif-profiles-s-t-m-explained.webp"
imageCaption: "Illustrative image; not a customer site."
faqs:
  - q: "What is the difference between ONVIF Profile S and Profile T?"
    a: "Profile S is the older profile for basic video streaming and camera control. Profile T is its successor for advanced streaming and adds, among other things, H.265 video and imaging settings. A camera can support both, so read the listing for the exact model."
  - q: "Does ONVIF Profile M add AI to a camera?"
    a: "No. Profile M standardises how analytics metadata and events are passed between devices and software. It does not give a camera any detection ability. The analytics still has to run somewhere, on the camera or on a separate platform."
  - q: "Which ONVIF profile do I need to connect existing cameras to analytics?"
    a: "For reading video, Profile S or T is usually what matters. Profile M can support analytics metadata and events between devices and clients. Check the features required at both ends. Check the profile and firmware per camera model, then test a live stream, because a label alone does not prove it works."
---

Your integration partner asks one question about your cameras: "Are they ONVIF Profile S or T?" Your installer says "all ONVIF". Your IT head wants to know if that is enough to sign off.

This post is for security heads and IT teams who run camera fleets across plants, warehouses and hospitals. It explains what Profile S, T and M each cover, and what to write down before connecting a fleet to video analytics. For the wider question of whether ONVIF means everything works, read the [ONVIF feature guide](/features/guides/onvif-integration).

## What a profile is

ONVIF is an open standard that lets cameras, recorders and software from different makers talk to each other. A profile is a defined bundle of functions. The standards body publishes the list of profiles and what each one covers on its [ONVIF profiles page](https://www.onvif.org/profiles/). A product is conformant to a profile only if it was tested and registered for it.

Profiles are not grades. Profile T is not simply "better S". They cover different jobs, and a camera can carry several.

## Profile S, T and M at a glance

| Profile | Main job | What it means for analytics |
|---|---|---|
| S | Basic video streaming and camera control | Lets software pull a live stream |
| T | Advanced streaming, including H.265 and imaging settings | Lets software pull a newer stream type and set the picture |
| M | Passing analytics metadata and events | Supports exchange of analytics metadata and events where implemented |

Two other profiles come up often. Profile G covers recording and storage on devices, and Profile Q covers quick setup. Neither decides whether analytics can read your camera.


## Profile S: the older basic stream

Profile S is the oldest profile in common use. It is about setting up a video stream and controlling a camera, for example pan and tilt. Most IP cameras sold in the last decade list it. For an analytics platform that reads video, Profile S is often the minimum.

## Profile T: the newer stream

Profile T follows Profile S. It adds support for newer video formats such as H.265 and more picture settings. If your cameras use H.265 to save storage, ask whether the analytics platform can read that stream. Many sites find that older cameras list only S, and newer ones list S and T.

## Profile M: events, not intelligence

Profile M standardises how analytics data, such as object metadata and events, is exchanged. It does not add detection to a camera. Check which Profile M features the device and client implement for the intended metadata or event path. Conformance alone does not establish event accuracy or usefulness.

Ask whether the analytics platform reads video, exchanges analytics metadata or consumes events from another device or platform. Video access requires a working stream. For metadata and events, verify the supported device and client features and test the intended integration.

## What to record for every camera

Do not write "ONVIF" in your camera register. Write these:

1. **Make, model and firmware version.** Profile listings are tied to firmware.
2. **Profiles listed** for that model, taken from the maker's documentation or the ONVIF product listing.
3. **Stream codec** in use: H.264 or H.265.
4. **Resolution and frame rate** of the stream you will share.
5. **Whether the stream opened** from the analytics server on a test day.

![Step-by-step diagram: What to record for every camera. 1. Make, model and firmware version 2. Profiles listed 3. Stream codec 4. Resolution and frame rate 5. Whether the stream opened](/insights/figures/onvif-profiles-s-t-m-explained-1.webp)


The last item matters most. A listing is a claim; a stream that opens is evidence. PGAK's [compatibility guide](/platform/compatibility) says the same: a brand or ONVIF label does not establish compatibility, so match model and firmware evidence to the analytics and test real conditions. Our [ONVIF Device Manager guide](/insights/onvif-device-manager-audit-cameras) shows one way to audit a fleet before you add AI.

## Where this fits with RTSP

Profile S and T tell software how to ask a camera for a stream. The stream itself usually travels over RTSP. If you are unsure how the two relate, our [RTSP explainer](/insights/rtsp-cctv-integration-explained) covers it, and [locking down RTSP streams](/insights/rtsp-security-lock-down-camera-streams) covers the security side.

## What PGAK does with this

Ai Alerto reads existing CCTV, and its [capability register](/platform/capabilities) shows each function at its stated state, including which ones are only a limited pilot. Whether a given camera model works is confirmed in a feasibility check on a few cameras, not assumed from a profile label. The same guide explains why: a device can stream video over a standard interface and still not pass its events, PTZ control or audio the same way.

Start small. Pick the two or three oldest cameras, because those are where surprises appear, and test them first. Then widen to the fleet. For how this fits an enterprise rollout, see [AI video analytics for enterprises](/ai-video-analytics).

## Frequently asked questions

### What is the difference between ONVIF Profile S and Profile T?

Profile S is the older profile for basic video streaming and camera control. Profile T is its successor for advanced streaming and adds, among other things, H.265 video and imaging settings. A camera can support both, so read the listing for the exact model.

### Does ONVIF Profile M add AI to a camera?

No. Profile M standardises how analytics metadata and events are passed between devices and software. It does not give a camera any detection ability. The analytics still has to run somewhere, on the camera or on a separate platform.

### Which ONVIF profile do I need to connect existing cameras to analytics?

For reading video, Profile S or T is usually what matters. Profile M can support analytics metadata and events between devices and clients. Check the features required at both ends. Check the profile and firmware per camera model, then test a live stream, because a label alone does not prove it works.

[Get a free enterprise security cost assessment](/enterprise-assessment).

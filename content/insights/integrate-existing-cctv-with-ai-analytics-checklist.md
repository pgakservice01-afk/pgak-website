---
title: "Integrate existing CCTV with AI analytics: a step-by-step checklist"
metaTitle: "Integrate Existing CCTV With AI Analytics: Checklist"
date: "2026-12-22"
category: "Buying Guide"
excerpt: "Most plants and warehouses can add analytics to cameras they already own. This checklist covers the audit, the stream, the network and the pilot, in order."
metaDescription: "How to integrate existing CCTV cameras with AI analytics: audit cameras, check ONVIF and RTSP streams, plan the network and run a pilot in order."
readTime: 5
image: "/insights/covers/integrate-existing-cctv-with-ai-analytics-checklist.webp"
imageCaption: "Illustrative image; not a customer site."
faqs:
  - q: "Can I use my existing CCTV cameras for AI video analytics?"
    a: "Often yes, if the cameras are IP cameras that can give a stream over ONVIF or RTSP and their view shows the event you want. Analogue cameras need an encoder first. Each camera should be checked, because some views are unsuitable."
  - q: "Do I connect analytics to the camera or to the recorder?"
    a: "Either can work. Taking video from the NVR or VMS adds no extra load on each camera, while taking it from the camera can give a cleaner stream. Ask the supplier which they use, and test that your recorder allows a second read of the stream."
  - q: "Will adding AI analytics disturb my existing recording?"
    a: "It should not, if the analytics takes a read-only copy of the stream. Confirm this in the pilot by checking that recording, playback and retention behave as before. Ai Alerto is an analytics layer; it is not a replacement video management system."
  - q: "What should I check first before integration?"
    a: "Make a list of cameras with make, model, resolution, codec and where each one points. Then test whether each can be reached over the network with a stream address. That one list answers most of the compatibility questions."
---

You already own the cameras. A supplier tells you the analytics will "work with anything". Your IT head asks what that means for the recorder, the network and the warranty, and nobody has the answer written down.

This checklist is for security, IT and operations heads who want to add analytics to existing CCTV and need to know what to check, in order.

## Step 1: List every camera

Make one row per camera: make and model, resolution, codec, what it points at, and whether it connects to an NVR, a DVR or a VMS. Our post on [DVR or NVR](/insights/dvr-vs-nvr-which-do-you-have) helps if you are unsure what you have.

Analogue cameras on a DVR need an encoder to give a network stream. Our [compatibility page](/platform/compatibility) explains how camera access is handled and what to bring to a review.

## Step 2: Check the view, not just the camera

A camera that records well may still be wrong for analytics. Ask of each one whether it can see the event: the person, the vehicle, the doorway or the line. Height, glare, distance and obstruction decide this. A view that cannot show the event to a person reviewing the clip will not show it to software either.

## Step 3: Confirm the stream

Analytics needs a video stream it can read. Two standards matter.

- **RTSP** is a way to ask a camera or recorder for a video stream at a given address.
- **ONVIF** is a standard that lets devices be found and described, and usually leads to an RTSP address.

Read [ONVIF and AI compatibility](/features/guides/onvif-integration) and [RTSP explained for CCTV integration](/insights/rtsp-cctv-integration-explained). For each camera, confirm both are switched on and note the address and login that will be used. Keep credentials with the right owner, not in an email.

## Step 4: Decide where to take the video from

You can read the stream from each camera, or from the NVR or VMS.

- **From the camera:** cleaner and independent of the recorder, but each camera now serves two readers.
- **From the recorder:** less load on cameras, but dependent on what the recorder allows.

Either way, the analytics should take a read-only copy. Our [VMS integration page](/platform/vms-integration) states the position: Ai Alerto works alongside your VMS, and it is not one.

## Step 5: Plan the network and processing

Analytics reads video all day. Check the switch uplinks, the number of streams and where the processing runs. If it runs at the site, size the local hardware. If it runs elsewhere, check the uplink. Our [bandwidth and cloud transfer calculator](/calculators/bandwidth-and-cloud-cost) multiplies streams by bitrate, and [edge analytics for CCTV](/insights/edge-analytics-cctv-processing-location) compares the two designs.

## Step 6: Decide who responds

Write down who receives each alert, what they do, and who checks that the alert actually arrived. This is where many integrations stall, long after the video connection works.

## Step 7: Run a pilot on a few cameras

1. **Choose three to five cameras** that pass the view check.
2. **Pick one event type** your team can count by hand.
3. **Connect read-only streams** and confirm recording is unchanged.
4. **Run it for a set period** across normal shifts.
5. **Review every flag** as correct, false or unclear.
6. **Compare with your baseline** and record misses.
7. **Decide** whether to add cameras, change views or stop.

![Step-by-step diagram: Step 7: Run a pilot on a few cameras. 1. Choose three to five cameras 2. Pick one event type 3. Connect read-only streams 4. Run it for a set period 5. Review every flag 6. Compare with your baseline 7. Decide](/insights/figures/integrate-existing-cctv-with-ai-analytics-checklist-1.webp)

PGAK does not publish accuracy or savings figures for Ai Alerto. A pilot on your own cameras measures them against a recorded baseline. See our [AI video analytics overview](/ai-video-analytics) and the [capability register](/platform/capabilities) for the evidence state of each function.

## Checklist summary

- **Camera list:** one row per camera.
- **View check:** each camera can show the event.
- **Stream check:** ONVIF and RTSP confirmed.
- **Read-only access:** recording stays untouched.
- **Network and processing:** sized for the number of streams.
- **Response owner:** named for each alert.
- **Pilot:** a few cameras, one event, a baseline.

## Frequently asked questions

### Can I use my existing CCTV cameras for AI video analytics?

Often yes, if the cameras are IP cameras that can give a stream over ONVIF or RTSP and their view shows the event you want. Analogue cameras need an encoder first. Each camera should be checked, because some views are unsuitable.

### Do I connect analytics to the camera or to the recorder?

Either can work. Taking video from the NVR or VMS adds no extra load on each camera, while taking it from the camera can give a cleaner stream. Ask the supplier which they use, and test that your recorder allows a second read of the stream.

### Will adding AI analytics disturb my existing recording?

It should not, if the analytics takes a read-only copy of the stream. Confirm this in the pilot by checking that recording, playback and retention behave as before. Ai Alerto is an analytics layer; it is not a replacement video management system.

### What should I check first before integration?

Make a list of cameras with make, model, resolution, codec and where each one points. Then test whether each can be reached over the network with a stream address. That one list answers most of the compatibility questions.

[Get a free enterprise security cost assessment](/enterprise-assessment).

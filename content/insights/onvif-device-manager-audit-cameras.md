---
title: "ONVIF Device Manager: Audit Cameras Before Adding AI"
metaTitle: "ONVIF Device Manager: Audit Cameras for Analytics"
date: "2026-12-25"
category: "Camera Setup"
excerpt: "How to use ONVIF Device Manager to list profiles, stream addresses and settings on existing cameras, so an AI analytics pilot starts from facts."
metaDescription: "ONVIF Device Manager shows each camera's profiles, stream address and encoder settings. Use it to audit existing CCTV before adding AI video analytics."
readTime: 5
image: "/insights/covers/onvif-device-manager-audit-cameras.webp"
faqs:
  - q: "What is ONVIF Device Manager used for?"
    a: "It is a free desktop tool that discovers ONVIF cameras on a network and shows their identity, profiles, stream address and video settings. Integrators use it to check what a camera offers before connecting it to a recorder or analytics software."
  - q: "Does an ONVIF label mean AI analytics will work on the camera?"
    a: "No. ONVIF conformance covers specific profiles and functions. Analytics also needs a usable stream, enough resolution and a stable frame rate, so test the actual camera on its actual view."
  - q: "Is it safe to change camera settings in ONVIF Device Manager?"
    a: "Treat it as read-only for an audit. Changes to video profiles and encoder settings are written to the camera and can affect the recorder. Make any change deliberately, with the site's approval, and note the old values first."
---

An enterprise has 200 cameras across four sites and wants to try AI video analytics on the ones it already owns. The first question from any vendor is simple: what do these cameras actually offer? Nobody on site knows. The brand names are on a sheet, but the settings are not.

ONVIF Device Manager, a free desktop tool, can answer that for each camera in minutes. This post shows how to use it as an audit step, what to record, and where its answers stop.

## What the tool does, and what it does not

ONVIF is a standard that lets cameras and software from different makers talk to each other. ONVIF Device Manager discovers cameras that speak it on the same network and lists what each one reports: identity, firmware, profiles and the stream address.

It does not judge image quality, and it does not tell you whether analytics will work. It tells you what the camera says it can do. The rest needs a test. PGAK's [compatibility page](/platform/compatibility) says the same: a brand or ONVIF label does not establish compatibility, so match model and firmware evidence to the analytics and test representative conditions.

## Before you start

Run the audit from a laptop on the camera network, ideally with the site IT team present.

- Get permission from the site IT or security head.
- Use a read-only account on the cameras where one exists.
- Never share camera passwords by email. Enter them on the laptop only.
- Keep the camera network's own rules: some sites block discovery traffic.

## The audit, step by step

1. Open the tool and let it discover cameras. If a camera is missing, refresh the list. If it still does not appear, ONVIF may be turned off in the camera or the camera is not on this network segment.
2. Select one camera and log in with the account the site provides.
3. Open the identification view and note the make, model, firmware and ONVIF version.
4. Open the profiles list and note each profile's codec, resolution and frame rate.
5. Read the stream address for the profile you would use, and note the port.
6. Record the result in the sheet below, then move on to the next camera.

![Step-by-step diagram: The audit, step by step. 1. Open the tool and let it discover cameras 2. Select one camera and log in with the account the site provides 3. Open the identification view and note the make, model, firmware and ONVIF version 4. Open the profiles list and note each profile's](/insights/figures/onvif-device-manager-audit-cameras-1.webp)


Menu names differ a little between versions, so follow the labels you see.

## What to record for each camera

A shared sheet turns the audit into something a vendor can use.

| Field | Why it matters |
|---|---|
| Make, model, firmware | Compatibility is judged per model and firmware |
| Camera name and location | Ties the row to a view and an area |
| Codec, resolution, frame rate | Analytics needs a usable stream, not a maximum |
| Second stream available | A lighter stream can be used for analytics |
| Stream address and port | Needed to connect software; keep it off email |
| Notes | Failed login, no profile, odd behaviour |

![Comparison: What to record for each camera. Columns: Field, Why it matters. Rows: Make, model, firmware; Camera name and location; Codec, resolution, frame rate; Second stream available; Stream address and port; Notes](/insights/figures/onvif-device-manager-audit-cameras-2.webp)

Do not paste passwords or full stream addresses with credentials into the sheet. Our [scope worksheet](/resources/scope-worksheet) lists the recorder and camera details a pilot scope needs, and says who is responsible for which part.

## Read the results with care

Look for cameras that cannot be reached, report no profile or offer only a low resolution. These are the first to drop from a pilot or to plan for replacement. Look also for sites where every camera is on one profile at a very high bitrate, since that affects bandwidth. The [bandwidth calculator](/calculators/bandwidth-and-cloud-cost) shows how stream count and bitrate add up: its worked example is 8 streams at 2 Mbps, which is 16 Mbps of traffic before headroom.

Then keep the safety rule: use the tool to read, not to change. Guides note that edits to video profiles and encoder settings are written to the camera, so a change can alter what the recorder receives.

## What the audit cannot tell you

The tool says nothing about the view. A camera with a perfect profile can still point at glare, sit too high or be too far for the task. Check the picture too: the [camera resolution against distance guide](/insights/camera-resolution-vs-distance) helps judge whether a view has enough detail, and [adding AI to existing CCTV cameras](/insights/add-ai-to-existing-cctv-cameras) covers the wider checklist.

## From audit to pilot

Hand the sheet to the analytics supplier with a short list of the views you care about. A good supplier will say which cameras suit the first use case and which do not, and will ask for a recorded sample before promising anything. Any savings or accuracy should be measured in a pilot against a recorded baseline, not promised from a spec sheet. Our overview of [AI video analytics for enterprises](/ai-video-analytics) explains how a pilot is scoped.

## Frequently asked questions

### What is ONVIF Device Manager used for?

It is a free desktop tool that discovers ONVIF cameras on a network and shows their identity, profiles, stream address and video settings. Integrators use it to check what a camera offers before connecting it to a recorder or analytics software.

### Does an ONVIF label mean AI analytics will work on the camera?

No. ONVIF conformance covers specific profiles and functions. Analytics also needs a usable stream, enough resolution and a stable frame rate, so test the actual camera on its actual view.

### Is it safe to change camera settings in ONVIF Device Manager?

Treat it as read-only for an audit. Changes to video profiles and encoder settings are written to the camera and can affect the recorder. Make any change deliberately, with the site's approval, and note the old values first.

[Get a free enterprise security cost assessment](/enterprise-assessment).

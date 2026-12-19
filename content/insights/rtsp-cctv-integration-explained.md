---
title: "RTSP explained for CCTV integration with analytics"
metaTitle: "RTSP for CCTV Integration: How It Works and Tests"
date: "2026-12-19"
category: "Camera Setup"
excerpt: "RTSP is how analytics software usually pulls video from a CCTV camera or recorder. See what an RTSP address contains, what it cannot carry, and how to test it."
metaDescription: "RTSP explained for CCTV: what an RTSP URL contains, how analytics software uses it, what it does not carry, and a simple test before any integration."
readTime: 6
image: "/insights/covers/rtsp-cctv-integration-explained.webp"
imageCaption: "Illustrative image; not a customer site."
faqs:
  - q: "What is RTSP in CCTV?"
    a: "RTSP, the Real-Time Streaming Protocol, is a way for software to ask a camera or recorder for its live video. The software connects to an RTSP address, requests a stream, and the video then arrives over a separate channel. Most IP cameras and many recorders offer it."
  - q: "How do I find the RTSP address of my camera?"
    a: "The address follows a standard shape, but the path at the end differs by maker and model. Look in the camera's manual or web page, or ask the supplier. Then open the address in a media player on the same network to confirm it shows video."
  - q: "Is RTSP the same as ONVIF?"
    a: "No. ONVIF is a standard for how devices describe themselves and are controlled, and it can tell software which RTSP address to use. RTSP is the protocol that carries the live stream request. A camera can offer one and not the other, so check both."
  - q: "Is RTSP secure?"
    a: "Plain RTSP does not encrypt the video, and sending a password inside the address is risky. Keep cameras on a separate network, use a dedicated read-only account for analytics, and do not expose RTSP to the open internet. Ask your IT team about a VPN for remote sites."
---

A vendor says: "Give us the RTSP links and we will connect to your cameras." Your installer nods. You are left wondering what an RTSP link is, who needs it and what could go wrong.

This post explains it in plain terms, for security heads, IT teams and installers who have to say yes or no to an integration.

## What RTSP does

RTSP is the Real-Time Streaming Protocol. It is defined in [RFC 7826 from the IETF](https://www.rfc-editor.org/rfc/rfc7826). In practice it is the request that analytics software, a recorder or a viewer sends to a camera: "send me your live video".

RTSP sets up and controls the session. The video itself usually travels separately. That is why a stream can fail even when the address looks right: the control step works but the video path is blocked.

## What an RTSP address contains

An address has the same parts on every camera, and a different path at the end.

| Part | Example shape | What it tells the software |
|---|---|---|
| Scheme | rtsp:// | Use the streaming protocol |
| Login | a username and password | Who is asking |
| Host and port | the camera or recorder address, often port 554 | Where to connect |
| Path | differs by maker and model | Which channel and which stream |

The path is where most mistakes happen. One camera path may select the main stream, another the substream. A recorder may give a different path for each channel. Always take the path from the maker's documentation for that exact model and firmware.

## RTSP, ONVIF and your recorder

[ONVIF](/features/guides/onvif-integration) is a standard that lets software discover a camera and ask for its stream address. RTSP then carries the request for video. A camera that says "ONVIF" does not automatically give a stream your analytics can use, so our [compatibility guide](/platform/compatibility) asks you to record the model, firmware, codec and channel and to test them.

Often the analytics read from the recorder rather than each camera. That is fine, but the recorder may give a different stream from the camera behind it. Decide which one you are testing.

## What RTSP does not carry

RTSP gives the picture. It does not hand over a recorder's own motion events or its smart alerts as analytics. If a recorder detects something, that is its own function. Analytics software running on the stream has to find events from the video itself, which is why the quality of that video matters. See [adding AI to existing CCTV cameras](/insights/add-ai-to-existing-cctv-cameras) for the first checks.

It also does not mean the stream is suitable. A readable picture can still be wrong for the task: wrong angle, too far, too dark. Our note on [camera resolution against distance](/insights/camera-resolution-vs-distance) covers that.

## Test before you integrate

1. **Get the address from the maker's documentation.** Match model and firmware.
2. **Use a read-only account.** Create one login only for analytics.
3. **Open it in a media player.** Use a player on the same network. If you see live video, the stream works.
4. **Check the stream details.** Note codec, resolution, frame rate and bitrate.
5. **Leave it running.** Watch it for a full day and night for drops.
6. **Record the result.** Write down the address pattern, but never the password.

![Step-by-step diagram: Test before you integrate. 1. Get the address from the maker's documentation 2. Use a read-only account 3. Open it in a media player 4. Check the stream details 5. Leave it running 6. Record the result](/insights/figures/rtsp-cctv-integration-explained-1.webp)

A stream that works for one minute may still drop at night or when a recorder is busy. That is why step 5 matters.

## Security points for IT

- Keep cameras on their own network segment.
- Use a dedicated read-only account, not the admin login.
- Do not open RTSP ports to the public internet.
- Plain RTSP is not encrypted, so keep it inside the site or inside a VPN.
- Limit how many analytics connections a camera or recorder must serve; each one adds load.

![Checklist: Security points for IT. Keep cameras on their own network segment; Use a dedicated read-only account, not the admin login; Do not open RTSP ports to the public internet; Plain RTSP is not encrypted, so keep it inside the site or inside a VPN; Limit how many analytics connections a camera](/insights/figures/rtsp-cctv-integration-explained-2.webp)

## What to ask the analytics supplier

- Which streams do you need, main or sub, and at what resolution?
- How many simultaneous connections will you open to each camera or recorder?
- Where does the software run, and does the video leave the site?
- How do you report a dropped stream?

PGAK describes its own stance on this on the [AI video analytics pages](/ai-video-analytics): analytics work alongside the video system you already have, and a feasibility check on your own cameras comes first.

## Frequently asked questions

### What is RTSP in CCTV?

RTSP, the Real-Time Streaming Protocol, is a way for software to ask a camera or recorder for its live video. The software connects to an RTSP address, requests a stream, and the video then arrives over a separate channel. Most IP cameras and many recorders offer it.

### How do I find the RTSP address of my camera?

The address follows a standard shape, but the path at the end differs by maker and model. Look in the camera's manual or web page, or ask the supplier. Then open the address in a media player on the same network to confirm it shows video.

### Is RTSP the same as ONVIF?

No. ONVIF is a standard for how devices describe themselves and are controlled, and it can tell software which RTSP address to use. RTSP is the protocol that carries the live stream request. A camera can offer one and not the other, so check both.

### Is RTSP secure?

Plain RTSP does not encrypt the video, and sending a password inside the address is risky. Keep cameras on a separate network, use a dedicated read-only account for analytics, and do not expose RTSP to the open internet. Ask your IT team about a VPN for remote sites.

[Get a free enterprise security cost assessment](/enterprise-assessment).

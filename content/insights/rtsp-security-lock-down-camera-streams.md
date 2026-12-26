---
title: "Is RTSP Secure? Locking Down Camera Streams"
metaTitle: "Is RTSP Secure? How to Lock Down CCTV Streams"
date: "2026-12-26"
category: "Camera Setup"
excerpt: "Plain RTSP does not encrypt video, and a password in the stream address is easy to leak. Here is what to check, and how to lock down streams across sites."
metaDescription: "Is RTSP secure? Plain RTSP does not encrypt video. Learn what to check on cameras and recorders, and how to protect streams that analytics software reads."
readTime: 5
image: "/insights/covers/rtsp-security-lock-down-camera-streams.webp"
imageCaption: "Illustrative image; not a customer site."
faqs:
  - q: "Is RTSP secure by default?"
    a: "No. Plain RTSP does not encrypt the video, and many cameras accept a login placed inside the stream address. Treat the stream as readable by anyone who can reach it on the network, then limit who can reach it."
  - q: "Should analytics software use the main admin login for RTSP?"
    a: "No. Create one read-only account used only for analytics, and change its password if the integration partner changes. If that login leaks, nobody can change camera settings or delete recordings with it."
  - q: "Do I need a VPN for RTSP between sites?"
    a: "If streams cross the public internet, yes, or an equivalent private link. Do not open the RTSP port on a router to the internet. Ask your IT team to carry the streams over a VPN or a private circuit."
---

An analytics vendor asks for the RTSP links of your cameras. Your installer pastes them into an email with the username and password inside. Then your IT head asks the fair question: is RTSP secure?

This post is for security heads and IT teams at plants, warehouses and hospitals who must say yes or no to such a request. For what RTSP is, read our [RTSP explainer](/insights/rtsp-cctv-integration-explained) first.

## What RTSP protects, and what it does not

RTSP, defined in [RFC 7826 from the IETF](https://www.rfc-editor.org/rfc/rfc7826), is a request for video. By itself it does not encrypt the picture. Many cameras also let a login sit inside the address, which means the password can end up in emails, chat messages and software logs.

Consumer Reports' digital lab [tested how camera video streams are exposed](https://innovation.consumerreports.org/how-secure-is-your-security-camera-unveiling-the-risks-of-rtp-video-streams/) and found that many devices let anyone on the network open a stream from a simple address. That is a test of consumer devices, not of your site, but the lesson holds: do not assume the camera guards the stream. Check it.

## Where the risk really sits

The camera is rarely attacked first. The weak points are usually around it:

- **Shared logins.** One admin password on every camera in every site.
- **Credentials in links.** The same address pasted into tickets and emails.
- **Open ports.** A router rule that exposes port 554 for remote viewing.
- **Flat networks.** Cameras on the same network as office laptops and guest Wi-Fi.
- **Old firmware.** Cameras never updated since installation.

![Checklist: Where the risk really sits. Shared logins; Credentials in links; Open ports; Flat networks; Old firmware](/insights/figures/rtsp-security-lock-down-camera-streams-1.webp)

## A lock-down table you can hand to IT

| Risk | What to do | Who checks |
|---|---|---|
| Admin login used for streams | Make one read-only analytics account per site | IT |
| Password in the link | Store it in the analytics tool, not in emails | Security head |
| Port open to the internet | Close it; use a VPN or private circuit | IT |
| Cameras on office network | Put cameras on their own network segment | IT / installer |
| Old firmware | Record version per camera; update on a schedule | Installer |
| Unused streams left on | Turn off streams nobody reads | Installer |


## Separate the camera network

Put cameras and recorders on their own network segment, with a firewall rule that lets only the analytics server and the recorder reach the camera streams. Office computers should not reach the cameras directly. This single step limits the damage if one laptop is infected, and it also stops a guest from opening a stream.

## Authentication: digest, not basic

Many camera makers offer a choice of authentication types. Basic sends the password in a form that is easy to read on the wire. Digest is better, because it does not send the password in clear text, though it still does not encrypt the video. Pick the stronger option the camera offers, and read the maker's documentation for that exact model and firmware.

## Remote sites: carry the streams privately

When analytics sit in one place and cameras in another, the streams cross a link. Use a VPN or a private circuit, not an open port. Plan the link size too, because encrypted tunnels still carry the full video. PGAK's [bandwidth and cloud cost calculator](/calculators/bandwidth-and-cloud-cost) gives a worked example: 8 streams at 2 Mbps is 16 Mbps of real traffic, and its headroom setting turns that into a 20.8 Mbps link to buy. Use your own bitrates, not those. Our guide on [reducing CCTV bandwidth across sites](/insights/reduce-cctv-bandwidth-multiple-sites) covers ways to cut it.

## Ask the vendor before you share anything

Before you send any stream address, ask the integration partner:

1. Do you need an account that can only read video?
2. Where is the password stored, and who can see it?
3. Does the stream leave our network, and if so, over what link?
4. Can we remove your access on the day the contract ends?

![Step-by-step diagram: Ask the vendor before you share anything. 1. Do you need an account that can only read video? 2. Where is the password stored, and who can see it? 3. Does the stream leave our network, and if so, over what link? 4. Can we remove your access on the day the contract ends?](/insights/figures/rtsp-security-lock-down-camera-streams-2.webp)

PGAK's [compatibility guide](/platform/compatibility) lists what we ask you to record about each camera and stream, and the [capability register](/platform/capabilities) shows each function at its stated state. A vendor who cannot answer these questions is not ready to read your cameras.

## What a good test looks like

Run a small pilot on a few cameras first. Confirm the read-only account cannot change settings, confirm the stream cannot be opened from an office laptop, and confirm access is removed when the pilot ends. For how Ai Alerto reads existing CCTV, see [AI video analytics for enterprises](/ai-video-analytics).

## Frequently asked questions

### Is RTSP secure by default?

No. Plain RTSP does not encrypt the video, and many cameras accept a login placed inside the stream address. Treat the stream as readable by anyone who can reach it on the network, then limit who can reach it.

### Should analytics software use the main admin login for RTSP?

No. Create one read-only account used only for analytics, and change its password if the integration partner changes. If that login leaks, nobody can change camera settings or delete recordings with it.

### Do I need a VPN for RTSP between sites?

If streams cross the public internet, yes, or an equivalent private link. Do not open the RTSP port on a router to the internet. Ask your IT team to carry the streams over a VPN or a private circuit.

[Get a free enterprise security cost assessment](/enterprise-assessment).

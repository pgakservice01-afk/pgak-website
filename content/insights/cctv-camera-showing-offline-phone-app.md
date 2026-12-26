---
title: "Why does my CCTV camera show offline in the phone app?"
metaTitle: "CCTV Showing Offline on Mobile: Checks Before Changes"
date: "2026-12-26"
category: "Camera Setup"
excerpt: "Separate phone access, local live view and recorded playback before changing a CCTV system. Keep a clear fault record for the owner or installer."
metaDescription: "CCTV offline in the phone app? Compare local and remote viewing, verify recorded playback, and prepare model-specific checks before changing equipment."
readTime: 6
image: "/insights/covers/cctv-camera-showing-offline-phone-app.webp"
imageCaption: "Reference image for camera setup; not a PGAK installation or an offline-camera test."
faqs:
  - q: "Why does my CCTV camera show offline on my phone?"
    a: "The app may be unable to reach the device or its remote service. Power, network, account and device issues are possible. Compare the affected channel on an authorised local viewer and the phone, then check recorded playback separately. These observations narrow the investigation; they do not prove one cause."
  - q: "Why does the camera work on Wi-Fi but show offline on mobile data?"
    a: "The two connections may use different access paths. Check the phone's internet access, app permissions and the system's approved remote-viewing route with its administrator. Local success does not prove the remote service is working, and a failed mobile test alone does not identify a router fault."
  - q: "Does offline in the app mean the camera is not recording?"
    a: "Not necessarily. Recording may continue on a recorder or camera storage, depending on the setup. Use an authorised playback account to inspect the affected channel and time window. A current live image does not prove that earlier footage was recorded or retained."
---

## Separate three questions before changing anything

An offline message in a CCTV phone app needs investigation. It does not establish whether the camera has stopped, whether local recording continues, or whether earlier footage is available.

Keep three questions separate: can you see the channel now, can you play the required recording, and can the authorised phone account reach the system? A working live view answers only the first question for that channel at that moment.

This guide helps a business owner collect useful observations. Device settings and repairs should follow the exact model's documentation and the site's agreed access arrangements.

## 1. Record the symptom and the affected channel

Write down the app name, displayed error, channel, time and phone connection. Is one camera affected, or every channel on the recorder? Did the issue start after a power cut, router replacement, account change or scheduled maintenance?

Keep screenshots private and hide account identifiers before sharing them. Do not include passwords, verification codes or device QR codes in an enquiry. If footage from a specific incident matters, tell the system owner the required channel and time window before troubleshooting changes begin.

An event log can suggest what to investigate. A recurring time or weather pattern does not, by itself, prove the cause.

## 2. Compare authorised viewing paths

Use the access you already have. Ask the administrator to perform checks that require a different account or network.

| Observation | What it helps establish | What still needs checking |
| --- | --- | --- |
| A local monitor shows the affected channel live | A local live image is available now | Recording, retention and phone access |
| Local live view works but phone viewing fails | The two viewing paths behave differently | App, account, device service and network path |
| The phone works on site Wi-Fi but fails on mobile data | The result changes with the connection | The approved remote route and phone connectivity |
| Other channels work but one does not | The symptom appears channel-specific | That channel's power, connection and configuration |
| Live view works but playback fails | Live and recorded access differ | Permissions, selected time, recording and storage |

[TP-Link's Tapo/Kasa viewing guide](https://www.tp-link.com/us/support/faq/2746/) treats local access, remote access and live/playback loading as separate troubleshooting scenarios. Those are product-specific examples, not proof that every CCTV app uses the same route.

For remote checks, first confirm that the phone can access the internet and that the intended app is permitted to use its current connection. Stay within the site's approved network policy. Do not disable a firewall, VPN requirement or network isolation to make a comparison.

## 3. Inspect power and connection status safely

At the site, an authorised person can note the camera, recorder and switch indicators and visible cable condition. Indicator meanings differ by model: a lit LED does not establish that footage is being recorded.

Check whether the system uses Wi-Fi, wired Ethernet, PoE or a separate power supply. Record recent changes rather than swapping adapters or disconnecting working equipment at random. Electrical work and inaccessible camera mounts belong with the responsible technician.

If a phone on the site network can open a website, that confirms that phone's internet path. It does not prove that a recorder on another network segment can reach its required service. [Hikvision's platform-access guidance](https://supportusa.hikvision.com/support/solutions/articles/17000146654-troubleshooting-platform-access-offline-on-device) illustrates that device registration and network checks can be distinct. Have the administrator interpret the settings for the actual model and deployment.

## 4. Check the intended app and account

Confirm the app is the manufacturer's supported app for the device and that the authorised account still has access. Record the app and firmware versions for support. A second approved phone can help compare results without sharing the owner's credentials.

Live view, playback and export may have different permissions. For example, [AXIS Camera Station Pro documents separate user privileges](https://help.axis.com/en-us/axis-camera-station-pro#user-or-group-privileges), including a viewer role that cannot access recorded video. This is an example of why live access should not be treated as playback access; check your own system's roles.

If an app restart or update is appropriate, follow the supported process. Sign-out, device removal and re-enrolment are different actions; confirm account recovery and ownership before changing them.

## 5. Verify the recording window independently

Use an authorised playback account on the recorder or supported client. Select the affected camera, date and time, and note the recorder's clock or timezone. Check the interval you need, including the period when the phone showed offline.

Record what was actually playable and any gaps. If the recording cannot be found, check permissions and the selected time before concluding it was lost. If it is found, that establishes availability for the checked interval, not continuous coverage of every camera.

Our [recording-health guide](/insights/cctv-camera-offline-how-to-know) separates visible camera status from saved footage. Use the [CCTV review guide](/insights/review-cctv-footage-faster) to keep reviewed intervals and unresolved gaps clear. Ask the owner to preserve needed recordings using the approved process.

## Record a shift handoff when the phone says offline

An installer needs to know which access path failed and whether the requested interval can be played. Use a separate row for each affected channel and time window. Record the site clock and recorder clock, including the time zone or any observed difference. Keep account identifiers and footage in the approved system.

| Handoff field | What to record |
| --- | --- |
| Symptom | App version, displayed error, affected channel and first observed time |
| Viewing comparison | Local live view and authorised phone view on the approved connection, with the time checked |
| Playback | Requested interval, recorder time, playable intervals and any gaps or permission limits |
| Next action | Named person who accepts the investigation, backup and agreed check-in time |
| Closure | Repeat the same viewing and playback checks after an authorised change. Record remaining gaps and who accepted the result. |

For example, a shift operator may see channel 2 live on the local monitor while the authorised phone app shows it offline. If playback is available for the requested interval, record that interval and the phone failure separately. Ask the owner to accept investigation of the remote-viewing path. If playback is unavailable or access is denied, record which occurred and refer the recording question to the responsible system owner. This example does not establish a cause.

When the app starts working again, record the time and connection used. Check the original playback interval again with an authorised account. Keep any unresolved gap open until the responsible owner has reviewed it. The [camera indicator guide](/insights/cctv-camera-light-blinking) explains why an LED alone cannot verify saved footage.

## 6. Agree changes and verify recovery

A restart may be part of a manufacturer's procedure, but it can interrupt viewing or recording. Agree the affected equipment, maintenance window and fallback with the owner first. Follow the model's shutdown and restart instructions rather than a universal unplugging time.

Firmware, Wi-Fi, DNS, remote-access and router changes also need an authorised plan. Avoid factory resets, storage formatting or opening new remote access as generic first steps.

After a change, repeat the same local, phone and playback checks. Note the result and any remaining gap. A single recovered session does not prove an intermittent problem is resolved. The [remote mobile-viewing guide](/insights/view-cctv-camera-on-mobile-when-away) and [maintenance checklist](/insights/cctv-maintenance-checklist-for-business) can help structure the follow-up.

## Prepare a useful assessment request

For a business site, prepare the camera count, recorder and camera models, app name, affected channels, error time and the comparison results. State whether the need is remote access, recording reliability or a later analytics assessment. These are different scopes.

[Request a camera assessment](/free-audit) to discuss the requirement and agree scope and timing. File transfer, access permissions and any repair work need separate agreement. Installers and dealers can use the [partner route](/partner-program).

## Frequently asked questions

### Why does my CCTV camera show offline on my phone?

The app may be unable to reach the device or its remote service. Power, network, account and device issues are possible. Compare the affected channel on an authorised local viewer and the phone, then check recorded playback separately. These observations narrow the investigation; they do not prove one cause.

### Why does the camera work on Wi-Fi but show offline on mobile data?

The two connections may use different access paths. Check the phone's internet access, app permissions and the system's approved remote-viewing route with its administrator. Local success does not prove the remote service is working, and a failed mobile test alone does not identify a router fault.

### Does offline in the app mean the camera is not recording?

Not necessarily. Recording may continue on a recorder or camera storage, depending on the setup. Use an authorised playback account to inspect the affected channel and time window. A current live image does not prove that earlier footage was recorded or retained.

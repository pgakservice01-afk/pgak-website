---
title: "Local vs cloud CCTV recording for multi-site companies"
metaTitle: "Local vs Cloud CCTV Recording for Many Sites"
date: "2026-12-21"
category: "Camera Setup"
excerpt: "Local recording is limited by disks and site risk. Cloud recording is limited by uplink and ongoing cost. Work out the bandwidth and storage numbers before you choose either."
metaDescription: "Local vs cloud CCTV recording for companies with many sites: how bandwidth, storage, retention and outages decide the choice, with a worked example."
readTime: 6
image: "/insights/covers/local-vs-cloud-cctv-recording-multi-site.webp"
imageCaption: "Illustrative image; not a customer site."
faqs:
  - q: "Is cloud CCTV recording better than local recording?"
    a: "Neither is better in every case. Local recording keeps working when the internet drops and uses no uplink. Cloud recording keeps footage safe if a recorder is stolen or damaged and makes remote access simpler. Many multi-site companies record locally and copy only selected clips or events to the cloud."
  - q: "How much internet bandwidth does cloud CCTV recording need?"
    a: "Add up the bitrate of every stream you upload, then add headroom. Eight streams at 2 Mbps need 16 Mbps of actual traffic. With a 1.3 headroom factor, the link to plan for is about 20.8 Mbps, and that is upload speed, not download. Test the real uplink at each site."
  - q: "What happens to cloud recording when the internet fails?"
    a: "It depends on the setup. Some systems keep a local buffer and upload later; others lose the footage for that period. Ask the supplier how long the buffer lasts and what happens after it fills, then test it by unplugging the link during a trial."
  - q: "Can I keep my existing recorders and still use the cloud?"
    a: "Often yes. Keep the recorders for continuous local recording, and send only alerts, snapshots or chosen clips to the cloud. That cuts the uplink needed. Check that your recorders can export in a form the cloud service accepts."
---

A head of security with twenty sites asks a simple question: should each site keep its own recorder, or should everything go to the cloud? The vendor deck says cloud. The site manager says the internet at the godown fails twice a week.

Both are right about something. This post helps security, IT and finance heads decide with numbers instead of slogans.

## What each option really means

**Local recording** stores video on a recorder (DVR or NVR) or a server at the site. The disks, the power and the physical safety of that box are your problem.

**Cloud recording** sends video, or part of it, over the internet to storage run by a provider. The uplink, the contract and the access rules become your problem.

A third pattern is common: record everything locally, and send alerts, snapshots or short clips to the cloud. That keeps the evidence that matters off-site without carrying every stream.

## Start with the bandwidth

Cloud recording is limited by the upload speed at each site, not the download speed that your ISP advertises.

Our [bandwidth and cloud transfer calculator](/calculators/bandwidth-and-cloud-cost) shows the arithmetic. Its worked example: 8 streams at 2 Mbps, running 24 hours for 30 days, with a headroom factor of 1.3 on the link.

- Actual traffic: 16 Mbps.
- Link to buy: 20.8 Mbps, because headroom sizes the link, not the data.
- Data transferred: 5,184 GB in the month.

![Checklist: Start with the bandwidth. Actual traffic: 16 Mbps; Link to buy: 20.8 Mbps, because headroom sizes the link, not the data; Data transferred: 5,184 GB in the month](/insights/figures/local-vs-cloud-cctv-recording-multi-site-1.webp)

Apply the same method to a site with 16 cameras at 2 Mbps: 32 Mbps of actual traffic and about 41.6 Mbps of uplink with the same 1.3 factor. Many branch sites do not have that upload speed. Uploading every camera all the time is the main reason cloud recording gets expensive or fails.

To cut the load, lower the bitrate on cameras that do not need detail, record on motion, or upload only events. Our note on [reducing CCTV bandwidth across multiple sites](/insights/reduce-cctv-bandwidth-multiple-sites) goes through each lever.

## Then the storage

Local storage is limited by disk size. The [CCTV storage calculator](/calculators/cctv-storage) example: 16 cameras at 2 Mbps, recording 24 hours a day for 30 days, gives 10.368 TB of footage. With a usable-capacity factor of 0.8, that is 12.96 TB to buy, before any RAID overhead.

Cloud storage has the same footage volume, billed by the provider's terms. Use the same calculation to ask for a quote on the same retention period. Our [storage and bandwidth guide](/resources/storage-bandwidth) explains the inputs.

## Compare the two on what you care about

| Question | Local recording | Cloud recording |
|---|---|---|
| Works when the internet drops | Yes | Only with a local buffer |
| Footage survives theft or fire at the site | No, unless copied | Yes, once uploaded |
| Uplink needed | Low | High if all streams go up |
| Cost pattern | Hardware and disks up front | Recurring, tied to retention and cameras |
| Remote viewing across sites | Needs a VPN or a VMS link | Simpler in principle |
| Who controls access | Your IT team | You and the provider |

The table is a starting point. Check each row against your own sites and ask suppliers for their terms in writing. We do not quote prices here; the right figure depends on cameras, retention and provider.

## Retention and rules

Decide how long you keep footage before choosing where. Retention drives storage, and a longer period costs more in either model. Set it by purpose: daily operations, investigations, audits or legal needs. Check the rules that apply to your business and sector with your legal team. Do not assume one number fits every site.

Also decide who may export footage, how every export is logged, and when old footage is deleted. This is as important as the storage choice.

## What about analytics

If you plan to add [AI video analytics](/ai-video-analytics) to existing cameras, the recording choice affects it. Analytics reads video streams, usually at the site, from cameras or recorders. Keeping recorders in place and adding analytics beside them avoids moving every stream to the cloud. See how [analytics sits alongside your existing CCTV](/insights/ai-video-analytics-modules-existing-cctv).

## Decision checklist

1. **Measure the real uplink at each site.** Test at the busiest hour, not the quietest.
2. **List the streams and bitrates.** Use the calculator, not the brochure.
3. **Set retention by purpose.** Write the number of days per site type.
4. **Test an outage.** Pull the internet cable and see what is kept and what is lost.
5. **Check theft and fire risk.** Decide which sites need an off-site copy.
6. **Agree access and export rules.** Name who can view, export and delete.
7. **Pilot one site first.** Compare running cost and failures against a recorded baseline.

![Step-by-step diagram: Decision checklist. 1. Measure the real uplink at each site 2. List the streams and bitrates 3. Set retention by purpose 4. Test an outage 5. Check theft and fire risk 6. Agree access and export rules 7. Pilot one site first](/insights/figures/local-vs-cloud-cctv-recording-multi-site-2.webp)


The result may differ by site. A small branch with weak internet may stay local, while a high-risk site with a good link may keep an off-site copy.

## Frequently asked questions

### Is cloud CCTV recording better than local recording?

Neither is better in every case. Local recording keeps working when the internet drops and uses no uplink. Cloud recording keeps footage safe if a recorder is stolen or damaged and makes remote access simpler. Many multi-site companies record locally and copy only selected clips or events to the cloud.

### How much internet bandwidth does cloud CCTV recording need?

Add up the bitrate of every stream you upload, then add headroom. Eight streams at 2 Mbps need 16 Mbps of actual traffic. With a 1.3 headroom factor, the link to plan for is about 20.8 Mbps, and that is upload speed, not download. Test the real uplink at each site.

### What happens to cloud recording when the internet fails?

It depends on the setup. Some systems keep a local buffer and upload later; others lose the footage for that period. Ask the supplier how long the buffer lasts and what happens after it fills, then test it by unplugging the link during a trial.

### Can I keep my existing recorders and still use the cloud?

Often yes. Keep the recorders for continuous local recording, and send only alerts, snapshots or chosen clips to the cloud. That cuts the uplink needed. Check that your recorders can export in a form the cloud service accepts.

[Get a free enterprise security cost assessment](/enterprise-assessment).

---
title: "CCTV rack size: how many U for the NVR, switch and UPS"
metaTitle: "CCTV Rack Size: 4U, 6U, 9U or 12U for Your NVR"
date: "2026-12-07"
category: "Camera Setup"
excerpt: "4U, 6U, 9U or 12U? Count the rack units your NVR, PoE switch, patch panel and UPS need, check the depth, and leave room for heat and the next cameras."
metaDescription: "CCTV rack size: count the units for the NVR, PoE switch, patch panel and UPS, check cabinet depth, and see a worked example for a 12-camera building."
readTime: 5
image: "/insights/covers/cctv-rack-size-nvr-switch-ups.webp"
imageCaption: "Illustrative setting; not a PGAK design drawing or a customer project."
faqs:
  - q: "What size rack do I need for a CCTV system?"
    a: "Add up the rack units of every device that goes in: patch panel, cable managers, PoE switch, NVR, router shelf and any rack-mount UPS. Then add two or three spare units for airflow and growth. A small building often lands between 6U and 12U, but your own equipment list decides it."
  - q: "What does 4U, 6U or 9U mean?"
    a: "U is a rack unit, the height of one slot in a 19-inch rack. One U is 44.45 mm, or 1.75 inches, so a 9U cabinet has nine slots. The number tells you usable height only. Depth, load rating and ventilation are separate figures you check on the cabinet's datasheet."
  - q: "Will my NVR fit in a wall-mount CCTV rack?"
    a: "Check the recorder's mounting method, assembled height and depth with cables connected. Wall cabinets are often shallow. If a supported shelf is needed, check its load rating and the total shelf-plus-recorder height and clearances; do not automatically add a fixed extra 1U."
  - q: "Should the UPS go inside the CCTV rack?"
    a: "Only if it is a rack-mount model and the cabinet's load rating can carry it with its batteries. Batteries are heavy and a wall cabinet has a weight limit. Many small sites keep a tower UPS on the floor beside the rack and run its output up into the cabinet."
---

The installer says "a 6U rack is enough". Three months later the recorder sits on top of the cabinet because it did not fit, the door will not close over the patch cords, and the switch runs warm. A CCTV rack is a small line in the project, and it is easy to get wrong.

This post shows how to count rack units for a CCTV system, what to check besides height, and a worked example for a small building.

## What 4U, 6U and 9U mean

Racks for CCTV and network equipment are 19 inches wide inside. Their height is counted in rack units, written U. One U is 44.45 mm, or 1.75 inches. A 6U cabinet has six slots of that height; a 9U has nine.

The U number tells you usable height and nothing more. Two 9U cabinets can differ in depth, in the weight they can carry, and in how they let heat out. Read all four figures before you choose one.

## List every device that goes in

Start from the equipment list, not from a cabinet size. For a typical CCTV system the list looks like this:

- **Patch panel.** Camera cables end here, so a fault means swapping a short patch cord, not re-terminating at the switch. Usually 1U.
- **Cable manager.** A horizontal tray that keeps patch cords tidy. Usually 1U.
- **PoE switch.** Powers and connects the cameras. Many fit in 1U; check yours.
- **NVR.** Height depends on the model and its number of hard disk bays. Some are 1U, some are taller, and some have no rack ears and need a shelf.
- **Router or ISP modem.** Usually a desktop box, so it needs a shelf.
- **UPS.** Take the height, depth, support and weight requirements from the exact rack-mount UPS and any battery packs; models are not limited to 1U or 2U. A supported tower UPS may be placed outside the cabinet in a suitable location.
- **Fan or vent space.** Some cabinets have a roof fan; others need a fan panel or blank space.

![Checklist: List every device that goes in. Patch panel; Cable manager; PoE switch; NVR; Router or ISP modem; UPS; Fan or vent space](/insights/figures/cctv-rack-size-nvr-switch-ups-1.webp)

Take each height from the datasheet of the exact model, not from memory.

## A worked example: the 12-camera sample building

Our [sample deliverables page](/elv-consulting/sample-deliverables) shows a made-up building with 8 cameras in the first layout and 4 more added after the coverage review, so 12 in all. One of them, C08, watches the comms room itself. We used that building to size a rack. These are planning figures for the sample, not a design for your site.

Storage comes first, because it decides the recorder. With our [CCTV storage calculator](/calculators/cctv-storage), 12 cameras at an assumed 4 Mbps each, recording 24 hours a day for 30 days, need 15.55 TB of footage, or 17.28 TB of disk if a tenth of the space is kept free. Use the bitrate your own recorder reports; it changes the answer.

That capacity does not by itself determine the number of drives. Check the exact recorder's supported disk models and per-drive capacity, usable storage and any redundancy requirement. The table below assumes a multi-bay recorder for the sample; check the selected model's height before choosing the cabinet.

| Item | Units | Note |
| --- | --- | --- |
| 24-port patch panel | 1U | 12 cameras now, room for more |
| Cable manager | 1U | Below the patch panel |
| 16-port PoE switch | 1U | 12 ports used, 4 spare |
| Cable manager | 1U | Below the switch |
| Multi-bay NVR | 2U | Assumed; check the datasheet |
| Shelf for the router | 1U | Desktop router or modem |
| Spare | 2U | Airflow and the next cameras |
| **Total** | **9U** | Tower UPS kept on the floor |

If the selected UPS assembly adds an assumed 1U or 2U, this example totals 10U or 11U and a 12U cabinet is a candidate. Confirm the actual UPS, batteries, clearances, depth and load before choosing it. The table shows the method, not a universal cabinet size.

## Check depth before you buy

Height is the number people quote. Depth is the one that causes trouble. Wall cabinets are often sold in depths such as 450 mm and 600 mm, and a recorder with power and network cables plugged into its back needs more room than its own body.

Take the deepest device, add space for the rear cables to bend, and compare that with the cabinet's usable depth, not its outside size. If the recorder needs a shelf, include the supported shelf, recorder and required clearances as one measured assembly in the layout.

## Heat, power and weight

A PoE switch and recorder add heat. Plan the cabinet and equipment airflow path, room conditions and manufacturer clearances together. Fans, vents or blanking panels depend on that layout; spare U alone does not establish cooling. Check operating temperatures under the intended load.

Count power sockets as well. The switch, recorder, router and fan each need one, so plan a power strip inside the cabinet. Our guide to the [PoE switch power budget](/insights/poe-switch-cctv-camera-power-budget) shows how to check what the switch can feed, and the [CCTV power backup checklist](/insights/cctv-power-backup-checklist) covers what the UPS must keep running.

Finally, add up the weight of everything inside and compare it with the cabinet's load rating. This matters most when a UPS with batteries goes into a wall-mounted cabinet.

## Where the rack goes

A rack belongs to the comms room, not to whichever wall is free. Its position sets the cable length to every camera, and copper runs to PoE cameras have a length limit, so a camera that is too far away may need a second switch location. Put the rack on the drawings with the camera layout, somewhere it can be locked, reached from the front and kept cool.

Ai Alerto ELV consulting places racks and comms rooms as part of [network and cabling design](/elv-consulting/network-cabling-design), alongside the camera work described on the [ELV consulting](/elv-consulting) page. A rack layout drawing shows each device at its U position, so the installer and the reviewer can check the fit before anything is ordered.

## Questions to ask before ordering

- What is the height in U, and the depth, of every device on the list?
- Does the recorder have rack ears, or does it need a shelf?
- Where does the UPS sit, and what weight can the cabinet carry?
- How will heat leave the cabinet?
- How many spare units are left for the next cameras?

![Checklist: Questions to ask before ordering. What is the height in U, and the depth, of every device on the list?; Does the recorder have rack ears, or does it need a shelf?; Where does the UPS sit, and what weight can the cabinet carry?; How will heat leave the cabinet?; How many spare units are](/insights/figures/cctv-rack-size-nvr-switch-ups-2.webp)

If a quote says "6U rack" with no equipment list behind it, ask for the list.

## Frequently asked questions

### What size rack do I need for a CCTV system?

Add up the rack units of every device that goes in: patch panel, cable managers, PoE switch, NVR, router shelf and any rack-mount UPS. Then add two or three spare units for airflow and growth. A small building often lands between 6U and 12U, but your own equipment list decides it.

### What does 4U, 6U or 9U mean?

U is a rack unit, the height of one slot in a 19-inch rack. One U is 44.45 mm, or 1.75 inches, so a 9U cabinet has nine slots. The number tells you usable height only. Depth, load rating and ventilation are separate figures you check on the cabinet's datasheet.

### Will my NVR fit in a wall-mount CCTV rack?

Check the recorder's mounting method, assembled height and depth with cables connected. Wall cabinets are often shallow. If a supported shelf is needed, check its load rating and the total shelf-plus-recorder height and clearances; do not automatically add a fixed extra 1U.

### Should the UPS go inside the CCTV rack?

Only if it is a rack-mount model and the cabinet's load rating can carry it with its batteries. Batteries are heavy and a wall cabinet has a weight limit. Many small sites keep a tower UPS on the floor beside the rack and run its output up into the cabinet.

[Book a call about your ELV design](/elv-consulting#book-call).

---
title: "CCTV control room design: layout, screens and checklist"
metaTitle: "CCTV Control Room Design: Layout and Screen Checklist"
date: "2026-12-21"
updated: "2026-12-29"
category: "Camera Setup"
excerpt: "A CCTV control room is designed around what an operator must see, hear and do. Get the room, screens, comms and cabling decisions right before the drawings freeze."
metaDescription: "Plan CCTV control room screens, power and operator access. Run an incident drill before freezing the layout."
readTime: 8
image: "/insights/covers/cctv-control-room-design-layout-checklist.webp"
imageCaption: "Illustrative image; not a customer site."
faqs:
  - q: "What should a CCTV control room design include?"
    a: "It should cover the room's size and position, operator workstations, the video wall or monitors, power and cooling, cabling in and out, a separate equipment space, access control to the room, and what happens when the power or network fails. Decide these early, because later changes mean opening finished walls."
  - q: "How many monitors does a CCTV operator need?"
    a: "There is no fixed number. Start from how many cameras one person can usefully watch and what events they must act on. Most rooms show a few cameras at a time and rely on alerts, search and a larger shared screen for incidents. Test the layout with a real operator before ordering."
  - q: "Should the CCTV recorders sit inside the control room?"
    a: "Usually not on the operator's desk. Recorders and servers produce heat and noise, so they sit in a separate, cooled equipment space or rack room next to the control room. The operator sees video through workstations and screens, and the recorders stay behind a locked door."
  - q: "Who should review a control room design before construction?"
    a: "The security head who will run the room, the operators, the IT team that owns the network, and the electrical and air-conditioning consultants. Ask each one to mark what the drawing leaves out. A short review at drawing stage is far cheaper than changing a finished room."
---

You are three months from handover. The architect has drawn a room marked "CCTV control room" on the ground floor, about the size of a store room. Nobody has said how many operators will sit there, what they will watch, or where the cables will enter.

This post is for architects, MEP consultants, contractors and security heads who have to turn that label into a room that works on day one.

## Start with the operator, not the screen

A control room is a workplace. Before choosing a video wall, write down who sits there and what they do in a normal hour and in a bad one.

Ask these questions first:

- How many operators work in one shift, and does the room run 24 hours?
- What must an operator do when something happens: call a guard, raise an alarm, open a gate, inform the plant head?
- Which other systems do they use: access control, fire panel, public address, radio?
- Who else enters the room: supervisors, visitors, auditors?

The answers decide the floor area, the number of workstations and the quiet space for calls. A room built for one operator in the drawing often ends up with three people and a visitor.

## Plan the room in zones

Keep three zones, even in a small room.

| Zone | What it holds | Design point |
|---|---|---|
| Operator area | Desks, chairs, keyboards, monitors | Clear view of the shared screen, no glare on screens |
| Shared display | Video wall or large monitors | Placed so every operator reads it without turning |
| Equipment space | Recorders, servers, switches, UPS | Separate, cooled, locked; not on the operator's desk |

Put the equipment in its own space or rack row. Servers produce heat and fan noise, and an operator should not have to work beside them. Keep a clear route to the rack back so engineers can service it without disturbing the shift.

## Screens: show less, alert more

A wall of sixty small tiles looks impressive and tells an operator very little. People miss events on a crowded wall.

A better approach:

- Show a few cameras per operator at a usable size.
- Use alerts and search to bring the right camera forward when something happens.
- Keep one shared screen for the incident that the whole room needs to see.
- Set the monitor height and distance so the operator is not looking up for hours.

If your site runs [AI video analytics](/ai-video-analytics) on existing cameras, the alert list and its review screen need a place in the layout too. Decide whether it is a dedicated screen or part of each workstation.

## Check what the room can actually see

A good control room is useless if the cameras feeding it miss the area. Check coverage before you finalise screens. The [sample coverage model](/elv-consulting/cctv-design) on our CCTV design page is an invented building that shows how camera position and angle change what is covered and what is blind. It is not a control room design, and it does not claim to be one. It shows the habit to copy: test the camera layout against the plan, then decide which views reach the operator.

Our notes on [CCTV design standards and layout checks](/insights/cctv-design-standards-layout-checks) and [camera placement in a commercial building](/insights/cctv-camera-placement-commercial-building) cover that step.

## Cabling, power and network into the room

Most control room problems appear behind the walls. Mark these on the drawing:

1. **Cable routes.** Separate pathways for camera cables, network backbone and power, with space to add more later.
2. **Network.** A core switch or rack space sized for the cameras today and the cameras you add in the next phase. See [how to design a CCTV network](/insights/how-to-design-cctv-network).
3. **Power.** Clean supply with a UPS for the recorders, switches and workstations, and a plan for what stays up if the mains fails.
4. **Cooling.** Air conditioning that works when the building's main plant is off, if the room must run through outages.
5. **Spare conduit.** Empty conduit and rack space cost little at construction and a lot afterwards.

![Step-by-step diagram: Cabling, power and network into the room. 1. Cable routes 2. Network 3. Power 4. Cooling 5. Spare conduit](/insights/figures/cctv-control-room-design-layout-checklist-1.webp)


For the design work behind these decisions, see [ELV consulting for new buildings](/elv-consulting) and the [CCTV design service](/elv-consulting/cctv-design).

## Access, privacy and records

The control room sees everything, so protect it.

- Allow entry only to named people, and log who enters.
- Keep screens out of view from the door and any window.
- Decide who may export footage and how that export is recorded.
- Mark privacy zones on cameras early, so the operator never sees areas that should stay private.
- Keep a written procedure for failures: what the operator does if a camera, a recorder or the network goes down.

## Run an incident drill before freezing the screen layout

A drawing can show a clear view of the wall without showing how an operator gets from an alert to a decision. Before approving the room, ask the security lead, operator and systems designer to walk through one plausible site event. For example, use a delivery vehicle arriving outside its expected window. This is a tabletop scenario. It does not establish that any installed system detects the event.

1. **Start at receipt.** Identify the screen or console that would show the event, the camera view and the time reference. Ask the operator how to open the relevant view while another incident is on screen. Record which step needs an additional login or another person.
2. **Verify the decision.** Agree what the operator can actually see and what needs confirmation from the gate team. Use an approved sample view where available. If the view or integration is unavailable, mark the step untested and identify who will check it.
3. **Trace escalation.** Name the role that contacts the gate, the role that receives the call and the fallback when the first contact is unavailable. Record how acknowledgement is captured. Keep emergency procedures under the site's approved safety and security plans.
4. **Retrieve the record.** Ask the authorised operator to locate the relevant time window and identify the person allowed to export it. Record access restrictions and the approved handling process. Use a permitted sample or a written walkthrough if no footage can be shared.
5. **Record the decision.** Mark each step as demonstrated, planned or unresolved. Attach the drawing revision, reviewer and open issue owner. Revisit the layout if a screen, desk position, cable route or access boundary prevents the agreed workflow.

Keep the drill record with the room drawing and the shift procedure. A tabletop can reveal missing responsibilities. Equipment compatibility, recording availability and actual response still need site verification.

For a site specific review, [request an AI Alerto assessment](/free-audit) with the room plan, camera count and the decision the team needs to make. Installers can use the [partner route](/partner-program).

The [Axis industrial intrusion discussion](https://newsroom.axis.com/blog/intrusion-protection-industrial) describes operator verification as one possible step before response. It does not establish the capabilities of any proposed PGAK configuration.

## Control room checklist before drawings freeze

- **Operators and shifts are written down.** The room is sized for them, plus one visitor.
- **Three zones exist.** Operator area, shared display and a separate equipment space.
- **Screen plan is tested.** A real operator has looked at the layout, not only the vendor.
- **Camera coverage is checked.** Blind spots are known before screens are bought.
- **Pathways and spare conduit are marked.** Power, cooling and network routes appear on the drawings.
- **Access to the room is controlled.** Entry, screen visibility and export are covered.
- **Failure steps are on paper.** The operator knows what to do when a system drops.

![Checklist: Control room checklist before drawings freeze. Operators and shifts are written down; Three zones exist; Screen plan is tested; Camera coverage is checked; Pathways and spare conduit are marked; Access to the room is controlled; Failure steps are on paper](/insights/figures/cctv-control-room-design-layout-checklist-2.webp)


Where this stops: a checklist does not replace a drawing review. Room size, cooling load and cabling routes depend on the building and need a designer who has the plans.

## Frequently asked questions

### What should a CCTV control room design include?

It should cover the room's size and position, operator workstations, the video wall or monitors, power and cooling, cabling in and out, a separate equipment space, access control to the room, and what happens when the power or network fails. Decide these early, because later changes mean opening finished walls.

### How many monitors does a CCTV operator need?

There is no fixed number. Start from how many cameras one person can usefully watch and what events they must act on. Most rooms show a few cameras at a time and rely on alerts, search and a larger shared screen for incidents. Test the layout with a real operator before ordering.

### Should the CCTV recorders sit inside the control room?

Usually not on the operator's desk. Recorders and servers produce heat and noise, so they sit in a separate, cooled equipment space or rack room next to the control room. The operator sees video through workstations and screens, and the recorders stay behind a locked door.

### Who should review a control room design before construction?

The security head who will run the room, the operators, the IT team that owns the network, and the electrical and air-conditioning consultants. Ask each one to mark what the drawing leaves out. A short review at drawing stage is far cheaper than changing a finished room.

[Book a call about your ELV design](/elv-consulting#book-call).

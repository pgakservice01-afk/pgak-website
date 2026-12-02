---
title: "CCTV camera layout software: what free planners miss"
metaTitle: "CCTV Camera Layout Software: Free Planners Compared"
date: "2026-12-02"
category: "Camera Setup"
excerpt: "Free CCTV layout planners are good for a first sketch. Here is what they check, what they cannot see in a real building, and when a layout needs a proper coverage study."
metaDescription: "CCTV camera layout software: what free planners do well, what they miss in a real building, and a checklist for architects and contractors before pricing."
readTime: 5
image: "/insights/covers/cctv-camera-layout-software-free-planners.webp"
imageCaption: "Illustrative cable tray above a ceiling; not a PGAK project."
faqs:
  - q: "Is there free CCTV camera layout software?"
    a: "Yes. Several vendors and independent sites offer free browser planners where you upload a floor plan and place cameras with a view cone. They suit a first sketch. Check the limits of each free plan, because some features sit behind a paid tier."
  - q: "Can layout software find CCTV blind spots?"
    a: "It depends on the tool and model inputs. Check whether walls, columns, door positions and furniture are represented, and whether the tool tests each camera view against them. A drawing-based result still needs relevant assumptions and installed views verified."
  - q: "When should I use a CCTV design consultant instead of a planner?"
    a: "When the building is new, the drawings come from several parties, privacy zones matter, or the layout will be priced and installed by someone else. Then a coverage study, a camera schedule and a shop-drawing review reduce disputes later."
---

You have a floor plan and a deadline. A quick search for CCTV camera layout software gives you a dozen free planners. You drop the plan in, click out some cameras, and a neat set of view cones appears.

That is a fair way to start. The trouble is what the picture suggests. A cone that reaches the far wall can look like complete coverage. If the selected planner does not model obstructions and door positions, the drawing can overstate what the installed camera will see.

This post is for architects, MEP consultants and contractors. It shows what a free planner is good for, what it cannot tell you, and how to test a layout before it is priced.

## What free CCTV planners do well

For a first sketch, look for drawing import, a verified scale, camera position and viewing-angle controls. Check whether the selected free version provides these features and supports the camera type you intend to use.

Some add distance bands for the four levels of detail used in CCTV design: detect, observe, recognise and identify. [Axis explains the IEC 62676-4 pixel-density model](https://whitepapers.axis.com/en-us/pixel-density-based-on-iec-62676-4-2014) behind those levels. A few export a PNG or a parts list.

For a small shop or a house, that can be enough to agree where cameras should go. It also helps a client see why a camera needs a different lens or height.

## Where a flat view cone misleads

If the selected planner only overlays cones on a flat drawing, check what it leaves out:

- **Columns and partitions.** Are they modelled as obstructions, or does the cone extend through them?
- **Door swing.** Review the open and closed positions that matter to the required view.
- **Height.** Check the camera mounting height, target height and distance; a plan-view cone alone does not establish the vertical view.
- **Furniture and signage.** Confirm whether current shelving, planters and hanging boards appear in the supplied drawing or model.

Our post on [camera mounting height](/insights/cctv-camera-mounting-height-guide) shows how height changes what a camera sees. The post on [CCTV blind spots](/insights/cctv-blind-spots-where-thieves-look) shows the same problem in an existing building.

## A worked example: distance changes the detail

Planners often show a distance, but not what that distance means for detail. You can check it yourself with our [CCTV lens calculator](/calculators/cctv-lens).

Take a 4 MP camera, 2560 pixels wide, with a 90° horizontal view. It is mounted at 3 m and aimed at a person 1.6 m tall. The calculator gives these results for the pixel density at the subject:

| Floor distance | Width of scene | Pixels per metre | Pixel-density planning band |
| --- | --- | --- | --- |
| 5 m | 10.4 m | 246 | Recognise (near the identify level) |
| 10 m | 20.2 m | 127 | Recognise |
| 15 m | 30.1 m | 85 | Observe |
| 20 m | 40.1 m | 64 | Observe |

These are geometric best-case figures. Real lenses bend the image towards the edges, and low light, motion and compression all take detail away. So a cone drawn to 20 m does not mean a face can be recognised at 20 m.

## What a coverage study adds

A coverage study replaces the flat cone with a model. The walls, columns and doors are built, the cameras are placed with a height and direction, and each view is tested against what is in the way.

Our [sample coverage model](/elv-consulting/cctv-design) shows the idea on a made-up building. The first layout has 8 cameras and a little over a quarter of the area is blind at the Observe level. After a review, the layout has 12 cameras and about a tenth is blind. The model also shows a camera view reaching into a toilet through a door and represents a privacy mask for that region. On a real site, the proposed mask must be checked in live and recorded views.

That building is invented for illustration. It does not show what any real project will need. It shows what a model-based check can find that a flat plan hides.

## A short guide to choosing

| Your situation | A free planner | A coverage study |
| --- | --- | --- |
| One shop, one floor, one owner | May support a first sketch; verify the required views | Consider if obstructions, privacy or handover needs remain unresolved |
| Several floors or a complex plan | Good for a sketch | Worth considering |
| New building, many parties | Not enough on its own | Worth considering |
| Privacy zones such as toilets | Check the selected tool’s privacy-zone and obstruction features | Records proposed changes and the checks needed on site |
| Layout priced by another contractor | Weak as a contract document | Gives a schedule to price from |

## Questions to ask of any planner

Before you rely on a tool, check these points:

1. Does it let you set a verified scale?
2. Can it show mounting height, or only a plan view?
3. Does it model walls and columns, or only draw cones over them?
4. Does it show detail by distance, and for which levels?
5. What does the free plan leave out? Some features sit in a paid tier, so read the plan limits on the vendor's own page.
6. Can you export a camera schedule the contractor can price?

## Do not skip the schedule and the network

A layout is not a design until it carries a camera schedule: ID, location, height, lens, direction and task. It also needs a bandwidth and storage estimate for the camera count. Our [CCTV storage calculator](/calculators/cctv-storage) gives a first figure for that.

Ai Alerto ELV consulting treats [CCTV, networking and cabling](/elv-consulting) as one set of decisions for this reason. A good view that the network cannot carry is still a failed camera.

## Frequently asked questions

### Is there free CCTV camera layout software?

Yes. Several vendors and independent sites offer free browser planners where you upload a floor plan and place cameras with a view cone. They suit a first sketch. Check the limits of each free plan, because some features sit behind a paid tier.

### Can layout software find CCTV blind spots?

It depends on the tool and model inputs. Check whether walls, columns, door positions and furniture are represented, and whether the tool tests each camera view against them. A drawing-based result still needs relevant assumptions and installed views verified.

### When should I use a CCTV design consultant instead of a planner?

When the building is new, the drawings come from several parties, privacy zones matter, or the layout will be priced and installed by someone else. Then a coverage study, a camera schedule and a shop-drawing review reduce disputes later.

[Book a call about your ELV design](/elv-consulting#book-call).

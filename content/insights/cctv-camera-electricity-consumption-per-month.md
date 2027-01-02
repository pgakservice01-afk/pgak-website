---
title: "CCTV camera electricity consumption and cost per month"
metaTitle: "CCTV Electricity Cost: Monthly Units and Added Load"
date: "2026-12-24"
updated: "2027-01-02"
category: "Buying Guide"
excerpt: "Estimate monthly CCTV electricity units and the variable energy cost, compare an existing system with added cameras, and check the estimate against a meter."
metaDescription: "Calculate monthly CCTV electricity use in kWh and rupees. Reconcile separate supplies, check the tariff and estimate the added load before quoting."
readTime: 4
image: "/insights/covers/cctv-camera-electricity-consumption-per-month.webp"
imageCaption: "Illustrative image; not a customer site."
faqs:
  - q: "How many units of electricity does a CCTV system use a month?"
    a: "Multiply average whole-system input watts by the operating hours, then divide by 1,000. A constant 60-watt draw for 24 hours over 30 days uses about 43 units. Datasheet typical and maximum figures describe specified conditions; labels or adapter output ratings do not establish actual whole-system consumption."
  - q: "Do CCTV cameras use a lot of electricity?"
    a: "For a continuously powered system, include the recorder and network equipment as well as the cameras. Actual energy depends on the measured load and operating hours."
  - q: "How do I find the wattage of a CCTV camera?"
    a: "Read the exact model datasheet and distinguish typical consumption, maximum consumption and supply capacity. A measured loaded PoE switch input includes the cameras it powers and supply losses; do not add those cameras again. A switch base-consumption figure or PoE output budget is not the same measurement."
  - q: "Does night mode or infrared use more power?"
    a: "Infrared, heaters and other enabled features can change consumption. Check the conditions behind the exact model's typical and maximum figures; camera-only values can exclude cable and supply losses. Measure energy at the relevant supply over representative day and night operation to estimate actual use."
---

Your electricity bill is steady, then you add six cameras and a recorder. Someone asks how much more it will cost. A guess is easy. A sum takes two minutes and gives you a figure you can check.

This post gives the sum, a table you can compare with, and the three places where people get it wrong.

## The sum

Electricity is billed in units. One unit is one kilowatt-hour.

**Units = watts x hours / 1,000**

A CCTV system runs 24 hours a day, so for a 30-day month the hours are 720. A system drawing 60 watts uses 60 x 720 / 1,000 = 43.2 units. Multiply the units by the rate printed on your bill to get rupees. We do not quote a tariff because it differs by state and by connection.

## What the table looks like

We used the [electricity cost calculator](/calculators/electricity-cost) formula with made-up system sizes. These are illustrations, not measurements of any product.

| Whole system draw | Units a day | Units a month (30 days) |
| --- | --- | --- |
| 45 W | 1.08 | 32.4 |
| 60 W | 1.44 | 43.2 |
| 100 W | 2.40 | 72.0 |
| 150 W | 3.60 | 108.0 |

To use the table, find your total watts. If it sits between two rows, do the sum yourself. The calculator on our site also lets you enter a tariff and see the cost.

## What goes into the total

Count everything that stays powered.

- **Cameras.** Each has a watt rating on its label or datasheet.
- **Recorder.** An NVR with several hard disks draws more than one with a single disk.
- **Switch or PoE injectors.** Measured loaded input includes the cameras powered by that device. If using component estimates instead, separate the switch's own consumption, camera loads and applicable losses.
- **Router and modem.** Needed for remote viewing, and often forgotten.
- **Monitor.** If a screen stays on all day, count it.

![Checklist: What goes into the total. Cameras; Recorder; Switch or PoE injectors; Router and modem; Monitor](/insights/figures/cctv-camera-electricity-consumption-per-month-1.webp)


Our guide to [PoE switch power budgets](/insights/poe-switch-cctv-camera-power-budget) explains why PoE power is counted once, at the switch.

## Three common mistakes

1. **Mixing measurement boundaries.** Do not add camera watts to a measured loaded PoE switch input that already includes them. A component estimate using only switch overhead must also allow for the connected loads and applicable losses.
2. **Treating a rating as measured use.** Typical and maximum values depend on the model and stated test conditions. Identify which figure you used, include the rest of the system, and label the result as an estimate.
3. **Forgetting the disk.** Recorder wattage rises with more drives.

![Step-by-step diagram: Three common mistakes. 1. Mixing measurement boundaries 2. Treating a rating as measured use 3. Forgetting the disk](/insights/figures/cctv-camera-electricity-consumption-per-month-2.webp)


## Measure it for a week

An appropriately rated energy meter on an authorised plug-in supply measures only the equipment fed through it. A recorder-only measurement can miss a separately powered PoE switch, cameras, router or monitor. Include each relevant supply without counting any load twice. Record the change in kWh over a representative week and divide by seven for average daily energy. Arrange any connection change with the responsible person so required recording is preserved; use a qualified installer for fixed wiring or unsuitable meter connections.

## Reconcile separate supply meters

A facilities quote may list only the recorder while the cameras and network use other supplies. Make a list of the feeds and record the start and end readings over the same period. Note which devices each reading includes. A loaded PoE switch reading already includes its connected cameras.

For an illustration, suppose a representative seven-day period records 21 kWh for the recorder supply, 7 kWh for the loaded PoE switch and 3.5 kWh for the network supply. The total is 31.5 kWh. At the same average use, 30 days would be 31.5 × 30 ÷ 7 = 135 kWh. A flat example rate of ₹8 per kWh gives ₹1,080 in variable energy cost. These are assumed readings and a sample rate, not a site measurement or tariff.

If the quote covers only the recorder, ask the installer to identify the other feeds and whether the switch figure includes camera power. If a monitor or a separate camera supply was omitted, measure or estimate it separately. For a changing schedule, compare representative working and nonworking periods before extrapolating. Keep fixed charges and demand charges separate from this energy calculation.

## A worked example for a small shop

Say a shop has four cameras at 6 watts each, a recorder at 20 watts, a switch at 10 watts and a router at 8 watts. These figures are assumptions, not product ratings: the 10-watt switch figure represents its own consumption excluding the cameras. The example omits any additional cable or supply losses; measure total input for an actual installation. The total is 24 + 20 + 10 + 8 = 62 watts. Over 720 hours that is 62 x 720 / 1,000, about 44.6 units a month. Multiply by your rate to see the cost. If you add two more cameras, add their watts to the total and run the sum again. The same method works for a ten-camera office or a large warehouse. Only the watts change.

## Estimate the added energy cost

Use the variable energy rate from the applicable bill for a first estimate. The [Bureau of Energy Efficiency explanation of electrical units and billing](https://beeindia.gov.in/sites/default/files/1Ch2.pdf) distinguishes energy use in kWh from demand charges. Your bill may also include fixed charges, taxes or time-dependent rates. Check the actual tariff and ask the billing team which charges change when the load changes.

For illustration, assume a measured average system input of 62 W, continuous operation for 30 days and a flat energy rate of ₹8 per kWh. The rate is an example, not a tariff quote.

| Scenario | Monthly energy | Variable energy cost |
| --- | --- | --- |
| Existing 62 W system | 62 × 720 ÷ 1,000 = 44.64 kWh | 44.64 × ₹8 = ₹357.12 |
| Add 12 W of whole-system input | 12 × 720 ÷ 1,000 = 8.64 kWh | 8.64 × ₹8 = ₹69.12 |
| Combined 74 W system | 74 × 720 ÷ 1,000 = 53.28 kWh | 53.28 × ₹8 = ₹426.24 |

The increase in this example is ₹69.12 in variable energy cost. Check whether the extra 12 W includes the switch and supply losses before using it. If the tariff varies by time, calculate the kWh in each tariff window and apply that window's rate. These estimates do not determine a change in the total bill or the required backup capacity.

Use the [electricity cost calculator](/calculators/electricity-cost) for a flat-rate estimate. Compare like periods and the same measurement boundary when checking a quote against a meter.

## When power cuts matter more than cost

Energy cost does not establish whether recording will continue during a power cut. Check which equipment is backed up and test the required recording path. Our [CCTV power backup checklist](/insights/cctv-power-backup-checklist) shows how to size a UPS for the recorder, switch and router.

## Compare day and night loads before approving an estimate

If the system changes load after dark, a single spot reading can give a misleading monthly estimate. Record the supply boundary, the period and the operating mode alongside each reading. For a representative day, measure energy for the daylight and night periods separately where the meter permits it. Include separately powered equipment and avoid adding a camera again if its power is already included in a loaded switch reading.

For an illustrative estimate, suppose the same whole-system supply averages 80 W for 12 daylight hours and 110 W for 12 night hours. The day uses 80 × 12 ÷ 1,000 = 0.96 kWh and the night uses 110 × 12 ÷ 1,000 = 1.32 kWh. Together that is 2.28 kWh per day, or 68.4 kWh over 30 identical days. At an assumed flat ₹8 per kWh, the variable energy cost is ₹547.20. These are hypothetical inputs, not a PGAK measurement or a tariff.

If the billing rate changes by time, apply the applicable rate to the energy recorded in each tariff window. If working days, lighting or camera settings differ, group representative days and multiply each group's daily energy by its expected number of days. Keep fixed and demand charges outside this estimate.

For a quote review, ask for the devices and supplies included, the period and mode measured, the expected added load, and the tariff assumptions. Compare the proposed and existing systems over the same periods and boundary. If either side relies on a datasheet maximum, label it as a planning bound and request a representative measurement before treating the difference as a bill forecast. Use the [electricity calculator](/calculators/electricity-cost) for flat-rate estimates and the [PoE power budget guide](/insights/poe-switch-cctv-camera-power-budget) to check the supply boundary.

## Frequently asked questions

### How many units of electricity does a CCTV system use a month?

Multiply average whole-system input watts by the operating hours, then divide by 1,000. A constant 60-watt draw for 24 hours over 30 days uses about 43 units. Datasheet typical and maximum figures describe specified conditions; labels or adapter output ratings do not establish actual whole-system consumption.

### Do CCTV cameras use a lot of electricity?

For a continuously powered system, include the recorder and network equipment as well as the cameras. Actual energy depends on the measured load and operating hours.

### How do I find the wattage of a CCTV camera?

Read the exact model datasheet and distinguish typical consumption, maximum consumption and supply capacity. A measured loaded PoE switch input includes the cameras it powers and supply losses; do not add those cameras again. A switch base-consumption figure or PoE output budget is not the same measurement.

### Does night mode or infrared use more power?

Infrared, heaters and other enabled features can change consumption. Check the conditions behind the exact model's typical and maximum figures; camera-only values can exclude cable and supply losses. Measure energy at the relevant supply over representative day and night operation to estimate actual use.

[Request a site assessment](/free-audit) to discuss the equipment, measured load and recording requirements.

[Partner enquiries](/partner-program) for installation and support coordination.

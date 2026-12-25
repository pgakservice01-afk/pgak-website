"use client";

import SimpleCalc from "@/components/calc/SimpleCalc";
import { formatNumber } from "@/lib/calc/engine";
import { computeSafetyRates } from "@/lib/calc/safety";

const show = (n: number | null) => (n === null ? "Not entered" : formatNumber(n, 2));

export default function SafetyRateCalc() {
  return (
    <SimpleCalc
      resultsTitle="Your incident rates"
      fields={[
        {
          key: "hours",
          label: "Total hours worked in the period",
          unit: "hours",
          initial: 500000,
          min: 0,
          step: 1000,
          hint: "All employees' hours for the same period as the cases, usually a calendar year. Include contract workers if you count their injuries.",
        },
        {
          key: "recordable",
          label: "Recordable injuries and illnesses",
          unit: "cases",
          initial: 6,
          min: 0,
          allowUnknown: true,
          hint: "OSHA-recordable cases in the US; elsewhere, every reportable injury beyond first aid.",
        },
        {
          key: "dart",
          label: "Cases with days away, restricted duty or job transfer (DART)",
          unit: "cases",
          initial: 3,
          min: 0,
          allowUnknown: true,
        },
        {
          key: "lti",
          label: "Lost time injuries (LTIs)",
          unit: "injuries",
          initial: 2,
          min: 0,
          allowUnknown: true,
          hint: "Injuries that kept someone off work after the day or shift they happened.",
        },
        {
          key: "days",
          label: "Days lost to those injuries",
          unit: "days",
          initial: 45,
          min: 0,
          allowUnknown: true,
        },
      ]}
      compute={(v) => {
        const r = computeSafetyRates({
          hoursWorked: v.hours,
          recordableCases: v.recordable,
          dartCases: v.dart,
          lostTimeInjuries: v.lti,
          daysLost: v.days,
        });
        return {
          rows: [
            { label: "TRIR (per 200,000 hours)", value: show(r.trir), strong: true },
            { label: "DART rate (per 200,000 hours)", value: show(r.dartRate) },
            { label: "LTIFR / IS 3786 frequency rate (per million hours)", value: show(r.ltifr), strong: true },
            { label: "LTIFR on the 200,000-hour base", value: show(r.ltifrPer200k) },
            { label: "Severity rate (days lost per million hours)", value: show(r.severityRate) },
            {
              label: "Size check: full-time equivalent workers",
              value: r.fullTimeEquivalent === null ? "Not entered" : `about ${formatNumber(r.fullTimeEquivalent, 0)}`,
            },
          ],
          note:
            r.warnings.length > 0
              ? r.warnings.join(" ")
              : "Check which base a report uses before comparing two figures: a rate per 200,000 hours is one fifth of the same rate per million hours.",
        };
      }}
      footnote="Rates count injuries that already happened. Near misses and unsafe acts recorded before anyone is hurt are the leading side of the same picture."
    />
  );
}

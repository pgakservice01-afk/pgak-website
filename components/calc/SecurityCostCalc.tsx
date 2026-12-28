"use client";

import SimpleCalc from "@/components/calc/SimpleCalc";
import { formatINR, formatNumber } from "@/lib/calc/engine";
import { computeSecurityCost, rupeesInWords } from "@/lib/calc/security-cost";

const money = (n: number | null) => {
  if (n === null) return "Not entered";
  const words = rupeesInWords(n);
  return words ? `${formatINR(n)} (${words})` : formatINR(n);
};

export default function SecurityCostCalc() {
  return (
    <SimpleCalc
      resultsTitle="What security costs you today"
      fields={[
        {
          key: "sites",
          label: "Number of sites",
          unit: "sites",
          initial: 25,
          min: 1,
          hint: "Plants, warehouses, depots, offices or stores with their own security. If your sites differ a lot, run this once for each type of site and add the totals.",
        },
        {
          key: "guards",
          label: "Guards at a typical site, all shifts",
          unit: "guards",
          initial: 12,
          min: 0,
          hint: "Everyone on the agency bill for one site: each shift's guards, supervisors, and the relievers who cover weekly offs and leave. Enter 0 for a site with no guarding.",
        },
        {
          key: "perGuard",
          label: "Monthly bill per guard",
          unit: "₹ a month",
          initial: 22000,
          min: 0,
          step: 500,
          hint: "The all-in agency bill per guard, including statutory contributions and the agency's charges. Use an average if supervisors cost more.",
        },
        {
          key: "monitoring",
          label: "Monitoring and control room, per site",
          unit: "₹ a month",
          initial: 15000,
          min: 0,
          step: 500,
          allowUnknown: true,
          hint: "Remote monitoring fees, plus the site's share of control room staff.",
        },
        {
          key: "maintenance",
          label: "CCTV and alarm maintenance, per site",
          unit: "₹ a year",
          initial: 60000,
          min: 0,
          step: 1000,
          allowUnknown: true,
          hint: "Maintenance contracts and repairs for cameras, recorders and alarms.",
        },
        {
          key: "losses",
          label: "Recorded losses, per site",
          unit: "₹ a year",
          initial: 400000,
          min: 0,
          step: 1000,
          allowUnknown: true,
          hint: "Theft, pilferage and damage written off in the books last year. Use recorded write-offs, so the figure can be checked.",
        },
        {
          key: "other",
          label: "Other security costs, per site",
          unit: "₹ a year",
          initial: 40000,
          min: 0,
          step: 1000,
          allowUnknown: true,
          hint: "Access control upkeep, security audits, insurance excess paid on claims: anything else in the security budget.",
        },
      ]}
      compute={(v) => {
        const r = computeSecurityCost({
          sites: v.sites,
          guardsPerSite: v.guards,
          monthlyCostPerGuard: v.perGuard,
          monitoringPerMonth: v.monitoring,
          maintenancePerYear: v.maintenance,
          lossesPerYear: v.losses,
          otherPerYear: v.other,
        });
        if (r.perSitePerYear === null) return { rows: [], note: r.warnings.join(" ") };

        const sites = v.sites ?? 0;
        const floor = r.missing.length > 0 ? "At least " : "";
        const share = (p: number | null) => (p === null ? "Not entered" : `${formatNumber(p, 0)}%`);
        // With costs missing, a share of the partial total would overstate guarding.
        const of = r.missing.length > 0 ? "the costs entered" : "the site total";

        return {
          rows: [
            { label: "Guarding, per site a year", value: money(r.guardingPerYear) },
            { label: "Monitoring and control room, per site a year", value: money(r.monitoringPerYear) },
            { label: "CCTV and alarm maintenance, per site a year", value: money(r.maintenancePerYear) },
            { label: "Recorded losses, per site a year", value: money(r.lossesPerYear) },
            { label: "Other security costs, per site a year", value: money(r.otherPerYear) },
            { label: "Security cost per site, a year", value: `${floor}${money(r.perSitePerYear)}`, strong: true },
            {
              label: `Security cost across ${formatNumber(sites, 0)} ${sites === 1 ? "site" : "sites"}, a year`,
              value: `${floor}${money(r.allSitesPerYear)}`,
              strong: true,
            },
            { label: "The same, per month", value: `${floor}${money(r.allSitesPerMonth)}` },
            { label: `Guarding's share of ${of}`, value: share(r.guardingSharePct) },
            { label: `Recorded losses' share of ${of}`, value: share(r.lossesSharePct) },
          ],
          note: [
            ...r.warnings,
            r.missing.length > 0
              ? `Not entered: ${r.missing.join(", ")}. The total counts only what you entered, so the real figure may be higher.`
              : "This is today's baseline. A pilot measures what changes at one site against a baseline like this.",
          ].join(" "),
        };
      }}
      footnote="Every figure comes from what you typed. Nothing here estimates a saving, and no PGAK price is built in."
    />
  );
}

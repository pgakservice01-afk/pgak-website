/**
 * Security cost across all sites: the baseline a CFO starts from.
 *
 * Why it exists (28 Dec 2026): the owner's business model sells Ai Alerto to
 * enterprises on lower security spending, to CFOs and security heads. The
 * site never quotes a saving before a pilot, so this tool does the honest
 * part: it adds up what security costs today, per site and across every
 * site, from figures the visitor types. That total is the baseline the free
 * security cost assessment and the paid pilot measure against.
 *
 * Nothing here estimates a saving, assumes a PGAK price or builds in a
 * benchmark. Search demand is small (Semrush India, 28 Dec 2026: "cost of
 * security guard" about 70 a month, the other phrases no data), so this is a
 * sales tool for the conversation with finance, not a search page.
 *
 *  - Guarding per site per year = guards on the bill × monthly bill per guard × 12.
 *  - Monitoring per site per year = monthly monitoring cost × 12.
 *  - Maintenance, recorded losses and other costs are entered per year.
 *  - Site total = the sum of what was entered; all sites = site total × sites.
 *
 * A cost left as "not known" is `null`: it is listed as missing and the total
 * is reported as a floor, never as if the cost were zero.
 */

export type SecurityCostInputs = {
  sites: number | null;
  guardsPerSite: number | null;
  monthlyCostPerGuard: number | null;
  monitoringPerMonth: number | null;
  maintenancePerYear: number | null;
  lossesPerYear: number | null;
  otherPerYear: number | null;
};

export type SecurityCostResult = {
  guardingPerYear: number | null;
  monitoringPerYear: number | null;
  maintenancePerYear: number | null;
  lossesPerYear: number | null;
  otherPerYear: number | null;
  /** Sum of the costs entered for one typical site. */
  perSitePerYear: number | null;
  allSitesPerYear: number | null;
  allSitesPerMonth: number | null;
  /** Guarding as a percentage of the site total. */
  guardingSharePct: number | null;
  /** Recorded losses as a percentage of the site total. */
  lossesSharePct: number | null;
  /** Costs left as not known, in plain words. */
  missing: string[];
  warnings: string[];
};

const clean = (n: number | null): number | null =>
  n === null || !Number.isFinite(n) || n < 0 ? null : n;

const EMPTY: Omit<SecurityCostResult, "warnings" | "missing"> = {
  guardingPerYear: null,
  monitoringPerYear: null,
  maintenancePerYear: null,
  lossesPerYear: null,
  otherPerYear: null,
  perSitePerYear: null,
  allSitesPerYear: null,
  allSitesPerMonth: null,
  guardingSharePct: null,
  lossesSharePct: null,
};

export function computeSecurityCost(i: SecurityCostInputs): SecurityCostResult {
  const sites = clean(i.sites);
  const guards = clean(i.guardsPerSite);
  const perGuard = clean(i.monthlyCostPerGuard);

  if (sites === null || sites < 1) {
    return { ...EMPTY, missing: [], warnings: ["Enter the number of sites: at least one."] };
  }
  if (guards === null || perGuard === null) {
    return {
      ...EMPTY,
      missing: [],
      warnings: ["Enter the guards at a typical site and the monthly bill per guard. Enter 0 guards for a site with no guarding."],
    };
  }

  const warnings: string[] = [];
  if (!Number.isInteger(sites)) warnings.push("The number of sites should be a whole number.");

  const guardingPerYear = guards * perGuard * 12;
  const monitoring = clean(i.monitoringPerMonth);
  const monitoringPerYear = monitoring === null ? null : monitoring * 12;
  const maintenancePerYear = clean(i.maintenancePerYear);
  const lossesPerYear = clean(i.lossesPerYear);
  const otherPerYear = clean(i.otherPerYear);

  const missing: string[] = [];
  if (monitoringPerYear === null) missing.push("monitoring and control room");
  if (maintenancePerYear === null) missing.push("CCTV and alarm maintenance");
  if (lossesPerYear === null) missing.push("recorded losses");
  if (otherPerYear === null) missing.push("other security costs");

  const perSitePerYear =
    guardingPerYear + (monitoringPerYear ?? 0) + (maintenancePerYear ?? 0) + (lossesPerYear ?? 0) + (otherPerYear ?? 0);

  if (perSitePerYear === 0) warnings.push("Every cost entered is zero, so there is nothing to add up yet.");

  const allSitesPerYear = perSitePerYear * sites;
  const share = (part: number | null) =>
    part === null || perSitePerYear === 0 ? null : (part / perSitePerYear) * 100;

  return {
    guardingPerYear,
    monitoringPerYear,
    maintenancePerYear,
    lossesPerYear,
    otherPerYear,
    perSitePerYear,
    allSitesPerYear,
    allSitesPerMonth: allSitesPerYear / 12,
    guardingSharePct: share(guardingPerYear),
    lossesSharePct: share(lossesPerYear),
    missing,
    warnings,
  };
}

/** "₹9.62 crore", "₹38.48 lakh": how a finance team reads large rupee figures. */
export function rupeesInWords(n: number): string | null {
  if (!Number.isFinite(n) || n < 100_000) return null;
  const fmt = (x: number) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(x);
  return n >= 10_000_000 ? `₹${fmt(n / 10_000_000)} crore` : `₹${fmt(n / 100_000)} lakh`;
}

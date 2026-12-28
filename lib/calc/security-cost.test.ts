import { test } from "node:test";
import assert from "node:assert/strict";

import { computeSecurityCost, rupeesInWords } from "./security-cost.ts";

// The worked example on /calculators/security-cost (illustrative figures).
const example = {
  sites: 25,
  guardsPerSite: 12,
  monthlyCostPerGuard: 22_000,
  monitoringPerMonth: 15_000,
  maintenancePerYear: 60_000,
  lossesPerYear: 400_000,
  otherPerYear: 40_000,
};

test("worked example adds up per site and across sites", () => {
  const r = computeSecurityCost(example);
  assert.equal(r.guardingPerYear, 3_168_000); // 12 × 22,000 × 12
  assert.equal(r.monitoringPerYear, 180_000); // 15,000 × 12
  assert.equal(r.perSitePerYear, 3_848_000);
  assert.equal(r.allSitesPerYear, 96_200_000); // × 25 sites
  assert.equal(Math.round(r.allSitesPerMonth!), 8_016_667);
  assert.equal(Math.round(r.guardingSharePct!), 82);
  assert.equal(Math.round(r.lossesSharePct! * 10) / 10, 10.4);
  assert.deepEqual(r.missing, []);
  assert.deepEqual(r.warnings, []);
});

test("a cost not known is listed as missing and left out of the total, never counted as zero silently", () => {
  const r = computeSecurityCost({ ...example, monitoringPerMonth: null, lossesPerYear: null });
  assert.equal(r.monitoringPerYear, null);
  assert.equal(r.lossesPerYear, null);
  assert.equal(r.lossesSharePct, null);
  assert.deepEqual(r.missing, ["monitoring and control room", "recorded losses"]);
  assert.equal(r.perSitePerYear, 3_168_000 + 60_000 + 40_000);
});

test("no sites or no guarding figures gives no total", () => {
  assert.equal(computeSecurityCost({ ...example, sites: 0 }).allSitesPerYear, null);
  assert.equal(computeSecurityCost({ ...example, sites: null }).allSitesPerYear, null);
  assert.equal(computeSecurityCost({ ...example, monthlyCostPerGuard: null }).perSitePerYear, null);
});

test("a site with no guards still adds up its other costs", () => {
  const r = computeSecurityCost({ ...example, guardsPerSite: 0 });
  assert.equal(r.guardingPerYear, 0);
  assert.equal(r.perSitePerYear, 180_000 + 60_000 + 400_000 + 40_000);
  assert.equal(r.guardingSharePct, 0);
});

test("negative entries are treated as not entered", () => {
  const r = computeSecurityCost({ ...example, otherPerYear: -5 });
  assert.equal(r.otherPerYear, null);
  assert.ok(r.missing.includes("other security costs"));
});

test("a fractional site count is flagged", () => {
  const r = computeSecurityCost({ ...example, sites: 2.5 });
  assert.ok(r.warnings.some((w) => w.includes("whole number")));
});

test("large figures read in lakh and crore", () => {
  assert.equal(rupeesInWords(96_200_000), "₹9.62 crore");
  assert.equal(rupeesInWords(3_848_000), "₹38.48 lakh");
  assert.equal(rupeesInWords(99_999), null);
});

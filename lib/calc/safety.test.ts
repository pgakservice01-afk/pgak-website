import { test } from "node:test";
import assert from "node:assert/strict";

import { computeSafetyRates } from "./safety.ts";

const base = { hoursWorked: 500_000, recordableCases: 6, dartCases: 3, lostTimeInjuries: 2, daysLost: 45 };

test("rates use the published bases", () => {
  const r = computeSafetyRates(base);
  assert.equal(r.trir, 2.4); // 6 × 200,000 ÷ 500,000
  assert.equal(r.dartRate, 1.2); // 3 × 200,000 ÷ 500,000
  assert.equal(r.ltifr, 4); // 2 × 1,000,000 ÷ 500,000
  assert.equal(r.ltifrPer200k, 0.8);
  assert.equal(r.severityRate, 90); // 45 × 1,000,000 ÷ 500,000
  assert.equal(r.fullTimeEquivalent, 250);
  assert.deepEqual(r.warnings, []);
});

test("100 full-time workers for a year is the OSHA base: one case gives a TRIR of 1", () => {
  const r = computeSafetyRates({ ...base, hoursWorked: 200_000, recordableCases: 1 });
  assert.equal(r.trir, 1);
});

test("a count not entered gives no rate, never zero", () => {
  const r = computeSafetyRates({ ...base, dartCases: null, daysLost: null });
  assert.equal(r.dartRate, null);
  assert.equal(r.severityRate, null);
  assert.equal(r.trir, 2.4);
});

test("zero cases is a real answer of zero", () => {
  const r = computeSafetyRates({ ...base, recordableCases: 0, dartCases: 0, lostTimeInjuries: 0, daysLost: 0 });
  assert.equal(r.trir, 0);
  assert.equal(r.ltifr, 0);
});

test("no hours, or zero hours, gives no rates and says why", () => {
  for (const hoursWorked of [null, 0, -5]) {
    const r = computeSafetyRates({ ...base, hoursWorked });
    assert.equal(r.trir, null);
    assert.equal(r.fullTimeEquivalent, null);
    assert.equal(r.warnings.length, 1);
  }
});

test("impossible combinations are flagged", () => {
  assert.equal(computeSafetyRates({ ...base, dartCases: 9 }).warnings.length, 1);
  assert.equal(computeSafetyRates({ ...base, lostTimeInjuries: 9 }).warnings.length, 1);
  assert.equal(computeSafetyRates({ ...base, lostTimeInjuries: 0, daysLost: 4 }).warnings.length, 1);
});

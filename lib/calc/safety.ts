/**
 * Safety incident rates: TRIR, DART, LTIFR and the IS 3786 frequency and
 * severity rates.
 *
 * Why it exists (25 Dec 2026): in the Semrush keyword gap against protex.ai,
 * voxelai.com and intenseye.com (Google US), "trir", "trir calculation",
 * "trir calculator", "how to calculate trir", "dart rate" and "incident rate
 * calculator" came to about 7,300 searches a month with low keyword
 * difficulty, and pgak.co.in had no page for any of them. In Google India the
 * same searchers type "ltifr", "lost time injury frequency rate", "ltifr
 * formula" and "severity rate formula" (about 2,500 a month). Those searchers
 * are EHS managers: the people who buy AI Safety.
 *
 * The formulas are the published ones; nothing here is a benchmark or a claim
 * about what any product changes:
 *  - TRIR = recordable cases × 200,000 ÷ hours worked (OSHA base: 100
 *    full-time workers × 40 hours × 50 weeks).
 *  - DART rate = DART cases × 200,000 ÷ hours worked.
 *  - LTIFR, which IS 3786 calls the frequency rate = lost time injuries ×
 *    1,000,000 ÷ hours worked.
 *  - Severity rate (IS 3786) = days lost × 1,000,000 ÷ hours worked.
 *
 * A count that was not entered is `null` and gives a `null` rate: "not
 * entered" is never shown as zero.
 */

export const OSHA_BASE_HOURS = 200_000;
export const MILLION_HOURS = 1_000_000;
/** Hours one full-time worker is assumed to work in a year (40 × 50). */
export const FULL_TIME_HOURS_PER_YEAR = 2_000;

export type SafetyRateInputs = {
  hoursWorked: number | null;
  recordableCases: number | null;
  dartCases: number | null;
  lostTimeInjuries: number | null;
  daysLost: number | null;
};

export type SafetyRates = {
  trir: number | null;
  dartRate: number | null;
  ltifr: number | null;
  /** LTIFR on the 200,000-hour base, for companies that report it that way. */
  ltifrPer200k: number | null;
  severityRate: number | null;
  /** Hours ÷ 2,000: a size check, not a headcount. */
  fullTimeEquivalent: number | null;
  /** Inputs that cannot be right together, in plain words. */
  warnings: string[];
};

const rate = (count: number | null, hours: number, base: number): number | null =>
  count === null || !Number.isFinite(count) || count < 0 ? null : (count * base) / hours;

export function computeSafetyRates(i: SafetyRateInputs): SafetyRates {
  const hours = i.hoursWorked;
  const warnings: string[] = [];

  if (hours === null || !Number.isFinite(hours) || hours <= 0) {
    return {
      trir: null,
      dartRate: null,
      ltifr: null,
      ltifrPer200k: null,
      severityRate: null,
      fullTimeEquivalent: null,
      warnings: ["Enter the total hours worked in the period. Every rate is divided by it."],
    };
  }

  if (i.dartCases !== null && i.recordableCases !== null && i.dartCases > i.recordableCases) {
    warnings.push("DART cases are a subset of recordable cases, so they cannot be more than the recordable total.");
  }
  if (i.lostTimeInjuries !== null && i.recordableCases !== null && i.lostTimeInjuries > i.recordableCases) {
    warnings.push("A lost time injury is also a recordable case, so LTIs cannot be more than the recordable total.");
  }
  if (i.daysLost !== null && i.daysLost > 0 && i.lostTimeInjuries === 0) {
    warnings.push("Days were lost but no lost time injury was entered. Check both figures.");
  }

  return {
    trir: rate(i.recordableCases, hours, OSHA_BASE_HOURS),
    dartRate: rate(i.dartCases, hours, OSHA_BASE_HOURS),
    ltifr: rate(i.lostTimeInjuries, hours, MILLION_HOURS),
    ltifrPer200k: rate(i.lostTimeInjuries, hours, OSHA_BASE_HOURS),
    severityRate: rate(i.daysLost, hours, MILLION_HOURS),
    fullTimeEquivalent: hours / FULL_TIME_HOURS_PER_YEAR,
    warnings,
  };
}

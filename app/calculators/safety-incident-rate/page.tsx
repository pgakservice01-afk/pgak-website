import type { Metadata } from "next";
import Link from "next/link";

import CalculatorPage from "@/components/calc/CalculatorPage";
import SafetyRateCalc from "@/components/calc/SafetyRateCalc";
import { CALCULATORS } from "@/lib/calc/registry";
import { pageMeta } from "@/lib/seo";

const record = CALCULATORS.find((c) => c.id === "safety-incident-rate")!;

export const metadata: Metadata = pageMeta({
  title: "TRIR Calculator: Incident Rate, DART and LTIFR | Ai Alerto",
  description:
    "Free TRIR calculator: work out TRIR and the DART rate per 200,000 hours, and LTIFR with the IS 3786 frequency and severity rates per million hours.",
  path: record.path!,
  keywords: [
    "trir calculator",
    "trir calculation",
    "how to calculate trir",
    "incident rate calculator",
    "dart rate",
    "ltifr formula",
    "lost time injury frequency rate",
    "frequency rate formula",
    "severity rate formula",
  ],
});

const RATES = [
  {
    term: "TRIR: total recordable incident rate",
    text: "Every recordable work injury and illness for each 200,000 hours worked. In the US, a case is recordable under OSHA's rules when it needs more than first aid, causes days away, restricted work or a job transfer, or involves loss of consciousness or a significant diagnosis.",
  },
  {
    term: "DART rate: days away, restricted or transferred",
    text: "Only the recordable cases that kept someone off work, on restricted duty or moved to another job, per 200,000 hours. It is always equal to or lower than TRIR.",
  },
  {
    term: "LTIFR: lost time injury frequency rate",
    text: "Lost time injuries per million hours worked. IS 3786, the Indian standard for injury statistics, calls this the frequency rate. Some companies report it per 200,000 hours instead, so check the base before comparing.",
  },
  {
    term: "Severity rate",
    text: "Days lost to injuries per million hours worked, under IS 3786. Read it beside the frequency rate: a few injuries with long absences look very different from many short ones.",
  },
];

const FAQ = [
  {
    q: "How do you calculate TRIR?",
    a: "Multiply the number of recordable injuries and illnesses by 200,000, then divide by the total hours worked in the same period. 200,000 is the hours that 100 full-time employees work in a year, so TRIR reads as cases per 100 workers.",
  },
  {
    q: "What is a good TRIR?",
    a: "Lower is better, but there is no single good figure. It depends on the industry and on how strictly cases are recorded. Compare against your own earlier years and your industry's published rates, such as the US Bureau of Labor Statistics injury rates by industry.",
  },
  {
    q: "What is the difference between TRIR and LTIFR?",
    a: "TRIR counts every recordable case per 200,000 hours. LTIFR counts only lost time injuries, usually per million hours. A site can show a falling LTIFR and a rising TRIR if more injuries are being managed as restricted duty.",
  },
  {
    q: "How are frequency rate and severity rate calculated under IS 3786?",
    a: "Frequency rate is lost time injuries × 1,000,000 ÷ man-hours worked. Severity rate is man-days lost × 1,000,000 ÷ man-hours worked. Both use the same hours, so they can be read together.",
  },
  {
    q: "What is the DART rate?",
    a: "DART stands for days away, restricted or transferred. The DART rate counts the cases that kept someone off work, on restricted duty or moved to another job, per 200,000 hours worked.",
  },
];

export default function Page() {
  return (
    <CalculatorPage
      record={record}
      reviewed="25 December 2026"
      faq={FAQ}
      example={{
        inputs: "500,000 hours worked, 6 recordable cases, 3 DART cases, 2 lost time injuries and 45 days lost (illustrative figures).",
        result: "TRIR 2.4 and DART rate 1.2 per 200,000 hours; LTIFR 4 and severity rate 90 per million hours.",
      }}
      closing={
        <section className="sec pt-0">
          <div className="wrap">
            <div className="card p-7 sm:p-8">
              <h2 className="display text-[clamp(1.4rem,2.6vw,1.9rem)]">
                These rates count injuries after they happen
              </h2>
              <p className="mt-3 max-w-[64ch] text-ink-soft">
                Ai Alerto AI Safety watches the CCTV you already have for the unsafe conditions you
                choose: people inside forklift aisles, missing PPE in mandatory zones, people inside
                machine zones. Each alert goes to the area supervisor to act on, and every rule is
                tested on your own camera views in a pilot before rollout.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/enterprise-assessment" className="btn btn-primary" data-cta="calc-safety-assessment">
                  Book a free enterprise assessment
                </Link>
                <Link href="/ai-video-analytics/safety" className="btn btn-ghost">
                  See AI Safety
                </Link>
              </div>
              <p className="mt-4 text-[0.88rem] text-ink-soft">
                The figures above stay in your browser. Nothing you typed is sent with the enquiry.
              </p>
            </div>
          </div>
        </section>
      }
    >
      <SafetyRateCalc />

      <div className="mt-10">
        <h2 className="display text-[clamp(1.4rem,2.6vw,1.9rem)]">What each rate means</h2>
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          {RATES.map((r) => (
            <div key={r.term} className="card p-6">
              <h3 className="text-[1rem] font-semibold">{r.term}</h3>
              <p className="mt-2 text-[0.93rem] leading-relaxed text-ink-soft">{r.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 max-w-[68ch] text-[0.93rem] text-ink-soft">
          More on the terms:{" "}
          <Link href="/glossary/lost-time-injury-lti" className="text-link">
            lost time injury (LTI)
          </Link>
          ,{" "}
          <Link href="/glossary/near-miss" className="text-link">
            near miss
          </Link>{" "}
          and{" "}
          <Link href="/glossary/ehs-hse" className="text-link">
            EHS
          </Link>
          . For the checks that catch hazards before they become injuries, print the{" "}
          <Link href="/resources/warehouse-safety-checklist" className="text-link">
            warehouse and forklift safety checklist
          </Link>
          .
        </p>
      </div>
    </CalculatorPage>
  );
}

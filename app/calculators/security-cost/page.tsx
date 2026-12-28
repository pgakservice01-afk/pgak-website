import type { Metadata } from "next";
import Link from "next/link";

import CalculatorPage from "@/components/calc/CalculatorPage";
import SecurityCostCalc from "@/components/calc/SecurityCostCalc";
import PrintButton from "@/components/PrintButton";
import { CALCULATORS } from "@/lib/calc/registry";
import { pageMeta } from "@/lib/seo";

const record = CALCULATORS.find((c) => c.id === "security-cost")!;

export const metadata: Metadata = pageMeta({
  title: "Security Cost Calculator for Multi-Site Companies | Ai Alerto",
  description:
    "Add up what security costs across all your sites: guarding, monitoring, CCTV maintenance and recorded losses. Free, and it runs in your browser.",
  path: record.path!,
  keywords: [
    "security cost calculator",
    "security guard cost calculator",
    "cost of security guard",
    "security budget calculator",
    "multi site security cost",
  ],
});

const FAQ = [
  {
    q: "How do you calculate the yearly cost of security guards?",
    a: "Take the number of guards on a site's agency bill, across all shifts and including relievers, multiply by the monthly bill per guard, then by 12. Relievers count because they cover weekly offs and leave and are billed like any other guard.",
  },
  {
    q: "What should a multi-site security budget include?",
    a: "Guarding and supervision, monitoring and control room costs, upkeep of cameras, alarms and access control, and the losses the security is there to prevent. Seeing them together, per site, shows where the money goes.",
  },
  {
    q: "Why count theft and damage as a security cost?",
    a: "They are what the security spending is meant to prevent, so finance teams read them beside the guarding bill. Use what was written off in the books last year, so the figure can be checked.",
  },
  {
    q: "Does Ai Alerto replace security guards?",
    a: "No. Ai Alerto watches the cameras a site already has for the events you choose, such as intrusion after hours or entry into a restricted area, and alerts the person who has to act. Whether that changes how a site is guarded is your security team's decision after a pilot, measured against a baseline like this one.",
  },
  {
    q: "Is anything I enter sent to PGAK?",
    a: "No. The calculator runs in your browser. Nothing is sent, saved or put into a link, and the enquiry form does not include these figures.",
  },
];

export default function Page() {
  return (
    <CalculatorPage
      record={record}
      reviewed="28 December 2026"
      faq={FAQ}
      example={{
        inputs:
          "25 sites, each with 12 guards billed at ₹22,000 a month, ₹15,000 a month of monitoring, ₹60,000 a year of CCTV and alarm maintenance, ₹4,00,000 of recorded losses and ₹40,000 of other costs (illustrative figures).",
        result:
          "₹38,48,000 per site a year, 82% of it guarding, and ₹9,62,00,000 (₹9.62 crore) a year across the 25 sites.",
      }}
      closing={
        <section className="sec pt-0">
          <div className="wrap">
            <div className="card p-7 sm:p-8">
              <h2 className="display text-[clamp(1.4rem,2.6vw,1.9rem)]">
                The starting point for a free security cost assessment
              </h2>
              <p className="mt-3 max-w-[64ch] text-ink-soft">
                In the assessment, PGAK goes through these figures with your security and finance
                teams and checks each site&apos;s cameras: which views can support which alerts, and
                which cannot. If you go ahead, a paid pilot at one location measures what changes
                against this baseline. We don&apos;t put a savings figure on it before then, because
                it depends on your sites.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/enterprise-assessment" className="btn btn-primary" data-cta="calc-security-cost-assessment">
                  Book a free security cost assessment
                </Link>
                <Link href="/ai-video-analytics/security" className="btn btn-ghost">
                  See AI Security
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
      <SecurityCostCalc />

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <PrintButton />
        <p className="text-[0.88rem] text-ink-soft">
          Print the result, or save it as a PDF, to take into a budget review.
        </p>
      </div>
    </CalculatorPage>
  );
}

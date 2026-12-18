import Link from "next/link";
import { waHref } from "@/lib/whatsapp";
import QuickLead from "@/components/sections/QuickLead";
import Nav from "@/components/Nav";
import Footer from "@/components/sections/Footer";
import DealerForm from "@/components/sections/DealerForm";
import WhoIsPgak from "@/components/sections/WhoIsPgak";
import ProofBlock from "@/components/solutions/ProofBlock";
import CoverageWalkthrough from "@/components/solutions/CoverageWalkthrough";
import StockFigure from "@/components/solutions/StockFigure";
import Breadcrumbs from "@/components/Breadcrumbs";
import TopicLinks from "@/components/TopicLinks";
import { topicLinksFor } from "@/lib/topic-links";
import JsonLd from "@/components/JsonLd";
import FeatureScenario from "@/components/calc/FeatureScenario";
import { scenariosForPath } from "@/lib/calc/scenarios";
import ScopeAndEvidence from "@/components/sections/ScopeAndEvidence";
import {
  breadcrumbSchema,
  faqSchema,
  serviceSchema,
  webPageSchema,
} from "@/lib/schema";
import { getAllInsights } from "@/lib/insights";
import { SOLUTIONS, type Solution } from "@/lib/solutions";
import { pagePicture } from "@/lib/page-pictures";
import PagePictureFigure from "@/components/PagePictureFigure";

/** The hero photo's column is ~45% of the page on desktop, full width below. */
const HERO_PHOTO_SIZES = "(min-width: 1024px) 45vw, 100vw";

/**
 * Shared template for every /{solution} landing page. Each page file supplies
 * only its slug; all copy, keywords, FAQs and internal links come from
 * lib/solutions.ts so the structure stays identical across the cluster.
 *
 * Heading discipline: exactly one <h1> (the solution's primary keyword),
 * sections are <h2>, and section points are <h3>.
 */
export default function SolutionPage({ solution }: { solution: Solution }) {
  const s = solution;
  const path = `/${s.slug}`;
  // A page without a stock hero photo shows its concept picture, if it has one.
  const picture = s.heroPhoto ? undefined : pagePicture(path);

  const trail = [
    { name: "Home", path: "/" },
    { name: "Solutions", path: "/solutions" },
    { name: s.navLabel, path },
  ];

  const related = s.related
    .map((slug) => SOLUTIONS.find((x) => x.slug === slug))
    .filter((x): x is Solution => Boolean(x));

  const allPosts = getAllInsights();
  const posts = s.insights
    .map((slug) => allPosts.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <JsonLd
        nodes={[
          webPageSchema({
            path,
            name: s.h1,
            description: s.description,
          }),
          serviceSchema({
            name: s.primaryKeyword,
            description: s.description,
            path,
          }),
          breadcrumbSchema(trail),
          faqSchema(s.faqs),
        ]}
      />

      <Nav />

      <main id="main-content" data-money-page={s.slug} className="pt-[74px]">
        {/* ---------------------------------------------------------- hero */}
        <section className="sec pb-10">
          <div className="wrap">
            <Breadcrumbs trail={trail} />

            {/* With a hero photo the hero becomes two columns on desktop. On a
                phone the photo sits under the intro instead of below the form,
                so it is rendered twice; both copies share src, srcSet and
                sizes, so the browser fetches one file. */}
            <div
              className={
                s.heroPhoto || picture
                  ? "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-start lg:gap-12"
                  : undefined
              }
            >
              <div>
                <p className="eyebrow mt-6">{s.eyebrow}</p>
                <h1 className="display mt-4 max-w-[28ch] text-[clamp(2.1rem,4.8vw,3.4rem)]">
                  {s.h1}
                </h1>
                <p className="mt-6 max-w-[62ch] text-[1.05rem] leading-relaxed text-ink-soft">
                  {s.intro}
                </p>

                {s.heroPhoto && (
                  <StockFigure
                    photo={s.heroPhoto}
                    sizes={HERO_PHOTO_SIZES}
                    priority
                    className="mt-7 lg:hidden"
                  />
                )}
                {picture && (
                  <PagePictureFigure
                    picture={picture}
                    priority
                    className="mt-7 lg:hidden"
                  />
                )}

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="#dealer"
                    data-cta="solution-assessment"
                    data-intent="assessment"
                    className="btn btn-primary"
                  >
                    Check my cameras →
                  </Link>
                  <a
                    href={waHref(
                      `Hi PGAK, I want to evaluate ${s.primaryKeyword} for our business. Please help assess our existing CCTV cameras.`,
                    )}
                    data-cta="solution-whatsapp"
                    className="btn btn-ghost"
                  >
                    WhatsApp about this solution
                  </a>
                </div>

                <div className="mt-7 max-w-[640px]">
                  <QuickLead cta={`solution-${s.slug}`} />
                </div>
                <p className="mt-5 max-w-[70ch] text-sm text-ink-soft">
                  Treat this page as evaluation guidance. Product availability and
                  site suitability require an approved configuration and technical
                  test. Published scenarios are illustrative, not verified customer
                  results.
                </p>
              </div>

              {s.heroPhoto && (
                <StockFigure
                  photo={s.heroPhoto}
                  sizes={HERO_PHOTO_SIZES}
                  priority
                  className="mt-10 hidden lg:block"
                />
              )}
              {picture && (
                <PagePictureFigure
                  picture={picture}
                  priority
                  className="mt-10 hidden lg:block"
                />
              )}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------ the pain */}
        <section className="sec-band sec">
          <div className="wrap">
            <h2 className="display text-[clamp(1.6rem,3vw,2.3rem)]">
              Sound familiar?
            </h2>
            <ul className="mt-7 grid gap-4 md:grid-cols-2">
              {s.painPoints.map((p) => (
                <li
                  key={p}
                  className="flex gap-3 rounded-[16px] border border-line bg-panel p-5 text-ink-soft"
                >
                  <span aria-hidden="true" className="text-accent">
                    →
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ------------------------------------------------------- content */}
        <section className="sec">
          <div className="wrap flex flex-col gap-14">
            {s.sections.map((sec) => (
              <article
                key={sec.h2}
                className={
                  sec.photo
                    ? "grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)] lg:items-start lg:gap-12"
                    : "max-w-[70ch]"
                }
              >
                <div className={sec.photo ? "max-w-[70ch]" : undefined}>
                  <h2 className="display text-[clamp(1.5rem,2.8vw,2.1rem)]">
                    {sec.h2}
                  </h2>
                  <p className="mt-4 leading-relaxed text-ink-soft">{sec.body}</p>

                  {sec.points && (
                    <div className="mt-7 grid gap-4 sm:grid-cols-2">
                      {sec.points.map((pt) => (
                        <div key={pt.h3} className="card p-6">
                          <h3 className="text-[1.02rem] font-semibold">
                            {pt.h3}
                          </h3>
                          <p className="mt-2 text-[0.94rem] leading-relaxed text-ink-soft">
                            {pt.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {sec.photo && (
                  <StockFigure
                    photo={sec.photo}
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="lg:mt-2"
                  />
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="sec">
          <div className="wrap max-w-[76ch]">
            <h2 className="display text-3xl">
              What to check before deployment
            </h2>
            <dl className="mt-6 grid gap-5 sm:grid-cols-2">
              {[
                [
                  "Camera and recorder streams",
                  "Confirm RTSP access or ONVIF discovery, stream stability and the views that matter. Do not send camera passwords in the enquiry form.",
                ],
                [
                  "On-site processing",
                  "Ask which processing device is needed, how it is sized, what runs locally and what information leaves the site.",
                ],
                [
                  s.group === "attendance"
                    ? "Attendance acceptance"
                    : "Alert acceptance",
                  s.group === "attendance"
                    ? "Test real entrance conditions and enrolled staff with consent. Agree how missed or disputed records will be corrected before payroll use."
                    : "Test agreed zones in daytime and at night. Record useful alerts, nuisance alerts, missed events and end-to-end alert delay.",
                ],
                [
                  "Complete commercial quote",
                  "Confirm enabled cameras, sites, subscription, setup, hardware, taxes and support. Use the assessed scope to compare proposals.",
                ],
              ].map(([term, description]) => (
                <div key={term} className="card p-5">
                  <dt className="font-semibold">{term}</dt>
                  <dd className="mt-2 text-ink-soft">{description}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6">
              <Link href="/pricing" className="text-accent underline">
                Get a site-specific AI video analytics price
              </Link>
              {/* The checklist is twelve questions about attendance systems. It
                  was offered on all seventeen solution pages as a "CCTV buying
                  checklist"; a factory-security reader who followed it got
                  biometrics. Attendance pages only, and named for what it is. */}
              {s.group === "attendance" && (
                <>
                  {" "}
                  or{" "}
                  <Link
                    href="/cctv-buying-checklist"
                    className="text-accent underline"
                  >
                    use the attendance system buying checklist
                  </Link>
                </>
              )}
              .
            </p>
          </div>
        </section>

        {/* ----------------------------------------------------------- FAQ */}
        <section className="sec-band sec">
          <div className="wrap">
            <h2 className="display text-[clamp(1.6rem,3vw,2.3rem)]">
              {s.primaryKeyword} — common questions
            </h2>
            <div className="mt-8 max-w-[76ch]">
              {s.faqs.map((f) => (
                <details
                  key={f.q}
                  className="group border-b border-line py-5 [&_summary::-webkit-details-marker]:hidden"
                >
                  <summary className="flex cursor-pointer items-start justify-between gap-6 text-[1.02rem] font-medium">
                    <h3 className="text-[1.02rem] font-medium">{f.q}</h3>
                    <span
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-accent transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-[68ch] leading-relaxed text-ink-soft">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ internal links */}
        <section className="sec">
          <div className="wrap grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="display text-[clamp(1.4rem,2.6vw,1.9rem)]">
                Related solutions
              </h2>
              <ul className="mt-5 flex flex-col gap-3">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/${r.slug}`}
                      className="group flex items-baseline gap-2 text-ink-soft transition-colors hover:text-accent"
                    >
                      <span className="text-accent">→</span>
                      <span>
                        <span className="font-medium text-ink group-hover:text-accent">
                          {r.navLabel}
                        </span>{" "}
                        — {r.primaryKeyword}
                      </span>
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/solutions"
                    className="flex items-baseline gap-2 text-ink-soft transition-colors hover:text-accent"
                  >
                    <span className="text-accent">→</span>
                    <span>See all PGAK solutions</span>
                  </Link>
                </li>
              </ul>
            </div>

            {(posts.length > 0 ||
              (s.caseStudies?.length ?? 0) > 0 ||
              (s.alsoSee?.length ?? 0) > 0) && (
              <div>
                <h2 className="display text-[clamp(1.4rem,2.6vw,1.9rem)]">
                  Read more on this
                </h2>
                <ul className="mt-5 flex flex-col gap-3">
                  {posts.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/insights/${p.slug}`}
                        className="flex items-baseline gap-2 text-ink-soft transition-colors hover:text-accent"
                      >
                        <span className="text-accent">→</span>
                        <span>{p.title}</span>
                      </Link>
                    </li>
                  ))}
                  {s.caseStudies?.map((cs) => (
                    <li key={cs.href}>
                      <Link
                        href={cs.href}
                        className="flex items-baseline gap-2 text-ink-soft transition-colors hover:text-accent"
                      >
                        <span className="text-accent">→</span>
                        <span>{cs.label}</span>
                      </Link>
                    </li>
                  ))}
                  {s.alsoSee?.map((a) => (
                    <li key={a.href}>
                      <Link
                        href={a.href}
                        className="flex items-baseline gap-2 text-ink-soft transition-colors hover:text-accent"
                      >
                        <span className="text-accent">→</span>
                        <span>{a.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* ----------------------------------------------------------- CTA */}
        <section className="sec pt-0">
          <div className="wrap">
            <div className="mx-auto max-w-[720px] rounded-[22px] border border-line bg-panel p-10 text-center">
              <h2 className="display text-[clamp(1.6rem,3vw,2.2rem)]">
                Start with a free audit of your own cameras.
              </h2>
              <p className="mx-auto mt-3 max-w-[520px] text-ink-soft">
                Share your phone number, city and camera count. We will discuss
                your priority use case and agree the assessment scope, timing
                and next step with you.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  href="#dealer"
                  data-cta="solution-bottom-assessment"
                  className="btn btn-primary"
                >
                  Get my free audit →
                </Link>
                <Link href="/pricing" className="btn btn-ghost">
                  See pricing
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* The evidence, then the illustration, then the ask.

            Both blocks render only on the pages that define them, and both
            were dropped by this design's own SolutionPage — the components
            were still in the tree with nothing calling them, which took the
            ANPR photographs, the dock counting clip and the house walkthrough
            off the site. Restored here, in that order, so a reader meets the
            photograph of the thing working before the drawing of it. */}
        {s.proof && <ProofBlock proof={s.proof} />}
        {s.coverage && <CoverageWalkthrough coverage={s.coverage} />}

        {/* Convert in place — same pattern as the feature pages. The
            attendance pages ask the attendance question; everyone else gets
            the audit. */}
        <div className="wrap">
          <TopicLinks
            links={topicLinksFor(
              `${s.slug} ${s.title} ${s.primaryKeyword} ${s.relatedKeywords.join(" ")} ${s.description}`,
              path,
            )}
            className="mx-auto max-w-[760px] border-t border-line py-10"
          />
        </div>

        <WhoIsPgak />
        <ScopeAndEvidence path={path} />

        {scenariosForPath(path).map((sc) => (
          <FeatureScenario key={sc.id} id={sc.id} withLeadForm={false} />
        ))}

        <DealerForm
          variant={s.group === "attendance" ? "attendance" : "audit"}
        />
      </main>

      <Footer />
    </>
  );
}

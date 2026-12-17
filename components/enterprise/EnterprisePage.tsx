import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/sections/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import ProofVideo from "@/components/ProofVideo";
import EnterpriseLeadForm from "@/components/enterprise/EnterpriseLeadForm";
import SolutionTiles from "@/components/enterprise/SolutionTiles";
import { BUSINESS } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { publishedProjects } from "@/lib/proof/projects";
import type { EntBlock, EntPageData } from "@/lib/enterprise";

/**
 * Renders an Ai Alerto enterprise page from lib/enterprise.ts. Same design
 * system as the homepage and the ELV pages (app/home.css), so the enterprise
 * journey reads as one site.
 */

function Proof({ ids }: { ids: string[] }) {
  // Only approved projects can render: publishedProjects() is the gate.
  const projects = publishedProjects().filter((p) => ids.includes(p.id));
  return (
    <div className={`ent-proof ent-proof--${Math.min(projects.length, 2)}`}>
      {projects.map((p) =>
        p.media.kind === "video" ? (
          <ProofVideo
            key={p.id}
            src={p.media.src}
            poster={p.media.poster}
            durationSeconds={p.media.durationSeconds}
            title={p.title}
            caption={p.description}
            conditions={`${p.conditions} ${p.limits}`}
          />
        ) : (
          <figure className="m-0" key={p.id}>
            <Image
              className="ent-proof__img"
              src={p.media.src}
              alt={p.alt}
              width={p.media.width}
              height={p.media.height}
              sizes="(max-width: 760px) 100vw, 420px"
            />
            <figcaption className="mt-4">
              <span className="text-[1rem] font-semibold text-ink">{p.title}</span>
              <span className="mt-2 block text-[0.94rem] leading-relaxed text-ink-soft">{p.description}</span>
              <span className="mt-2 block text-[0.88rem] leading-relaxed text-ink-faint">
                {p.conditions} {p.limits}
              </span>
            </figcaption>
          </figure>
        ),
      )}
    </div>
  );
}

function Block({ b }: { b: EntBlock }) {
  const sec = `h-sec${b.tint ? " h-sec--tint" : ""}`;
  const hid = `${b.id}-heading`;
  switch (b.type) {
    case "cards":
      return (
        <section className={sec} id={b.id} aria-labelledby={hid}>
          <div className="h-wrap">
            <h2 id={hid}>{b.heading}</h2>
            {b.lede && <p className="h-lede">{b.lede}</p>}
            <div className={`h-grid h-grid--${b.cols ?? 3}`}>
              {b.items.map((c, i) => (
                <article className="h-card" key={c.title}>
                  {b.numbered && (
                    <span className="h-card__num" aria-hidden="true">
                      {i + 1}
                    </span>
                  )}
                  <h3>{c.title}</h3>
                  <p className="h-body">{c.body}</p>
                  {c.href && (
                    <a href={c.href} className="elv-link">
                      {c.linkText} →
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      );
    case "steps":
      return (
        <section className={sec} id={b.id} aria-labelledby={hid}>
          <div className="h-wrap" style={{ maxWidth: 900 }}>
            <h2 id={hid}>{b.heading}</h2>
            {b.lede && <p className="h-lede">{b.lede}</p>}
            <ol className="ent-steps">
              {b.items.map((s, i) => (
                <li key={s.title}>
                  <span className="h-steps__n" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h3>{s.title}</h3>
                    <p className="h-body">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      );
    case "table":
      return (
        <section className={sec} id={b.id} aria-labelledby={hid}>
          <div className="h-wrap">
            <h2 id={hid}>{b.heading}</h2>
            {b.lede && <p className="h-lede">{b.lede}</p>}
            <div className="elv-table-wrap">
              <table className="elv-table elv-table--data">
                <thead>
                  <tr>
                    {b.headers.map((h) => (
                      <th scope="col" key={h}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {b.rows.map((r) => (
                    <tr key={r.join("|")}>
                      {r.map((c, i) =>
                        i === 0 ? (
                          <th scope="row" key={i}>
                            {c}
                          </th>
                        ) : (
                          <td key={i}>{c}</td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {b.note && <p className="h-trustline">{b.note}</p>}
          </div>
        </section>
      );
    case "text":
      return (
        <section className={sec} id={b.id} aria-labelledby={hid}>
          <div className="h-wrap" style={{ maxWidth: 860 }}>
            <h2 id={hid}>{b.heading}</h2>
            {b.paragraphs.map((p) => (
              <p className="h-lede" key={p}>
                {p}
              </p>
            ))}
            {b.links?.map((l) => (
              <p key={l.href} style={{ marginTop: 18 }}>
                <a href={l.href} className="elv-link">
                  {l.text} →
                </a>
              </p>
            ))}
          </div>
        </section>
      );
    case "proof":
      return (
        <section className={sec} id={b.id} aria-labelledby={hid}>
          <div className="h-wrap">
            <h2 id={hid}>{b.heading}</h2>
            {b.lede && <p className="h-lede">{b.lede}</p>}
            <Proof ids={b.projectIds} />
            {b.note && <p className="h-trustline">{b.note}</p>}
          </div>
        </section>
      );
    case "solutions":
      return (
        <section className={sec} id={b.id} aria-labelledby={hid}>
          <div className="h-wrap">
            <h2 id={hid}>{b.heading}</h2>
            {b.lede && <p className="h-lede">{b.lede}</p>}
            <SolutionTiles exclude={b.exclude} />
          </div>
        </section>
      );
    case "tiers":
      return (
        <section className={sec} id={b.id} aria-labelledby={hid}>
          <div className="h-wrap">
            <h2 id={hid}>{b.heading}</h2>
            {b.lede && <p className="h-lede">{b.lede}</p>}
            <ol className="ent-tiers">
              {b.items.map((t, i) => (
                <li className="h-card" key={t.name}>
                  <span className="ent-tiers__level">Level {i + 1}</span>
                  <h3>{t.name}</h3>
                  <p className="h-body">{t.forWho}</p>
                  <ul>
                    {t.gets.map((g) => (
                      <li key={g}>{g}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
            <p className="h-trustline">{b.note}</p>
          </div>
        </section>
      );
  }
}

export default function EnterprisePage({ page }: { page: EntPageData }) {
  const slug = page.path.split("/").filter(Boolean).join("-");
  const trail = [
    { name: "Home", path: "/" },
    ...(page.parent ? [page.parent] : []),
    { name: page.breadcrumb, path: page.path },
  ];

  return (
    <>
      <JsonLd
        nodes={[
          webPageSchema({ path: page.path, name: page.h1, description: page.description }),
          breadcrumbSchema(trail),
          serviceSchema({
            name: page.serviceName,
            description: page.description,
            path: page.path,
            serviceType: page.serviceType,
            audience: page.audience,
            // Global site, India pilots first (owner, 17 Dec 2026).
            areaServed: ["India", "United States", "United Arab Emirates", "United Kingdom", "Germany"],
          }),
          faqSchema(page.faqs),
        ]}
      />
      <Nav />

      <main id="main-content" className="home-2026 elv ent" data-money-page={slug}>
        <section className="h-wrap" style={{ paddingBlock: "48px 8px" }}>
          <Breadcrumbs trail={trail} />
        </section>

        <section className="h-sec h-sec--flush" aria-labelledby="ent-heading">
          <div className="h-wrap" style={{ maxWidth: 920 }}>
            <p className="h-eyebrow">{page.eyebrow}</p>
            <h1 id="ent-heading">{page.h1}</h1>
            <p className="h-lede">{page.lede}</p>
            <div className="h-actions">
              <a
                href="#enquire"
                className="h-btn h-btn--primary"
                data-cta={`${slug}-hero-primary`}
                data-intent={page.form.variant === "partner" ? undefined : page.form.formName === "enterprise_assessment" ? "assessment" : "demo"}
              >
                {page.primary}
              </a>
              {page.secondary && (
                <a
                  href={page.secondary.href}
                  className="h-btn h-btn--ghost"
                  data-cta={`${slug}-hero-secondary`}
                  data-intent={page.secondary.href.includes("assessment") ? "assessment" : undefined}
                >
                  {page.secondary.label}
                </a>
              )}
            </div>
            <p className="h-trustline">{page.trustline}</p>
          </div>
        </section>

        {page.blocks.map((b) => (
          <Block b={b} key={b.id} />
        ))}

        <section className="h-sec h-sec--tint" id="faq" aria-labelledby="faq-heading">
          <div className="h-wrap" style={{ maxWidth: 860 }}>
            <h2 id="faq-heading">Questions we are asked</h2>
            <div className="elv-faq">
              {page.faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="h-sec" id="enquire" aria-labelledby="enquire-heading">
          <div className="h-wrap">
            <div className="h-cta__wrap">
              <div>
                <h2 id="enquire-heading">{page.form.heading}</h2>
                <p className="h-lede">{page.form.lede}</p>
                <p className="elv-contact">
                  Or email <a href={`mailto:${BUSINESS.email}`} data-cta={`${slug}-email`}>{BUSINESS.email}</a>, or call{" "}
                  <a href={`tel:${BUSINESS.phoneE164}`} data-cta={`${slug}-call`}>
                    {BUSINESS.phone}
                  </a>{" "}
                  (Monday to Saturday, 9am to 7pm India time).
                </p>
                <ul className="elv-related" aria-label="Related pages">
                  {page.related.map((r) => (
                    <li key={r.href}>
                      <a href={r.href} className="elv-link">
                        {r.text} →
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <EnterpriseLeadForm spec={page.form} cta={`${slug}-form`} />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

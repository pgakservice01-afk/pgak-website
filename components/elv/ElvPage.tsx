import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/sections/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import QuickLead from "@/components/sections/QuickLead";
import ElvModelDemo from "@/components/elv/ElvModelDemo";
import { BUSINESS } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { ELV_CCTV, ELV_HUB, type ElvBlock, type ElvPageData } from "@/lib/elv";

/** Image-detail bands for a 4 MP (2560 px wide) camera with a 90° lens. */
const BANDS = [
  { k: "Identify", ppm: 250, use: "Identify a person or read a plate; verify recorded detail" },
  { k: "Recognise", ppm: 125, use: "Recognise a known person; verify recorded detail" },
  { k: "Observe", ppm: 62.5, use: "See clothing and actions; verify recorded detail" },
  { k: "Detect", ppm: 25, use: "See that someone is there; verify recorded detail" },
];
const reach = (ppm: number) => (2560 / (2 * Math.tan(Math.PI / 4) * ppm)).toFixed(1);

function Block({ b, slug }: { b: ElvBlock; slug: string }) {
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
          <div className="h-wrap" style={{ maxWidth: 860 }}>
            <h2 id={hid}>{b.heading}</h2>
            {b.lede && <p className="h-lede">{b.lede}</p>}
            <ol className="h-steps">
              {b.items.map((s, i) => (
                <li key={s}>
                  <span className="h-steps__n" aria-hidden="true">
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </section>
      );
    case "demo":
      return (
        <section className={sec} id={b.id} aria-labelledby={hid}>
          <div className="h-wrap">
            <h2 id={hid}>{b.heading}</h2>
            <p className="h-lede">{b.lede}</p>
            <ElvModelDemo cta={slug} />
          </div>
        </section>
      );
    case "bands":
      return (
        <section className={sec} id={b.id} aria-labelledby={hid}>
          <div className="h-wrap" style={{ maxWidth: 860 }}>
            <h2 id={hid}>{b.heading}</h2>
            <p className="h-lede">{b.lede}</p>
            <div className="elv-table-wrap">
              <table className="elv-table">
                <thead>
                  <tr>
                    <th scope="col">Level</th>
                    <th scope="col">Pixels per metre</th>
                    <th scope="col">Reach</th>
                    <th scope="col">Typical planning use</th>
                  </tr>
                </thead>
                <tbody>
                  {BANDS.map((r) => (
                    <tr key={r.k}>
                      <th scope="row">{r.k}</th>
                      <td>{r.ppm}</td>
                      <td>{reach(r.ppm)} m</td>
                      <td>{r.use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="h-trustline">{b.note}</p>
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
    case "figures":
      return (
        <section className={sec} id={b.id} aria-labelledby={hid}>
          <div className="h-wrap">
            <h2 id={hid}>{b.heading}</h2>
            {b.lede && <p className="h-lede">{b.lede}</p>}
            <div className={`elv-figs elv-figs--${b.items.length}`}>
              {b.items.map((f) => (
                <figure className="elv-fig" key={f.src}>
                  <a href={f.src} target="_blank" rel="noopener">
                    <Image src={f.src} alt={f.alt} width={f.width} height={f.height} sizes="(max-width: 760px) 100vw, 560px" />
                  </a>
                  <figcaption>{f.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      );
    case "downloads":
      return (
        <section className={sec} id={b.id} aria-labelledby={hid}>
          <div className="h-wrap">
            <h2 id={hid}>{b.heading}</h2>
            {b.lede && <p className="h-lede">{b.lede}</p>}
            <div className="h-grid h-grid--2">
              {b.items.map((d) => (
                <article className="h-card" key={d.href}>
                  <h3>{d.title}</h3>
                  <p className="h-body">{d.body}</p>
                  <a href={d.href} className="elv-link" download data-cta={`${slug}-download-${d.href.split(".").pop()}`}>
                    Download ({d.size}) →
                  </a>
                </article>
              ))}
            </div>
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
  }
}

export default function ElvPage({ page }: { page: ElvPageData }) {
  const slug = page.path.split("/").filter(Boolean).join("-");
  // Pages without the demo send the button to the CCTV page's copy of it.
  const modelHref = page.blocks.some((b) => b.type === "demo") ? "#model" : `${ELV_CCTV}#model`;
  const trail =
    page.path === ELV_HUB
      ? [
          { name: "Home", path: "/" },
          { name: page.breadcrumb, path: page.path },
        ]
      : [
          { name: "Home", path: "/" },
          { name: "ELV consulting", path: ELV_HUB },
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
            audience: "Architects, MEP consultants, contractors and integrators",
          }),
          faqSchema(page.faqs),
        ]}
      />
      <Nav />

      <main id="main-content" className="home-2026 elv">
        <section className="h-wrap" style={{ paddingBlock: "48px 8px" }}>
          <Breadcrumbs trail={trail} />
        </section>

        <section className="h-sec h-sec--flush" aria-labelledby="elv-heading">
          <div className="h-wrap" style={{ maxWidth: 900 }}>
            <p className="h-eyebrow">{page.eyebrow}</p>
            <h1 id="elv-heading">{page.h1}</h1>
            <p className="h-lede">{page.lede}</p>
            <div className="h-actions">
              <a href="#book-call" className="h-btn h-btn--primary" data-cta={`${slug}-hero-book`}>
                Book a call
              </a>
              <a href={modelHref} className="h-btn h-btn--ghost" data-cta={`${slug}-hero-model`}>
                See the 3D sample model
              </a>
            </div>
            <p className="h-trustline">{page.trustline}</p>
          </div>
        </section>

        {page.blocks.map((b) => (
          <Block b={b} slug={slug} key={b.id} />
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

        <section className="h-sec" id="book-call" aria-labelledby="book-heading">
          <div className="h-wrap">
            <div className="h-cta__wrap">
              <div>
                <h2 id="book-heading">Book a call about your project</h2>
                <p className="h-lede">
                  Tell us the building type, its rough floor area and the drawings you have. We call back to agree the scope
                  and the fee.
                </p>
                <p className="elv-contact">
                  Or call <a href={`tel:${BUSINESS.phoneE164}`} data-cta={`${slug}-call`}>{BUSINESS.phone}</a>, message us on{" "}
                  <a href={BUSINESS.whatsapp} target="_blank" rel="noopener" data-cta={`${slug}-whatsapp`}>
                    WhatsApp
                  </a>
                  , or email <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>.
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
              <QuickLead cta={`${slug}-book-call`} offer="consult" spotlight />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

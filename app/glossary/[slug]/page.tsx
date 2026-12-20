import { notFound } from "next/navigation";
import BuyerPage, { BuyerCTA } from "@/components/b2b/Page";
import { pageMeta } from "@/lib/seo";
import { definedTermSchema, faqSchema } from "@/lib/schema";
import { GLOSSARY_PAGES, GLOSSARY_PATH, getTerm, glossaryPath, termHref } from "@/lib/glossary";

export const dynamicParams = false;

export function generateStaticParams() {
  return GLOSSARY_PAGES.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTerm(slug);
  if (!t?.page) return {};
  return pageMeta({
    title: t.page.metaTitle,
    description: t.page.metaDescription,
    path: glossaryPath(t.slug),
    keywords: t.page.keywords,
  });
}

export default async function GlossaryTermPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTerm(slug);
  if (!t?.page) notFound();
  const p = t.page;
  const path = glossaryPath(t.slug);
  const related = p.related.map(getTerm).filter((r) => r !== undefined);

  return (
    <BuyerPage
      title={t.term}
      intro={t.definition}
      path={path}
      eyebrow={`AI ALERTO GLOSSARY · ${t.category.toUpperCase()}`}
      parent={{ name: "Glossary", path: GLOSSARY_PATH }}
      schema={[definedTermSchema({ name: t.term, description: t.definition, path }), faqSchema(p.faqs)]}
    >
      {t.fullForm && (
        <p className="buyer-notice">
          <strong>Full form:</strong> {t.fullForm}
        </p>
      )}

      {p.sections.map((s) => {
        const List = s.ordered ? "ol" : "ul";
        return (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.paragraphs?.map((para) => <p key={para}>{para}</p>)}
            {s.list && (
              <List className="buyer-list glossary-list">
                {s.list.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </List>
            )}
            {s.note && <p>{s.note}</p>}
          </section>
        );
      })}

      <section className="buyer-notice">
        <h2>{p.fit.heading}</h2>
        {p.fit.paragraphs.map((para) => (
          <p key={para}>{para}</p>
        ))}
        <p>
          <a href={p.fit.link.href} className="text-link">
            {p.fit.link.text} →
          </a>
        </p>
      </section>

      <section aria-labelledby="faq-h">
        <h2 id="faq-h">Questions people ask</h2>
        <div className="buyer-faq">
          {p.faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-h">
          <h2 id="related-h">Related terms</h2>
          <ul className="buyer-list">
            {related.map((r) => (
              <li key={r.slug}>
                <a href={termHref(r)}>{r.term}</a>
              </li>
            ))}
          </ul>
          <p>
            <a href={GLOSSARY_PATH} className="text-link">
              All glossary terms →
            </a>
          </p>
        </section>
      )}

      <BuyerCTA label="Book a free assessment" href="/enterprise-assessment" />
    </BuyerPage>
  );
}

import BuyerPage, { BuyerCTA } from "@/components/b2b/Page";
import { pageMeta } from "@/lib/seo";
import { definedTermSetSchema } from "@/lib/schema";
import { GLOSSARY, GLOSSARY_CATEGORIES, GLOSSARY_PATH, termHref } from "@/lib/glossary";

const TITLE = "Workplace safety and video analytics glossary";
const INTRO =
  "Plain definitions of the terms plant, warehouse and security teams use, from near miss, LOTO and HAZOP to vision AI and RTSP, with a note on where cameras and video analytics fit.";

export const metadata = pageMeta({
  title: "Safety and Video Analytics Glossary: LOTO, LTI, HAZOP | Ai Alerto",
  description:
    "Plain definitions of workplace safety and video analytics terms: near miss, LTI, LOTO, HAZOP, permit to work, line of fire, MEWP, vision AI, RTSP and more.",
  path: GLOSSARY_PATH,
  keywords: ["safety glossary", "ehs glossary", "video analytics glossary", "loto full form", "lti full form", "hazop full form"],
});

export default function Page() {
  const sorted = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term));
  return (
    <BuyerPage
      title={TITLE}
      intro={INTRO}
      path={GLOSSARY_PATH}
      eyebrow="AI ALERTO GLOSSARY"
      schema={[
        definedTermSetSchema({
          name: "Ai Alerto glossary",
          description: INTRO,
          terms: sorted.map((t) => ({ name: t.term, description: t.definition, url: termHref(t) })),
        }),
      ]}
    >
      <nav aria-label="Glossary sections" className="buyer-strip">
        <span>Jump to</span>
        {GLOSSARY_CATEGORIES.map((c) => (
          <a key={c} href={`#${anchor(c)}`}>
            {c}
          </a>
        ))}
      </nav>
      {GLOSSARY_CATEGORIES.map((c) => (
        <section key={c} id={anchor(c)} aria-labelledby={`${anchor(c)}-h`}>
          <h2 id={`${anchor(c)}-h`}>{c}</h2>
          <div className="buyer-links">
            {sorted
              .filter((t) => t.category === c)
              .map((t) => (
                <article key={t.slug} id={t.slug}>
                  <h3>{t.term}</h3>
                  <p>{t.definition}</p>
                  <a href={termHref(t)}>{t.page ? `Read: ${t.term}` : "Read the guide"} →</a>
                </article>
              ))}
          </div>
        </section>
      ))}
      <BuyerCTA label="Book a free assessment" href="/enterprise-assessment" />
    </BuyerPage>
  );
}

function anchor(c: string) {
  return c.toLowerCase().replace(/[^a-z]+/g, "-");
}

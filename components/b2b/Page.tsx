import Nav from "@/components/Nav";
import Footer from "@/components/sections/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import type { PagePicture } from "@/lib/page-pictures";
import PagePictureFigure from "@/components/PagePictureFigure";
export default function BuyerPage({
  title,
  intro,
  path,
  eyebrow = "TECHNICAL BUYER GUIDE",
  picture,
  parent,
  schema = [],
  children,
}: {
  title: string;
  intro: string;
  path: string;
  eyebrow?: string;
  picture?: PagePicture;
  /** Optional middle crumb, e.g. the glossary hub for a term page. */
  parent?: { name: string; path: string };
  /** Extra JSON-LD nodes for this page (FAQ, defined term, ...). */
  schema?: Record<string, unknown>[];
  children: React.ReactNode;
}) {
  const trail = [
    { name: "Home", path: "/" },
    ...(parent ? [parent] : []),
    { name: title, path },
  ];
  return (
    <>
      <Nav />
      <JsonLd
        nodes={[
          breadcrumbSchema(trail),
          webPageSchema({ path, name: title, description: intro }),
          ...schema,
        ]}
      />
      <main id="main-content" className="buyer-page">
        <div className="buyer-wrap">
          <Breadcrumbs trail={trail} />
          <header className="buyer-page-head">
            <p className="kicker">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="buyer-lede">{intro}</p>
          </header>
          {picture && (
            <PagePictureFigure
              picture={picture}
              priority
              className="mb-10 max-w-[860px]"
            />
          )}
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
export function BuyerCTA({
  label = "Check my cameras",
  href = "/free-audit",
}: {
  label?: string;
  href?: string;
}) {
  return (
    <aside className="buyer-cta">
      <div>
        <p className="kicker">A USEFUL NEXT STEP</p>
        <h2>Start with the site you have.</h2>
        <p>Prepare a camera brief, then request a technical conversation.</p>
      </div>
      <a href={href} className="btn btn-primary" data-cta="buyer-next-step">
        {label} <span aria-hidden="true">→</span>
      </a>
    </aside>
  );
}

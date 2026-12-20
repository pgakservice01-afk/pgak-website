import Logo from "@/components/Logo";
import SocialIcon from "@/components/SocialIcon";
import ListedOn from "@/components/sections/ListedOn";
import { BUSINESS, SOCIAL_FOLLOW } from "@/lib/seo";
const groups = [
  // Ai Alerto enterprise offer (owner, 17 Dec 2026). buyer.css gives the
  // footer grid a sixth column for it.
  {
    title: "Enterprise",
    links: [
      ["/ai-video-analytics", "AI video analytics"],
      ["/ai-video-analytics/dispatch", "AI Dispatch"],
      ["/ai-video-analytics/safety", "AI Safety"],
      ["/ai-video-analytics/security", "AI Security"],
      ["/enterprise-assessment", "Free security cost assessment"],
      ["/partner-program", "Partner programme"],
    ],
  },
  {
    title: "Explore",
    links: [
      ["/solutions", "Solutions"],
      ["/platform", "Platform & requirements"],
      ["/pricing", "Pricing & scope"],
      ["/resources", "Resources"],
      ["/glossary", "Glossary"],
      ["/areas-we-serve", "Service locations"],
    ],
  },
  {
    title: "Plan a project",
    links: [
      ["/free-audit", "Camera readiness assessment"],
      ["/book-demo", "Product demonstration"],
      ["/resources/evaluation-method", "Pilot test worksheet"],
      ["/roi-calculator", "Cost & benefit calculator"],
      ["/brochure", "Company brochure"],
    ],
  },
  {
    // Crawl of 2026-10-08: ANPR had 9 internal links and remote monitoring 1,
    // while pages in this footer had ~195. Footer links are server-rendered on
    // every page, so these are the pages buyers ask about most.
    title: "Capabilities",
    links: [
      ["/anpr-number-plate-recognition", "Number-plate recognition (ANPR)"],
      ["/industrial-cctv", "Industrial CCTV analytics"],
      ["/face-recognition-attendance-system", "Face-recognition attendance"],
      ["/remote-cctv-monitoring", "Remote & multi-site viewing"],
      ["/elv-consulting", "ELV design consulting"],
      ["/calculators", "Calculators for every feature"],
      ["/resources/evidence", "Recorded demonstrations"],
    ],
  },
  {
    title: "Company & support",
    links: [
      ["/about", "About PGAK"],
      ["/contact", "Contact & support"],
      ["/partner-program", "Dealer / integrator partnership"],
      ["/residential-security", "Residential security"],
      ["/nri-property-security", "NRI property security"],
      ["/live", "Customer sign in"],
    ],
  },
];
export default function Footer({ listedOn = false }: { listedOn?: boolean } = {}) {
  const a = BUSINESS.address;
  return (
    <footer id="contact" className="buyer-footer">
      <div className="buyer-wrap">
        <div className="buyer-footer-grid">
          <div>
            <a href="/" aria-label="PGAK Intelligent Security — home">
              <Logo variant="full" className="text-[1.5rem]" />
            </a>
            <p>
              AI video analytics for compatible existing CCTV. A clearer
              starting point for your business.
            </p>
            <address>
              {BUSINESS.legalName}
              <br />
              {a.street}, {a.area}
              <br />
              {a.locality}, {a.region} {a.postalCode}, India
            </address>
            <a href={`tel:${BUSINESS.phoneE164}`} data-cta="footer-phone">
              {BUSINESS.phone}
            </a>
            <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
            <a href={BUSINESS.whatsapp} data-cta="footer-whatsapp">
              WhatsApp PGAK
            </a>
            {/* Local signals, once, on every page: the home-city page under the
                words people actually search, and the Maps listing the schema's
                hasMap points at. Ludhiana only — it is the one city with our
                own team; every other city page says "verified partner". */}
            <a href="/ai-cctv-ludhiana" data-cta="footer-ludhiana">
              CCTV installation in Ludhiana — our own team
            </a>
            <a href={BUSINESS.gbp.url} target="_blank" rel="noopener" data-cta="footer-maps">
              Find us on Google Maps
            </a>
            {/* Driven by the same list as the schema.org `sameAs` array, so a
                profile can never be linked here while missing from the entity
                graph (or the other way round). */}
            <h2 className="buyer-footer-social-label">Follow PGAK</h2>
            <ul className="buyer-footer-social">
              {SOCIAL_FOLLOW.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener"
                    aria-label={`PGAK on ${s.name}`}
                    data-cta={`footer-social-${s.name.toLowerCase()}`}
                  >
                    <SocialIcon name={s.name} size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {groups.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <h2>{g.title}</h2>
              {g.links.map(([href, label]) => (
                <a href={href} key={href}>
                  {label}
                </a>
              ))}
            </nav>
          ))}
        </div>
        {/* Directory badges: home page only, so the outbound links are not
            repeated on every page (see ListedOn.tsx). */}
        {listedOn && <ListedOn />}
        <div className="buyer-footer-base">
          <span>© 2026 PGAK Innovations</span>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/sitemap.xml">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}

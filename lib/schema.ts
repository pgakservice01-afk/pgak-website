import {
  AUTHOR,
  BUSINESS,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  abs,
  socialSameAs,
} from "@/lib/seo";
import { founders } from "@/lib/people";

/**
 * JSON-LD builders. Every schema node gets a stable `@id` so Google can link
 * them into one graph (Organization ← WebSite ← WebPage ← BreadcrumbList)
 * instead of treating each page as an unrelated island.
 */

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

type Json = Record<string, unknown>;

export function organizationSchema(): Json {
  return {
    "@type": ["Organization", "LocalBusiness"],
    "@id": ORG_ID,
    name: SITE_NAME,
    legalName: BUSINESS.legalName,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: abs("/logo.png"),
      width: 512,
      height: 512,
    },
    image: abs("/hero-landing.webp"),
    description:
      "PGAK builds AI CCTV software that turns existing security cameras into intelligent guardians — real-time intruder detection, face recognition and false-alarm filtering for homes, warehouses, factories, offices and retail across India.",
    foundingDate: BUSINESS.founded,
    telephone: BUSINESS.phoneE164,
    email: BUSINESS.email,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      // Google expects building + street + neighbourhood in streetAddress;
      // only the city belongs in addressLocality.
      streetAddress: `${BUSINESS.address.street}, ${BUSINESS.address.area}`,
      addressLocality: BUSINESS.address.locality,
      addressRegion: BUSINESS.address.region,
      postalCode: BUSINESS.address.postalCode,
      addressCountry: BUSINESS.address.country,
    },
    openingHours: BUSINESS.openingHours,
    // The pin and the listing it belongs to — what ties this entity to the
    // Google Business Profile for local results. Both read from Maps 2026-10-05.
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.lat,
      longitude: BUSINESS.geo.lng,
    },
    hasMap: BUSINESS.gbp.url,
    // Home city first — the only city with our own team on the ground — then
    // the country the partner network covers. Not a list of every city page.
    areaServed: [
      {
        "@type": "City",
        name: "Ludhiana",
        containedInPlace: { "@type": "State", name: "Punjab" },
      },
      { "@type": "Country", name: "India" },
    ],
    // Spells out *how* to reach support and in which languages — the detail
    // assistants quote when someone asks "how do I contact PGAK".
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Customer Support",
      telephone: BUSINESS.phoneE164,
      email: BUSINESS.email,
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Punjabi"],
    },
    sameAs: socialSameAs(),
    // The people who actually founded the company. This named Aditya Mittal
    // (the CEO) until 2026-09-24; publishing the wrong founder in structured
    // data is the kind of error a reader checks and does not forgive.
    founder: founders().map((p) => ({
      "@type": "Person",
      name: p.name,
      jobTitle: p.role,
      url: `${SITE_URL}/leadership#${p.slug}`,
      ...(p.linkedin ? { sameAs: [p.linkedin] } : {}),
    })),
    // No aggregateRating here: Google treats ratings a business publishes
    // about itself as self-serving (ineligible), and we only markup figures
    // that real, visible reviews back. Reinstate from GBP data via
    // lib/reviews.ts once genuine Google reviews exist.
  };
}

export function websiteSchema(): Json {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
    // No SearchAction: /insights does not read ?q=, so the action it declared
    // pointed at a search that does not exist. Restore it with a real search.
  };
}

export function webPageSchema(opts: {
  path: string;
  name: string;
  description: string;
  datePublished?: string;
  dateModified?: string;
}): Json {
  const url = abs(opts.path);
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    ...(opts.datePublished ? { datePublished: opts.datePublished } : {}),
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
  };
}

export function breadcrumbSchema(
  trail: { name: string; path: string }[]
): Json {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]): Json {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function productSchema(opts: {
  name: string;
  description: string;
  path: string;
  /** Monthly price per camera in INR. */
  price?: number;
  category?: string;
}): Json {
  return {
    // NOTE (2026-09-01): currently unused. With no published price there is no
    // `offers`, and Google requires offers, review or aggregateRating for a
    // Product snippet — an empty Product node only draws GSC warnings.
    // Re-add the call sites when a public price or real reviews return.
    "@type": "Product",
    "@id": `${abs(opts.path)}#product`,
    name: opts.name,
    description: opts.description,
    url: abs(opts.path),
    brand: { "@id": ORG_ID },
    category: opts.category ?? "AI video surveillance software",
    image: abs("/hero-landing.webp"),
    ...(opts.price
      ? {
          offers: {
            "@type": "Offer",
            price: opts.price,
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
            url: abs("/pricing"),
            // Rolling 12-month validity so the offer never reads as stale;
            // the flat rate has not changed since launch.
            priceValidUntil: priceValidUntil(),
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: opts.price,
              priceCurrency: "INR",
              unitText: "per camera per month",
            },
          },
        }
      : {}),
  };
}

/** One year out, YYYY-MM-DD — computed at build time. */
function priceValidUntil(): string {
  const d = new Date();
  d.setFullYear(d.getFullYear() + 1);
  return d.toISOString().slice(0, 10);
}

/**
 * ⚠️ Currently unused, and `price` must stay empty if it is wired back up:
 * PGAK quotes on a call or WhatsApp and publishes no rate on any page, so an
 * OfferCatalog carrying prices would describe content the page doesn't show.
 *
 * The visible pricing tiers as an OfferCatalog, so the plan structure on
 * /pricing (Home / Office / Enterprise) is machine-readable rather than a
 * single flat Offer standing in for three.
 */
export function offerCatalogSchema(
  tiers: { name: string; description: string; price?: number }[]
): Json {
  return {
    "@type": "OfferCatalog",
    "@id": `${abs("/pricing")}#offers`,
    name: "PGAK plans",
    url: abs("/pricing"),
    itemListElement: tiers.map((t) => ({
      "@type": "Offer",
      name: t.name,
      description: t.description,
      url: abs("/pricing"),
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      ...(t.price
        ? {
            price: t.price,
            priceValidUntil: priceValidUntil(),
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: t.price,
              priceCurrency: "INR",
              unitText: "per camera per month",
            },
          }
        : {}),
    })),
  };
}

export function serviceSchema(opts: {
  name: string;
  description: string;
  path: string;
  /**
   * One place name, or several. A list is emitted as an array of Place nodes,
   * which is how a service covering named districts is described — a single
   * "Jalandhar, Hoshiarpur, Kapurthala…" string is one Place with a nonsense
   * name, and resolves to nowhere.
   */
  areaServed?: string | readonly string[];
  /** Who the service is for, e.g. "Non-resident Indians (NRIs)". */
  audience?: string;
  /** Overrides the default "AI video surveillance". */
  serviceType?: string;
}): Json {
  // ⚠️ No `offers` / `price` node here, on purpose, and it must stay that way:
  // PGAK publishes no rate on any public surface (owner's standing rule, 31
  // Aug 2026) and structured data is a public surface. The rate is quoted on a
  // call or on WhatsApp once the camera count is known. See the same note on
  // productSchema above.
  const areas = Array.isArray(opts.areaServed)
    ? opts.areaServed
    : opts.areaServed
      ? [opts.areaServed]
      : null;

  return {
    "@type": "Service",
    "@id": `${abs(opts.path)}#service`,
    name: opts.name,
    description: opts.description,
    url: abs(opts.path),
    provider: { "@id": ORG_ID },
    serviceType: opts.serviceType ?? "AI video surveillance",
    areaServed: areas
      ? areas.length === 1
        ? { "@type": "Place", name: areas[0] }
        : areas.map((name) => ({ "@type": "Place", name }))
      : { "@type": "Country", name: "India" },
    ...(opts.audience
      ? { audience: { "@type": "Audience", audienceType: opts.audience } }
      : {}),
  };
}

export function articleSchema(opts: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  /** Real last-edit date; falls back to datePublished. */
  dateModified?: string;
  image?: string;
  /** "Article" for case studies; defaults to BlogPosting. */
  type?: "BlogPosting" | "Article";
}): Json {
  const url = abs(opts.path);
  return {
    "@type": opts.type ?? "BlogPosting",
    "@id": `${url}#article`,
    headline: opts.headline,
    description: opts.description,
    url,
    mainEntityOfPage: url,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    inLanguage: "en-IN",
    author: {
      "@type": "Person",
      name: AUTHOR.name,
      jobTitle: AUTHOR.jobTitle,
      url: AUTHOR.url,
      sameAs: [...AUTHOR.sameAs],
      worksFor: { "@id": ORG_ID },
    },
    publisher: { "@id": ORG_ID },
    // Google requires an image for Article rich results; every post gets at
    // least the site's 1200×630 OG card.
    image: abs(opts.image ?? DEFAULT_OG_IMAGE),
  };
}

/**
 * Article markup for the editorial feature guides and the company story. They
 * carry no byline and no exact publication date, so the author is the organisation and no date is
 * stated rather than one being invented.
 */
export function guideArticleSchema(opts: {
  headline: string;
  description: string;
  path: string;
  image?: string;
}): Json {
  const url = abs(opts.path);
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: opts.headline,
    description: opts.description,
    url,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    inLanguage: "en-IN",
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    image: abs(opts.image ?? DEFAULT_OG_IMAGE),
  };
}

/**
 * Deliberately returns nothing.
 *
 * Review markup a business applies to *itself*, on its own site, is
 * "self-serving" under Google's review-snippet policy: it has been ineligible
 * for rich results since 2019, so it earns no stars in search. What it does
 * carry is risk — the reviews it described are unverified, and the same batch
 * of trust content on this site was later found to describe deployments that
 * had not happened. Emitting rating data we cannot stand behind, for zero
 * search benefit, is a bad trade in both directions.
 *
 * The testimonials still render as visible page copy; only the structured
 * data is withdrawn. Reinstate this ONLY for reviews collected on a
 * third-party platform, and then via that platform's own markup — not ours.
 */
export function reviewSchema(
  _reviews: { name: string; text: string; stars: number }[]
): Json[] {
  return [];
}

/**
 * The product itself, as a SoftwareApplication entity.
 *
 * Complements the Product node on the homepage rather than repeating it:
 * Product carries the commercial offer, this one tells search and AI answer
 * engines *what the software is* — category, the platforms it runs on and what
 * it can actually do. That feature list is what gets quoted when someone asks
 * an assistant "what does PGAK do", so every line here must be a capability
 * the shipped product really has.
 */
export function softwareApplicationSchema(): Json {
  return {
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#software`,
    name: "PGAK AI Security Intelligence",
    url: SITE_URL,
    applicationCategory: "SecurityApplication",
    applicationSubCategory: "Video Surveillance & Analytics",
    // The edge device runs Linux on site; people use the product through the
    // mobile apps and the web dashboard.
    operatingSystem: "Web, Android, iOS, Linux (on-site edge device)",
    description:
      "An AI layer that retrofits existing CCTV, DVR and NVR systems to deliver real-time perimeter protection, instant intruder alerts and human/vehicle classification — subject to stream compatibility and site assessment.",
    image: abs("/hero-landing.webp"),
    creator: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    // Deliberately no `offers`: pricing is quoted on a call or WhatsApp, and
    // structured data must never publish a figure the page itself doesn't
    // show. /pricing explains what drives the number instead.
    featureList: [
      "Intruder alerts for configured detection zones",
      "False-alarm filtering for pets, shadows, wind and headlights",
      // Qualified deliberately: lib/offer.ts exists to stop this being stated
      // as an absolute, and structured data must not out-claim the page.
      "Runs on compatible existing analog, IP, DVR and NVR cameras that expose an RTSP stream, confirmed at site assessment",
      "Face recognition: known staff and family versus unknown visitors",
      "Mobile app and multi-site web dashboard",
    ],
  };
}

/** A glossary as a schema.org DefinedTermSet; terms reference it by @id. */
export const GLOSSARY_SET_ID = abs("/glossary") + "#termset";

export function definedTermSetSchema(opts: {
  name: string;
  description: string;
  terms: { name: string; description: string; url: string }[];
}): Json {
  return {
    "@type": "DefinedTermSet",
    "@id": GLOSSARY_SET_ID,
    name: opts.name,
    description: opts.description,
    url: abs("/glossary"),
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
    hasDefinedTerm: opts.terms.map((t) => ({
      "@type": "DefinedTerm",
      name: t.name,
      description: t.description,
      url: t.url.startsWith("http") ? t.url : abs(t.url),
      inDefinedTermSet: { "@id": GLOSSARY_SET_ID },
    })),
  };
}

export function definedTermSchema(opts: {
  name: string;
  description: string;
  path: string;
  termCode?: string;
}): Json {
  const url = abs(opts.path);
  return {
    "@type": "DefinedTerm",
    "@id": `${url}#term`,
    name: opts.name,
    description: opts.description,
    url,
    ...(opts.termCode ? { termCode: opts.termCode } : {}),
    inDefinedTermSet: { "@id": GLOSSARY_SET_ID },
  };
}

/** Wraps nodes in a single @graph document. */
export function graph(nodes: Json[]): Json {
  return { "@context": "https://schema.org", "@graph": nodes };
}

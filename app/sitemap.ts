import type { MetadataRoute } from "next";
import { ENT_PAGES } from "@/lib/enterprise";
import { GLOSSARY_PAGES, GLOSSARY_PATH, glossaryPath } from "@/lib/glossary";
import { getAllInsights } from "@/lib/insights";
import { liveCalculators } from "@/lib/calc/registry";
import { INDEXED_SOLUTIONS } from "@/lib/solutions";
import { CAPABILITIES } from "@/lib/capabilities";
import { LOCATIONS, locationPath } from "@/lib/locations";
import { CASE_STUDIES } from "@/lib/caseStudies";
import { EXPLORER_FEATURES } from "@/lib/feature-explorer";
import { SITE_URL } from "@/lib/seo";
import { contentDate, latestContentDate } from "@/lib/content-dates";

/**
 * Sitemap is generated from the same data files that generate the pages, so a
 * new solution, capability, city or case study is listed when it ships —
 * there is no second list to forget to update.
 *
 * lastModified is emitted ONLY where a real date exists (insights posts, case
 * studies, and the /insights index). Everything else omits it: a build
 * timestamp on 50+ URLs teaches Google the signal is fake and gets the whole
 * sitemap's dates discounted. changefreq/priority are deprecated hints Google
 * ignores, so they're gone too.
 */

export default function sitemap(): MetadataRoute.Sitemap {
  const insights = getAllInsights();
  const newestPost = latestContentDate(insights);

  const core: MetadataRoute.Sitemap = [
    { url: SITE_URL },
    // Ai Alerto enterprise pages (Dec 2026): bespoke routes, listed by hand.
    ...ENT_PAGES.map((p) => ({ url: `${SITE_URL}${p.path}` })),
    // Glossary (Dec 2026): generated from lib/glossary.ts. Terms that link to
    // an existing page have no page of their own, so they are not listed.
    { url: `${SITE_URL}${GLOSSARY_PATH}` },
    { url: `${SITE_URL}/what-is-ai-video-analytics` },
    ...GLOSSARY_PAGES.map((t) => ({ url: `${SITE_URL}${glossaryPath(t.slug)}` })),
    { url: `${SITE_URL}/platform` },
    { url: `${SITE_URL}/platform/compatibility` },
    { url: `${SITE_URL}/platform/deployment` },
    { url: `${SITE_URL}/platform/capabilities` },
    { url: `${SITE_URL}/platform/vms-integration` },
    { url: `${SITE_URL}/resources` },
    { url: `${SITE_URL}/resources/evidence` },
    { url: `${SITE_URL}/resources/evaluation-method` },
    { url: `${SITE_URL}/resources/scope-worksheet` },
    { url: `${SITE_URL}/resources/storage-bandwidth` },
    { url: `${SITE_URL}/resources/warehouse-safety-checklist` },

    { url: `${SITE_URL}/solutions` },
    { url: `${SITE_URL}/industries` },
    { url: `${SITE_URL}/features` },
    { url: `${SITE_URL}/pricing` },
    { url: `${SITE_URL}/free-audit` },
    { url: `${SITE_URL}/book-demo` },
    { url: `${SITE_URL}/roi-calculator` },
    { url: `${SITE_URL}/calculators` },
    // Platform and resources: static routes rather than generated ones, so
    // unlike the lists below they have to be named here or they are indexed
    // by nothing.
    { url: `${SITE_URL}/platform` },
    { url: `${SITE_URL}/platform/capabilities` },
    { url: `${SITE_URL}/platform/compatibility` },
    { url: `${SITE_URL}/platform/deployment` },
    { url: `${SITE_URL}/platform/vms-integration` },
    { url: `${SITE_URL}/resources` },
    { url: `${SITE_URL}/resources/evaluation-method` },
    { url: `${SITE_URL}/resources/evidence` },
    { url: `${SITE_URL}/resources/scope-worksheet` },
    { url: `${SITE_URL}/resources/storage-bandwidth` },
    ...liveCalculators()
      .filter((c) => c.path !== "/roi-calculator")
      .map((c) => ({ url: `${SITE_URL}${c.path}` })),
    { url: `${SITE_URL}/insights/case-studies` },
    // The blog index genuinely changes with every published post.
    {
      url: `${SITE_URL}/insights`,
      ...(newestPost ? { lastModified: newestPost } : {}),
    },
    { url: `${SITE_URL}/areas-we-serve` },
    // Bespoke route, not generated from SOLUTIONS/LOCATIONS, so it is indexed
    // by nothing unless it is named here.
    { url: `${SITE_URL}/nri-property-security` },
    // Ai Alerto ELV consulting: bespoke routes, so they are listed by hand too.
    { url: `${SITE_URL}/elv-consulting` },
    { url: `${SITE_URL}/elv-consulting/cctv-design` },
    { url: `${SITE_URL}/elv-consulting/network-cabling-design` },
    { url: `${SITE_URL}/elv-consulting/sample-deliverables` },
    { url: `${SITE_URL}/contact` },
    { url: `${SITE_URL}/about` },
    { url: `${SITE_URL}/leadership` },
    { url: `${SITE_URL}/our-story` },
    { url: `${SITE_URL}/brochure` },
    { url: `${SITE_URL}/privacy` },
    { url: `${SITE_URL}/terms` },
  ];

  // Noindexed country pages (NOINDEX_SOLUTION_SLUGS) stay out of the sitemap.
  const solutions: MetadataRoute.Sitemap = INDEXED_SOLUTIONS.map((s) => ({
    url: `${SITE_URL}/${s.slug}`,
  }));

  const capabilities: MetadataRoute.Sitemap = CAPABILITIES.map((c) => ({
    url: `${SITE_URL}/features/${c.slug}`,
  }));

  const locations: MetadataRoute.Sitemap = LOCATIONS.map((l) => ({
    url: `${SITE_URL}${locationPath(l.slug)}`,
  }));

  const caseStudies: MetadataRoute.Sitemap = CASE_STUDIES.map((c) => ({
    url: `${SITE_URL}/insights/case-studies/${c.slug}`,
    lastModified: new Date(`${c.date}T00:00:00`),
  }));

  const posts: MetadataRoute.Sitemap = insights.map((p) => ({
    url: `${SITE_URL}/insights/${p.slug}`,
    lastModified: contentDate(p),
  }));

  const all: MetadataRoute.Sitemap = [
    ...core,
    ...solutions,
    ...capabilities,
    ...EXPLORER_FEATURES.map(f => ({ url: `${SITE_URL}/features/guides/${f.slug}` })),
    ...locations,
    ...caseStudies,
    ...posts,
  ];
  // The B2B routes (/platform/*, /resources/*, /partner-program) were listed in `core`
  // and again by their own section: 206 entries for 196 URLs, ten of them exact
  // duplicates. First occurrence wins and every URL appears once.
  const seen = new Set<string>();
  return all.filter((e) => (seen.has(e.url) ? false : (seen.add(e.url), true)));
}

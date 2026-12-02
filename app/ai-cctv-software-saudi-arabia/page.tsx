import type { Metadata } from "next";
import SolutionPage from "@/components/solutions/SolutionPage";
import { getSolution, NOINDEX_SOLUTION_SLUGS } from "@/lib/solutions";
import { pageMeta } from "@/lib/seo";

const solution = getSolution("ai-cctv-software-saudi-arabia")!;

export const metadata: Metadata = pageMeta({
  title: solution.title,
  description: solution.description,
  path: `/${solution.slug}`,
  keywords: [solution.primaryKeyword, ...solution.relatedKeywords],
  noIndex: NOINDEX_SOLUTION_SLUGS.has(solution.slug),
});

export default function Page() {
  return <SolutionPage solution={solution} />;
}

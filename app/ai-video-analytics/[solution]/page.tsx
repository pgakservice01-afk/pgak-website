import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EnterprisePage from "@/components/enterprise/EnterprisePage";
import { ENT_PAGES, SOLUTIONS, solutionPath } from "@/lib/enterprise";
import { pageMeta } from "@/lib/seo";

import "@/app/home.css";
import "@/app/elv.css";
import "@/app/enterprise.css";

/** One static page per Ai Alerto solution; any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ solution: s.slug }));
}

function find(slug: string) {
  return ENT_PAGES.find((p) => p.path === solutionPath(slug as (typeof SOLUTIONS)[number]["slug"]));
}

export async function generateMetadata({ params }: { params: Promise<{ solution: string }> }): Promise<Metadata> {
  const page = find((await params).solution);
  if (!page) return {};
  return pageMeta({ title: page.metaTitle, description: page.description, path: page.path, keywords: page.keywords });
}

export default async function Page({ params }: { params: Promise<{ solution: string }> }) {
  const page = find((await params).solution);
  if (!page) notFound();
  return <EnterprisePage page={page} />;
}

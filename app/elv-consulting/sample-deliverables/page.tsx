import type { Metadata } from "next";
import ElvPage from "@/components/elv/ElvPage";
import { getElvPage, ELV_SAMPLE } from "@/lib/elv";
import { pageMeta } from "@/lib/seo";

import "@/app/home.css";
import "@/app/elv.css";

const page = getElvPage(ELV_SAMPLE);

export const metadata: Metadata = pageMeta({
  title: page.metaTitle,
  description: page.description,
  path: page.path,
  keywords: page.keywords,
});

export default function Page() {
  return <ElvPage page={page} />;
}

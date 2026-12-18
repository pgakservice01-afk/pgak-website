import type { Metadata } from "next";
import EnterprisePage from "@/components/enterprise/EnterprisePage";
import { getEntPage, ENT_ASSESSMENT } from "@/lib/enterprise";
import { pageMeta } from "@/lib/seo";

import "@/app/home.css";
import "@/app/elv.css";
import "@/app/enterprise.css";

const page = getEntPage(ENT_ASSESSMENT);

export const metadata: Metadata = pageMeta({
  title: page.metaTitle,
  description: page.description,
  path: page.path,
  keywords: page.keywords,
});

export default function Page() {
  return <EnterprisePage page={page} />;
}

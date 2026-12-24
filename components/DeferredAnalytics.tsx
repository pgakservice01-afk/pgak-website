"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import Pixel from "@/components/Pixel";
import { afterPagePaint } from "@/lib/after-page-paint";

/**
 * GTM and the direct GA4 loader are MUTUALLY EXCLUSIVE, and that is the whole
 * safety property of this component.
 *
 * When `gtmId` is set, the GTM container owns the GA4 configuration and this
 * file must not also load `gtag/js` — running both sends two page_view hits
 * per page to the same property. That is not hypothetical here: the duplicate
 * property G-MBYGPSVJ1Z double-counted every visit until 2026-08-21, and
 * GTM-MKZWLS7J was removed on 2026-09-19 for holding a second copy of the
 * same GA4 config.
 *
 * So: GTM set → container only. GTM unset → direct GA4, exactly as before.
 * Never both. `lib/analytics.ts` makes the matching either/or choice for
 * events, and both read the same NEXT_PUBLIC_GTM_ID.
 *
 * Unsetting NEXT_PUBLIC_GTM_ID is a complete rollback to the direct loader.
 *
 * No <noscript> iframe accompanies the container: this whole component is
 * client-rendered and mounts only after first paint, so a visitor without
 * JavaScript never reaches any of it and the iframe would measure nothing.
 */
export default function DeferredAnalytics({
  gaIds,
  clarityId,
  gtmId,
}: {
  gaIds: readonly string[];
  clarityId?: string;
  gtmId?: string;
}) {
  const [ready, setReady] = useState(false);
  useEffect(() => afterPagePaint(() => setReady(true)), []);
  if (!ready) return null;

  return (
    <>
      <Pixel />
      <Analytics />

      {gtmId ? (
        /* The container carries the GA4 config tag and the Google Ads
           conversion tag. Nothing GA4-specific belongs in this file while it
           is active. */
        <Script id="gtm-init" strategy="lazyOnload">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
        </Script>
      ) : (
        <>
          <Script id="ga4-init" strategy="lazyOnload">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
${gaIds.map((id) => `gtag('config', '${id}');`).join("\n")}`}
          </Script>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaIds[0]}`}
            strategy="lazyOnload"
          />
        </>
      )}

      {clarityId && (
        <Script id="ms-clarity" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${clarityId}");`}
        </Script>
      )}
    </>
  );
}

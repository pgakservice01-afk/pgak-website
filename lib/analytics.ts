/** GA4 events use one gtag/dataLayer command, including before the loader is ready.
 * ConversionEvents handles clicks; submitLead records only CRM-confirmed leads. */

type Params = Record<string, unknown>;

/** Set → the GTM container owns GA4, and events go to it as dataLayer custom
 * events. Unset → GA4 is loaded directly and events go through gtag. The same
 * variable drives components/DeferredAnalytics.tsx, so the two can never
 * disagree about which path is live. */
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

export function trackConversion(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;

  const payload = {
    ...params,
    page_path: window.location.pathname,
  };

  const w = window as unknown as {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  };

  w.dataLayer = w.dataLayer || [];

  if (GTM_ID) {
    // ONE push per conversion. The container decides what that push fires —
    // for generate_lead that is both the GA4 event tag and the Google Ads
    // conversion tag, which is the entire reason the event goes to GTM rather
    // than straight to gtag. Emitting a gtag event here as well would send the
    // GA4 hit twice, once from this call and once from the container's tag.
    //
    // Pushes queue safely before the container loads: dataLayer is a plain
    // array until GTM replaces push(), and GTM replays what it finds.
    //
    // GTM Data Layer Variables persist between pushes, so a tag on a LATER
    // event can still read a key set by an earlier one. Give any tag that
    // reads these params a trigger scoped to the event that sets them.
    w.dataLayer.push({ event, ...payload });
    return;
  }

  // Direct GA4. One dispatch; gtag commands queue in dataLayer even before the
  // loader arrives. Do not also push a GTM custom event on this path: with no
  // container listening it measures nothing, and if one is later added without
  // setting GTM_ID it would double-count.
  if (typeof w.gtag === "function") {
    w.gtag("event", event, payload);
  } else {
    const queue = function (..._args: unknown[]) { w.dataLayer!.push(arguments); };
    queue("event", event, payload);
  }
}

/** A lead form was successfully submitted (not merely clicked). */
export function trackLead(formName: string, params: Params = {}) {
  trackConversion("generate_lead", {
    form_name: formName,
    ...params,
  });
}

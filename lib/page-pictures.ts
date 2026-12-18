import { FEATURE_PHOTOS } from "@/lib/feature-explorer";

/**
 * One picture for capability, solution and industry pages that had none
 * (owner, 18 Dec 2026: "there is a lot of content but not a lot of photos").
 *
 * Every picture here is one the site already publishes elsewhere: the
 * AI-generated concept illustrations of the feature guides (public/features)
 * and one licensed stock photograph. A page gets a picture only when its own
 * text discusses what the picture shows, and the caption always says what the
 * picture is NOT: a PGAK screenshot, a customer site or a measured result.
 * Pages with no honest match (schools, hospitals, attendance, face
 * recognition, multi-site feed health, remote monitoring) stay without one
 * until a fitting picture exists. /ai-intruder-detection is left out while its
 * content-plan item (Q5) is open, so the plan measures only its own change.
 */
export type PagePicture = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** "ai": AI-generated illustration. "stock": licensed stock photograph. */
  kind: "ai" | "stock";
  /** Completes "AI-generated illustration of …" in the caption. */
  subject: string;
  /** Stock photos only: photographer / library. */
  credit?: string;
};

const ai = (key: keyof typeof FEATURE_PHOTOS, subject: string): PagePicture => ({
  src: FEATURE_PHOTOS[key].src,
  alt: FEATURE_PHOTOS[key].alt,
  width: 1200,
  height: 800,
  kind: "ai",
  subject,
});

/** Also the /features hero, credited there as EqualStock IN / Pexels. */
const FACTORY_STOCK: PagePicture = {
  src: "/features/india-factory.webp",
  alt: "Workers and textile machinery inside an Indian factory",
  width: 1400,
  height: 933,
  kind: "stock",
  subject: "an Indian factory floor",
  credit: "EqualStock IN / Pexels",
};

const BOUNDARY = ai("virtual-perimeter", "a person crossing a virtual boundary after hours");
const DWELL = ai("loitering", "a dwell-time count outside a closed shop");
const PLATES = ai("number-plates", "a vehicle number plate being read at a gate");
const PEOPLE_VEHICLES = ai("object-classification", "people and vehicles marked while a dog is left alone");

export const PAGE_PICTURES: Record<string, PagePicture> = {
  // Capability pages (app/features/[capability])
  "/features/intrusion-alerts": BOUNDARY,
  "/features/loitering-detection": DWELL,
  "/features/vehicle-and-anpr": PLATES,
  "/features/false-alarm-filtering": PEOPLE_VEHICLES,
  // Solution pages (components/solutions/SolutionPage)
  "/smart-perimeter-protection": BOUNDARY,
  "/retail-shop-security": DWELL,
  "/anpr-number-plate-recognition": PLATES,
  "/commercial-cctv": BOUNDARY,
  "/ai-cctv-for-offices": ai("tailgating", "two people passing an office access gate on one card event"),
  "/industrial-cctv": FACTORY_STOCK,
  // Buyer solution pages (components/b2b/Solution)
  "/ai-cctv-for-warehouses": BOUNDARY,
  "/factory-security": FACTORY_STOCK,
};

export function pagePicture(path: string): PagePicture | undefined {
  return PAGE_PICTURES[path];
}

/** The /industries page's row of pictures, each linking to its page. */
export const INDUSTRY_TILES: { href: string; label: string; picture: PagePicture }[] = [
  { href: "/ai-cctv-for-warehouses", label: "Warehouses: a closed bay after dispatch", picture: BOUNDARY },
  { href: "/retail-shop-security", label: "Shops: dwell time after closing", picture: DWELL },
  { href: "/ai-cctv-for-offices", label: "Offices: one card, two people", picture: PAGE_PICTURES["/ai-cctv-for-offices"] },
  { href: "/anpr-number-plate-recognition", label: "Gates: vehicle plates", picture: PLATES },
];

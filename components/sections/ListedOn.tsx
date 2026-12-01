/* eslint-disable @next/next/no-img-element */
// Directory badges, shown in the HOME page footer only (Footer listedOn).
// Each free listing below goes live, or keeps its followed link, only while
// its badge or link is on our home page, and their bots check that page.
// Codes are the ones each directory gave (saas-listings/listings.md, 1 Dec
// 2026). Keep the href, the img src and the absence of rel="nofollow": the
// directories' checks look for exactly those. Remove a row here if we leave
// that directory.
type Badge = {
  name: string;
  href: string;
  img?: { src: string; alt: string; w: number; h: number };
};

const BADGES: Badge[] = [
  {
    name: "Startup Fame",
    href: "https://startupfa.me/s/pgak?utm_source=www.pgak.co.in",
    img: { src: "https://startupfa.me/badge?t=classic&theme=default", alt: "PGAK - Featured on Startup Fame", w: 171, h: 54 },
  },
  {
    name: "Smol Launch",
    href: "https://smollaunch.com",
    img: { src: "https://smollaunch.com/badges/featured.svg", alt: "PGAK — Featured on Smol Launch", w: 250, h: 60 },
  },
  {
    name: "OpenLaunch",
    href: "https://openlaunch.co",
    img: { src: "https://openlaunch.co/badge.webp", alt: "Featured on OpenLaunch", w: 541, h: 151 },
  },
  {
    name: "Huzzler",
    href: "https://huzzler.so/products/JajbfWH8Kb/pgak-co-in?utm_source=huzzler_product_website&utm_medium=badge&utm_campaign=free_listing",
    img: { src: "https://huzzler.so/assets/images/embeddable-badges/featured.png", alt: "Huzzler Embed Badge", w: 159, h: 55 },
  },
  {
    name: "ScrollLaunch",
    href: "https://www.scrolllaunch.com/products/pgak?ref=badge",
    img: { src: "https://www.scrolllaunch.com/api/badge/pgak", alt: "Featured on ScrollLaunch", w: 220, h: 48 },
  },
  {
    name: "OpenHunts",
    href: "https://openhunts.com",
    img: { src: "https://cdn.openhunts.com/badges/club.webp", alt: "OpenHunts Club Member", w: 486, h: 105 },
  },
  {
    name: "ShowMeBestAI",
    href: "https://showmebest.ai",
    img: { src: "https://showmebest.ai/badge/feature-badge-white.webp", alt: "Featured on ShowMeBestAI", w: 220, h: 60 },
  },
  {
    name: "neeed.directory",
    href: "https://neeed.directory",
    img: { src: "https://neeed.directory/badges/neeed-badge-light.svg", alt: "Featured on neeed.directory", w: 139, h: 40 },
  },
  {
    name: "Altern",
    href: "https://altern.ai/ai/pgak",
    img: { src: "https://data.altern.ai/alternbadge.png", alt: "Featured on Altern", w: 200, h: 43 },
  },
  {
    name: "LaunchIgniter",
    href: "https://launchigniter.com/product/pgak?ref=badge-pgak",
    img: { src: "https://launchigniter.com/api/badge/pgak?theme=light", alt: "Featured on LaunchIgniter", w: 212, h: 55 },
  },
  {
    name: "Launch Llama",
    href: "https://tools.launchllama.co/products/pgak",
    img: { src: "https://tools.launchllama.co/featured-badge.png?v=2", alt: "Launch Llama Tools", w: 200, h: 52 },
  },
  {
    name: "Fazier",
    href: "https://fazier.com",
    img: { src: "https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=featured&theme=light", alt: "Fazier badge", w: 250, h: 54 },
  },
  // These three accept a plain text link instead of a badge.
  { name: "Aura++", href: "https://auraplusplus.com/projects/pgak" },
  { name: "Twelve Tools", href: "https://twelve.tools" },
  { name: "Dang.ai", href: "https://dang.ai" },
];

export default function ListedOn() {
  return (
    <div className="buyer-listed-on">
      <h2>Listed on</h2>
      <ul>
        {BADGES.map((b) => (
          <li key={b.name}>
            <a href={b.href} target="_blank" rel="noopener" data-cta={`listed-on-${b.name.toLowerCase()}`}>
              {b.img ? (
                <img
                  src={b.img.src}
                  alt={b.img.alt}
                  width={b.img.w}
                  height={b.img.h}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                b.name
              )}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

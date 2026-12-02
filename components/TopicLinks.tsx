import Link from "next/link";
import type { TopicLink } from "@/lib/topic-links";

/**
 * Related tools and guides for the page's topic (see lib/topic-links.ts).
 * A <nav>: it is a set of navigation links, and the SEO pipeline's change
 * tracker leaves <nav> out of a page's content fingerprint, so adding or
 * reshuffling these links never counts as an edit to the article itself.
 */
export default function TopicLinks({ links, className = "" }: { links: TopicLink[]; className?: string }) {
  if (!links.length) return null;
  return (
    <nav aria-label="Tools and guides on this topic" className={className}>
      <h2 className="display text-[1.15rem]">Tools and guides on this topic</h2>
      <ul className="mt-4 flex flex-col gap-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="group flex items-baseline gap-2.5">
              <span className="text-accent">→</span>
              <span>
                <span className="text-ink-soft transition-colors group-hover:text-accent">{l.label}</span>
                <span className="mt-0.5 block text-[0.82rem] text-ink-faint">{l.kind}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

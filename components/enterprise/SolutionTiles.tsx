import { SOLUTIONS } from "@/lib/enterprise-solutions";

const solutionPath = (slug: string) => `/ai-video-analytics/${slug}`;

/** Five solution tiles, each linking to its page. */
export default function SolutionTiles({ exclude }: { exclude?: string }) {
  const tiles = SOLUTIONS.filter((s) => s.slug !== exclude);
  return (
    <ul className={`ent-sol ent-sol--${tiles.length}`}>
      {tiles.map((s) => (
        <li key={s.slug}>
          <a className="ent-sol__tile" href={solutionPath(s.slug)}>
            <span className="ent-sol__name">
              {s.name}
              {s.status === "pilot" && <span className="ent-tag">Pilot programme</span>}
            </span>
            <span className="ent-sol__pain">{s.pain}</span>
            <span className="ent-sol__body">{s.tile}</span>
            <span className="ent-sol__more" aria-hidden="true">
              Learn more →
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}


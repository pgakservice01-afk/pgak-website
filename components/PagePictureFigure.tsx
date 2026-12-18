import type { PagePicture } from "@/lib/page-pictures";

/**
 * A page picture with a caption that says plainly what it is not. Like
 * StockFigure, it uses a plain pre-sized WebP rather than next/image, so no
 * runtime image transformations count against the hosting plan.
 */
export default function PagePictureFigure({
  picture,
  priority = false,
  className = "",
}: {
  picture: PagePicture;
  /** Hero pictures are the LCP candidate; others load lazily. */
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure className={className}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={picture.src}
        width={picture.width}
        height={picture.height}
        alt={picture.alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className="aspect-[3/2] w-full rounded-[18px] border border-line object-cover"
      />
      <figcaption className="mt-2 text-[0.78rem] leading-snug text-ink-soft">
        {picture.kind === "ai"
          ? `AI-generated illustration of ${picture.subject}. It explains the idea; it is not a PGAK screenshot, a customer site or a measured result.`
          : `Stock photo: ${picture.credit}. Illustrative — not a PGAK site or customer.`}
      </figcaption>
    </figure>
  );
}

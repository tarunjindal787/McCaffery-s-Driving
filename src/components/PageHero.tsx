import { type ReactNode } from "react";
import Container from "@/components/Container";
import ParallaxImage from "@/components/ParallaxImage";

export default function PageHero({
  image,
  note,
  objectPosition,
  minHeight = "lg:min-h-[64vh]",
  mobileImageHeight = "h-[40vh] sm:h-[44vh]",
  decoration,
  children,
}: {
  image: { src: string; alt: string };
  note?: string;
  objectPosition?: string;
  /** Tailwind min-height utility applied to the section and the content
   * column at lg+ — let each page keep its own sense of scale (a compact
   * Contact hero vs. a fuller Driving Lessons hero) rather than forcing one
   * fixed size everywhere. */
  minHeight?: string;
  mobileImageHeight?: string;
  decoration?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className={`relative overflow-hidden bg-cream ${minHeight}`}>
      {decoration}

      {/* Full-height, edge-to-edge image — desktop only. Positioned against
          the full-width section (not the max-width Container), so it meets
          the real viewport edge with no inset frame, margin, or rounded
          cutout around it. */}
      <div className="absolute inset-y-0 right-0 hidden lg:block lg:w-[48%]">
        <ParallaxImage
          src={image.src}
          alt={image.alt}
          className="h-full w-full"
          objectPosition={objectPosition}
          priority
          strength={18}
          sizes="48vw"
        />
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-cream to-transparent"
          aria-hidden="true"
        />
        {note ? (
          <div className="absolute bottom-8 left-7 max-w-[13rem] rounded-2xl bg-cream px-4 py-3.5 shadow-[0_18px_40px_-16px_rgba(48,54,48,0.35)] -rotate-2">
            <p className="font-warm-display text-sm font-semibold text-charcoal leading-snug">
              {note}
            </p>
          </div>
        ) : null}
      </div>

      {/* Full-bleed top image band — mobile/tablet, outside Container so it
          spans the true viewport width with no outer margin. */}
      <div className={`relative w-full lg:hidden ${mobileImageHeight}`}>
        <ParallaxImage
          src={image.src}
          alt={image.alt}
          className="h-full w-full"
          objectPosition={objectPosition}
          priority
          strength={14}
          sizes="100vw"
        />
      </div>

      <Container className={`relative lg:flex lg:items-center ${minHeight}`}>
        <div className="relative z-10 py-10 lg:py-0 lg:max-w-[50%]">{children}</div>
      </Container>
    </section>
  );
}

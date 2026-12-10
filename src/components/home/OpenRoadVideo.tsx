"use client";

import { useEffect, useRef, useState } from "react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";

export default function OpenRoadVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [reducedMotion] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-cream-soft">
      <Container className="py-16 md:py-20">
        <Reveal className="mb-8 max-w-lg">
          <p className="font-warm-display text-xs font-semibold tracking-[0.15em] text-green-deep uppercase">
            Out on the road
          </p>
          <h2 className="mt-2 font-warm-display font-bold text-2xl md:text-3xl text-charcoal">
            This is what the open road feels like.
          </h2>
        </Reveal>

        <Reveal
          delay={0.08}
          className="relative h-[48vh] md:h-[62vh] rounded-[2rem] overflow-hidden"
        >
          <div ref={containerRef} className="absolute inset-0">
            {!reducedMotion && inView ? (
              <video
                className="h-full w-full object-cover"
                src="/video/open-road.mp4"
                poster="/video/open-road-poster.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="none"
                aria-label="A car driving along a quiet countryside road, filmed from above"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src="/video/open-road-poster.jpg"
                alt="A car driving along a quiet countryside road, filmed from above"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            )}
          </div>
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-charcoal/40 to-transparent"
            aria-hidden="true"
          />
        </Reveal>
      </Container>
    </section>
  );
}

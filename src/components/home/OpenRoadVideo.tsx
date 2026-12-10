"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MapPin } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/Button";

const moods = [
  {
    label: "Steady Rhythm",
    tint: "bg-green/70",
    badge: "Quiet Streets · Emu Plains",
    caption:
      "Less second-guessing on the pedals. Smooth speed and lane rhythm come from lessons that start quiet and build up gradually, never heavy traffic on day one.",
  },
  {
    label: "Calm Decisions",
    tint: "bg-sunshine/80",
    badge: "Busier Roads · Penrith",
    caption:
      "Roundabouts, lane changes and road signs stop feeling like surprises once you've walked through them with Drive Ready, before you're even behind the wheel.",
  },
  {
    label: "Solo Freedom",
    tint: "bg-green-deep/80",
    badge: "Open Road · Lower Mountains",
    caption:
      "Genuine readiness beyond just passing a test. Hillier roads, your own pace, and the confidence to handle whatever the road brings.",
  },
];

export default function OpenRoadVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [reducedMotion] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [active, setActive] = useState(0);
  const mood = moods[active];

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
          <span className="inline-flex items-center rounded-full bg-sunshine px-3.5 py-1 font-warm-display text-xs font-semibold tracking-[0.1em] text-charcoal uppercase">
            Out on the road
          </span>
          <h2 className="mt-3 font-warm-display font-bold text-2xl md:text-3xl text-charcoal">
            This is what the open road feels like.
          </h2>
        </Reveal>

        <Reveal
          delay={0.08}
          className="relative h-[42vh] md:h-[54vh] rounded-[2rem] overflow-hidden"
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
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-charcoal/45 to-transparent"
            aria-hidden="true"
          />
          <AnimatePresence mode="wait">
            <motion.div
              key={mood.badge}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: reducedMotion ? 0 : 0.2 }}
              className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-cream/95 px-3.5 py-1.5 shadow-[0_8px_20px_-10px_rgba(48,54,48,0.4)]"
            >
              <MapPin size={13} strokeWidth={2.5} className="text-green-deep" />
              <span className="font-warm-display text-xs font-semibold text-charcoal">
                {mood.badge}
              </span>
            </motion.div>
          </AnimatePresence>
        </Reveal>

        {/* Feeling / terrain pill selector */}
        <div className="mt-7 flex flex-wrap gap-2.5">
          {moods.map((m, i) => {
            const selected = active === i;
            return (
              <button
                key={m.label}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={selected}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-warm-display text-sm font-semibold transition-colors ${
                  selected ? "bg-charcoal text-cream" : "bg-cream text-charcoal/70 hover:text-charcoal"
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${m.tint}`} aria-hidden="true" />
                {m.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={mood.label}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            className="mt-4 max-w-xl text-sm leading-relaxed text-charcoal/70"
          >
            {mood.caption}
          </motion.p>
        </AnimatePresence>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button href="/book-a-lesson" variant="warm-primary">
            Book a Driving Lesson
          </Button>
          <Button href="/drive-ready" variant="warm-outline">
            Explore Drive Ready
          </Button>
          <p className="text-xs text-charcoal/50">
            Honest pricing. No pressure to book before you&rsquo;re ready.
          </p>
        </div>
      </Container>
    </section>
  );
}

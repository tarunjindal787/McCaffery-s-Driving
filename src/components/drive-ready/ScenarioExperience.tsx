"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useScroll } from "motion/react";
import { scenarios } from "@/lib/driveReadyScenarios";
import { STATION_COUNT } from "./sceneConstants";
import { Button } from "@/components/Button";

const DriveReadyScene = dynamic(() => import("@/components/three/DriveReadyScene"), {
  ssr: false,
});

export default function ScenarioExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const revealRef = useRef<Record<number, number>>({});
  const [activeIndex, setActiveIndex] = useState(0);
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      progressRef.current = v;
      const idx = Math.min(STATION_COUNT - 1, Math.max(0, Math.floor(v * STATION_COUNT)));
      setActiveIndex((prev) => (prev === idx ? prev : idx));
    });
    return () => unsub();
  }, [scrollYProgress]);

  useEffect(() => {
    revealRef.current = Object.fromEntries(
      scenarios.map((_, i) => [i, revealed[i] ? 1 : 0])
    );
  }, [revealed]);

  const active = scenarios[activeIndex];

  return (
    <div
      ref={containerRef}
      style={{ height: `${STATION_COUNT * 100}vh` }}
      className="relative"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-navy-deep">
        {!reducedMotion ? (
          <DriveReadyScene progressRef={progressRef} revealRef={revealRef} />
        ) : (
          <div className="flex h-full items-center justify-center px-6 text-center">
            <p className="max-w-md text-paper/60">
              This 3D scenario walkthrough is paused because your device
              prefers reduced motion. Scroll on for the confidence check and
              lesson pathway.
            </p>
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-5 bg-gradient-to-t from-navy-deep via-navy-deep/90 to-transparent px-6 pb-10 pt-24 md:px-10">
          <div className="pointer-events-auto mx-auto w-full max-w-2xl">
            <div className="flex gap-2 mb-5">
              {scenarios.map((s, i) => (
                <span
                  key={s.id}
                  className={`h-1 flex-1 rounded-full transition-colors ${i === activeIndex ? "bg-lime" : "bg-paper/15"}`}
                />
              ))}
            </div>
            <p className="font-display font-bold text-2xl md:text-3xl text-paper">
              {active.title}
            </p>
            <p className="mt-2 text-sm md:text-base leading-relaxed text-paper/70 max-w-xl">
              {revealed[activeIndex] ? active.revealText : active.caption}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Button
                variant="secondary"
                onClick={() =>
                  setRevealed((r) => ({ ...r, [activeIndex]: !r[activeIndex] }))
                }
                className="px-5 py-2.5 text-xs"
              >
                {revealed[activeIndex] ? "Hide the highlight" : active.revealLabel}
              </Button>
              <span className="text-xs text-paper/40">
                Scroll to continue &darr;
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, type ReactNode } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Button } from "@/components/Button";
import { scenarios, type ScenarioId } from "@/lib/driveReadyScenarios";

const tints: Record<ScenarioId, string> = {
  roundabout: "bg-sky/50",
  intersection: "bg-sunshine/50",
  "lane-change": "bg-green/25",
  "parallel-parking": "bg-sky/50",
  "road-signs": "bg-sunshine/50",
};

const icons: Record<ScenarioId, ReactNode> = {
  roundabout: (
    <svg viewBox="0 0 48 48" className="h-8 w-8" fill="none">
      <circle cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="2.5" />
      <path d="M24 10 A14 14 0 0 1 36 17" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M34 13 L36 17 L31 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  intersection: (
    <svg viewBox="0 0 48 48" className="h-8 w-8" fill="none">
      <path d="M24 4 V44 M4 24 H44" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="24" cy="24" r="4" fill="currentColor" />
    </svg>
  ),
  "lane-change": (
    <svg viewBox="0 0 48 48" className="h-8 w-8" fill="none">
      <path d="M14 6 V42 M34 6 V42" stroke="currentColor" strokeWidth="2.5" strokeDasharray="5 5" />
      <path d="M14 30 L30 16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M24 16 H30 V22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  "parallel-parking": (
    <svg viewBox="0 0 48 48" className="h-8 w-8" fill="none">
      <rect x="6" y="18" width="10" height="14" rx="2" stroke="currentColor" strokeWidth="2.5" />
      <rect x="32" y="18" width="10" height="14" rx="2" stroke="currentColor" strokeWidth="2.5" />
      <rect x="16" y="14" width="16" height="10" rx="2" fill="currentColor" opacity="0.3" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  ),
  "road-signs": (
    <svg viewBox="0 0 48 48" className="h-8 w-8" fill="none">
      <path d="M24 6 L42 38 H6 Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M24 20 V28 M24 32 V32.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  ),
};

export default function ScenarioExperience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const reducedMotion = useReducedMotion();
  const active = scenarios[activeIndex];

  return (
    <div>
      {/* Tab selector */}
      <div className="flex flex-wrap gap-3">
        {scenarios.map((s, i) => {
          const selected = i === activeIndex;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveIndex(i)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-warm-display text-sm font-semibold transition-colors ${
                selected
                  ? "bg-green text-cream"
                  : "bg-cream-soft text-charcoal/70 hover:bg-sky/30"
              }`}
              aria-pressed={selected}
            >
              <span className={selected ? "text-cream" : "text-charcoal/50"}>
                {icons[s.id]}
              </span>
              {s.title}
            </button>
          );
        })}
      </div>

      {/* Active scenario panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: reducedMotion ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 rounded-[2rem] bg-cream p-8 md:p-10 shadow-[0_18px_50px_-24px_rgba(48,54,48,0.2)]"
        >
          <div className="flex items-start gap-5">
            <div className={`flex h-16 w-16 flex-none items-center justify-center rounded-2xl text-charcoal ${tints[active.id]}`}>
              {icons[active.id]}
            </div>
            <div>
              <h3 className="font-warm-display font-bold text-2xl text-charcoal">{active.title}</h3>
              <p className="mt-2 max-w-xl text-sm md:text-base leading-relaxed text-charcoal/65">
                {revealed[activeIndex] ? active.revealText : active.caption}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button
              variant="warm-outline"
              onClick={() => setRevealed((r) => ({ ...r, [activeIndex]: !r[activeIndex] }))}
              className="px-5 py-2.5 text-[0.8rem]"
            >
              {revealed[activeIndex] ? "Hide the highlight" : active.revealLabel}
            </Button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

const options = [
  {
    label: "Emu Plains Streets",
    tip: "Quiet, low-traffic roads around home base — the natural place to start.",
  },
  {
    label: "Penrith Commute",
    tip: "Multi-lane roads and roundabouts, once the basics feel settled.",
  },
  {
    label: "Lower Mountains Roads",
    tip: "Hillier roads and tighter bends, for when you're ready to build further.",
  },
] as const;

export default function QuickStartPicker() {
  const [active, setActive] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();

  return (
    <div className="mt-7">
      <p className="font-warm-display text-xs font-semibold text-charcoal/45">
        Starting quiet in Emu Plains, building up to Penrith and the Lower Mountains.
      </p>

      <div className="mt-3 flex flex-wrap gap-2.5">
        {options.map((o, i) => {
          const selected = active === i;
          return (
            <button
              key={o.label}
              type="button"
              onClick={() => setActive(selected ? null : i)}
              aria-pressed={selected}
              className={`rounded-full border px-4 py-2 font-warm-display text-xs font-semibold transition-colors ${
                selected
                  ? "border-green bg-green text-cream"
                  : "border-charcoal/15 bg-cream text-charcoal/70 hover:border-green hover:text-green"
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {active !== null ? (
          <motion.div
            key={options[active].label}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-3 flex items-start gap-2 max-w-sm">
              <p className="text-sm leading-relaxed text-charcoal/65">
                {options[active].tip}{" "}
                <a
                  href="/drive-ready"
                  className="inline-flex items-center gap-1 font-warm-display font-semibold text-green-deep whitespace-nowrap"
                >
                  Explore Drive Ready
                  <ArrowRight size={13} strokeWidth={2.5} />
                </a>
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

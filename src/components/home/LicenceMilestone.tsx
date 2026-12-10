"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Compass, ClipboardCheck, KeyRound } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";

const stages = [
  {
    label: "Day 1",
    title: "Quiet Streets",
    icon: Compass,
    tint: "bg-sky/50",
    detail:
      "Just the basics: controls, observation and low-traffic streets around Emu Plains while you get comfortable.",
  },
  {
    label: "Test Day",
    title: "Calm & Ready",
    icon: ClipboardCheck,
    tint: "bg-sunshine/50",
    detail:
      "Mock runs, honest feedback and one last confidence check before you sit your test.",
  },
  {
    label: "Licence in Hand",
    title: "First Solo Drive",
    icon: KeyRound,
    tint: "bg-green/25",
    detail:
      "The moment it's just you, the car and the open road. Every lesson before this was leading here.",
  },
] as const;

export default function LicenceMilestone() {
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();
  const stage = stages[active];

  return (
    <section className="bg-cream border-t border-line-on-cream">
      <Container className="py-14 md:py-16">
        <Reveal className="mb-8 max-w-lg">
          <p className="font-warm-display text-xs font-semibold tracking-[0.1em] text-green-deep uppercase">
            Your licence milestones
          </p>
          <h2 className="mt-2 font-warm-display font-bold text-2xl md:text-3xl text-charcoal">
            See where every lesson is leading.
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="flex flex-wrap gap-2.5">
            {stages.map((s, i) => {
              const selected = active === i;
              return (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={selected}
                  className={`rounded-full px-4 py-2.5 font-warm-display text-sm font-semibold transition-colors ${
                    selected ? "bg-green text-cream" : "bg-cream-soft text-charcoal/70 hover:bg-sky/30"
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={stage.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: reducedMotion ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 flex items-start gap-4 rounded-[1.5rem] bg-cream-soft p-6 md:p-7 max-w-xl shadow-[0_18px_50px_-30px_rgba(48,54,48,0.25)]"
            >
              <span className={`flex h-11 w-11 flex-none items-center justify-center rounded-full ${stage.tint} text-charcoal`}>
                <stage.icon size={19} strokeWidth={1.75} />
              </span>
              <div>
                <p className="font-warm-display font-bold text-lg text-charcoal">{stage.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-charcoal/65">{stage.detail}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </Container>
    </section>
  );
}

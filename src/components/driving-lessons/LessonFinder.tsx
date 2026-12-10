"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/Button";
import { lessonServices } from "@/lib/business";

const options = [
  { label: "I'm learning for the first time", slug: "beginner-driving-lessons" },
  { label: "I'm already a learner", slug: "learner-driver-training" },
  { label: "I need driving test preparation", slug: "driving-test-preparation" },
  { label: "I want to refresh my driving skills", slug: "refresher-driving-lessons" },
] as const;

export default function LessonFinder() {
  const [active, setActive] = useState<number | null>(null);
  const matched = active !== null ? lessonServices.find((l) => l.slug === options[active].slug) : null;
  const reducedMotion = useReducedMotion();
  const revealTransition = { duration: reducedMotion ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <section id="finder" className="bg-cream">
      <Container className="py-16 md:py-20">
        <Reveal className="mb-8 max-w-lg">
          <h2 className="font-warm-display font-bold text-2xl md:text-3xl text-charcoal">
            Which driving lesson is right for me?
          </h2>
          <p className="mt-2 text-sm text-charcoal/55">
            Choose what describes you right now — no commitment, just a
            starting point.
          </p>
        </Reveal>

        <Reveal delay={0.06} className="flex flex-wrap gap-3">
          {options.map((o, i) => {
            const selected = active === i;
            return (
              <button
                key={o.slug}
                type="button"
                onClick={() => setActive(selected ? null : i)}
                aria-pressed={selected}
                className={`rounded-full px-5 py-3 text-left font-warm-display text-sm font-semibold transition-colors ${
                  selected
                    ? "bg-green text-cream"
                    : "bg-cream-soft text-charcoal/75 hover:bg-sky/30"
                }`}
              >
                {o.label}
              </button>
            );
          })}
        </Reveal>

        <AnimatePresence mode="wait">
          {matched ? (
            <motion.div
              key={matched.slug}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={revealTransition}
              className="overflow-hidden"
            >
              <div className="mt-6 rounded-[1.75rem] bg-cream-soft p-7 md:p-8">
                <p className="font-warm-display text-xs font-semibold uppercase tracking-wide text-green-deep">
                  Sounds like
                </p>
                <p className="mt-2 font-warm-display font-bold text-2xl text-charcoal">
                  {matched.name}
                </p>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-charcoal/65">
                  {matched.summary}
                </p>
                <p className="mt-3 text-xs font-warm-display font-semibold text-charcoal/50">
                  Best for: {matched.forWho}
                </p>
                <div className="mt-5">
                  <Button href="/book-a-lesson" variant="warm-primary" className="text-[0.85rem]">
                    Enquire about this lesson
                  </Button>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </Container>
    </section>
  );
}

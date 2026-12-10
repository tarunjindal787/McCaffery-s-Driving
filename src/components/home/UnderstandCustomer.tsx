"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import ParallaxImage from "@/components/ParallaxImage";
import { images } from "@/lib/images";

const stages = [
  {
    prompt: "First time driving?",
    reassurance:
      "That's completely normal. Everyone starts here, and lessons go at your pace from the very first one.",
    localNote: "Practice begins on quiet residential streets around Emu Plains, well away from traffic.",
    actionLabel: "Explore Driving Lessons",
    actionHref: "/driving-lessons",
  },
  {
    prompt: "Worried about making mistakes?",
    reassurance:
      "Mistakes are part of learning to drive, not a sign you're behind. We talk through what happened and keep going.",
    localNote: "Confidence builds gradually on familiar local roads before anything busier.",
    actionLabel: "Try the Drive Ready confidence check",
    actionHref: "/drive-ready",
  },
  {
    prompt: "Getting ready for your test?",
    reassurance:
      "A little nervous energy before test day is normal. Focused practice helps it feel manageable.",
    localNote: "Mock assessments, common fail points and route-specific practice in the weeks before you sit it.",
    actionLabel: "Book a Driving Lesson",
    actionHref: "/book-a-lesson",
  },
];

const firstTenMinutes = [
  "Adjust seat, mirrors and steering comfortably",
  "Learn smooth braking and steering at low speed",
  "Drive a calm, low-traffic street at your own pace",
];

export default function UnderstandCustomer() {
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();
  const stage = stages[active];

  return (
    <section className="bg-cream">
      <Container className="grid gap-12 py-20 md:py-28 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16">
        <Reveal className="relative h-72 md:h-[26rem] lg:h-[30rem] rounded-[2rem] overflow-hidden">
          <ParallaxImage
            src={images.instructorTestPrep.src}
            alt={images.instructorTestPrep.alt}
            className="h-full w-full"
            strength={24}
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
        </Reveal>

        <div>
          <Reveal>
            <h2 className="font-warm-display font-bold text-3xl md:text-4xl lg:text-[2.75rem] leading-[1.1] text-charcoal max-w-md">
              A little nervous about driving? You&rsquo;re not alone.
            </h2>
            <p className="mt-3 text-sm text-charcoal/50">
              Tap what feels true for you.
            </p>
          </Reveal>

          <Reveal delay={0.06} className="mt-7 flex flex-wrap gap-2">
            {stages.map((s, i) => {
              const selected = active === i;
              return (
                <button
                  key={s.prompt}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={selected}
                  className={`rounded-full px-4 py-2.5 text-left font-warm-display text-sm font-semibold transition-colors ${
                    selected
                      ? "bg-charcoal text-cream"
                      : "bg-cream-soft text-charcoal/70 hover:bg-cream-soft/70 hover:text-charcoal"
                  }`}
                >
                  {s.prompt}
                </button>
              );
            })}
          </Reveal>

          <AnimatePresence mode="wait">
            <motion.div
              key={stage.prompt}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: reducedMotion ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="mt-6 rounded-2xl bg-cream-soft p-6">
                <p className="text-sm leading-relaxed text-charcoal/75">{stage.reassurance}</p>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/60">{stage.localNote}</p>
                <a
                  href={stage.actionHref}
                  className="mt-4 inline-flex items-center gap-1.5 font-warm-display text-sm font-semibold text-green-deep"
                >
                  {stage.actionLabel}
                  <ArrowRight size={14} strokeWidth={2.5} />
                </a>
              </div>

              <div className="mt-5 rounded-2xl border border-line-on-cream p-5">
                <p className="font-warm-display text-xs font-semibold uppercase tracking-wide text-charcoal/45">
                  Your first 10 minutes
                </p>
                <ol className="mt-3 grid gap-3 sm:grid-cols-3">
                  {firstTenMinutes.map((step, i) => (
                    <li key={step} className="flex gap-2.5">
                      <span className="flex-none font-warm-display text-xs font-bold text-green-deep">
                        0{i + 1}
                      </span>
                      <span className="text-xs leading-relaxed text-charcoal/65">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}

"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import ParallaxImage from "@/components/ParallaxImage";
import { Button } from "@/components/Button";
import { images } from "@/lib/images";
import { lessonServices } from "@/lib/business";

const blocks = [
  {
    chip: "bg-sky",
    prompt: "First time driving?",
    detail: "We'll help you get comfortable with the basics.",
    slug: "beginner-driving-lessons",
  },
  {
    chip: "bg-sunshine",
    prompt: "Worried about making mistakes?",
    detail: "That's part of learning. Take it one step at a time.",
    slug: "confidence-building-lessons",
  },
  {
    chip: "bg-green/70",
    prompt: "Getting ready for your test?",
    detail: "Practise the skills that help you feel prepared.",
    slug: "driving-test-preparation",
  },
];

export default function UnderstandCustomer() {
  const [active, setActive] = useState<number | null>(null);
  const matched = active !== null ? lessonServices.find((l) => l.slug === blocks[active].slug) : null;
  const reducedMotion = useReducedMotion();
  const revealTransition = { duration: reducedMotion ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <section className="bg-cream">
      <Container className="grid gap-12 py-20 md:py-28 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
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
            <p className="mt-3 font-warm-display text-sm font-semibold text-charcoal/45">
              Tap what feels true for you — find your starting point.
            </p>
          </Reveal>

          <div className="mt-8 space-y-3 border-t border-line-on-cream pt-8">
            {blocks.map((b, i) => {
              const selected = active === i;
              return (
                <Reveal key={b.prompt} delay={i * 0.07}>
                  <button
                    type="button"
                    onClick={() => setActive(selected ? null : i)}
                    aria-pressed={selected}
                    className={`flex w-full items-start gap-4 rounded-2xl p-3 text-left transition-colors ${
                      selected ? "bg-cream-soft" : "hover:bg-cream-soft/60"
                    }`}
                  >
                    <span
                      className={`mt-1.5 h-2.5 w-2.5 flex-none rounded-full ${b.chip}`}
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block font-warm-display font-bold text-2xl text-charcoal">
                        {b.prompt}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-charcoal/65">
                        {b.detail}
                      </span>
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>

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
                <div className="mt-6 rounded-2xl bg-green/10 p-6">
                  <p className="font-warm-display text-xs font-semibold uppercase tracking-wide text-green-deep">
                    A good place to start
                  </p>
                  <p className="mt-2 font-warm-display font-bold text-xl text-charcoal">
                    {matched.name}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-charcoal/65 max-w-md">
                    {matched.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Button href="/driving-lessons" variant="warm-outline" className="text-[0.8rem] px-5 py-2.5">
                      See this lesson
                    </Button>
                    <Button href="/book-a-lesson" variant="warm-primary" className="text-[0.8rem] px-5 py-2.5">
                      Enquire now
                    </Button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <Reveal delay={0.25} className="mt-7">
                <p className="font-warm-display font-semibold text-green-deep">
                  No pressure. No judgement. Just friendly guidance.
                </p>
              </Reveal>
            )}
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}

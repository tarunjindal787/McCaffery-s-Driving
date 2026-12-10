"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Hand, Compass, Route, PartyPopper, Check } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/Button";

const steps = [
  {
    step: "01",
    icon: Hand,
    tint: "bg-sky/60",
    ring: "ring-sky",
    stage: "Start Here",
    title: "Say hello",
    detail: "Tell us where you're starting.",
    features: [
      "Friendly, nervous-driver-first onboarding",
      "Lessons matched to where you're actually at",
      "Optional pre-lesson prep with Drive Ready",
    ],
    focus:
      "No road yet, just an honest chat about where you're at and what you want from lessons.",
  },
  {
    step: "02",
    icon: Compass,
    tint: "bg-sunshine/60",
    ring: "ring-sunshine",
    stage: "Quiet Streets",
    title: "Get comfortable",
    detail: "Begin with the basics.",
    features: [
      "Seat, mirrors and steering set up properly",
      "Smooth braking and steering practice",
      "Quiet, low-traffic streets around Emu Plains",
    ],
    focus: "Quiet residential streets around Emu Plains, at a pace that suits you.",
  },
  {
    step: "03",
    icon: Route,
    tint: "bg-green/35",
    ring: "ring-green",
    stage: "Busier Roads",
    title: "Build your skills",
    detail: "Practise everyday driving situations.",
    features: [
      "Roundabouts, intersections and lane changes",
      "Parking practice in real car parks and streets",
      "Hillier roads and bends around the Lower Mountains",
    ],
    focus:
      "Penrith's multi-lane roads and roundabouts, plus hillier Lower Mountains roads once you're ready.",
  },
  {
    step: "04",
    icon: PartyPopper,
    tint: "bg-green-deep/70",
    ring: "ring-green-deep",
    stage: "Solo & Test Ready",
    title: "Celebrate progress",
    detail: "Become more confident behind the wheel.",
    features: [
      "Mock assessments with honest feedback",
      "A focus on common fail points",
      "Steady confidence toward test day or your first solo drive",
    ],
    focus:
      "Wherever your test or everyday driving takes you, with the confidence to handle it calmly.",
  },
];

export default function HowItWorks() {
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();
  const current = steps[active];

  return (
    <section className="bg-cream">
      <Container className="py-20 md:py-28">
        <Reveal className="mb-10 max-w-xl">
          <h2 className="font-warm-display font-bold text-3xl md:text-4xl lg:text-[2.75rem] leading-[1.1] text-charcoal">
            From your first lesson to feeling at home on the road.
          </h2>
        </Reveal>

        {/* Route & Confidence Meter */}
        <Reveal delay={0.05} className="mb-12">
          <div className="flex items-center gap-1.5 sm:gap-2">
            {steps.map((s, i) => (
              <div key={s.step} className="flex flex-1 items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                  aria-label={`Show ${s.stage}`}
                  className={`h-2.5 flex-1 rounded-full transition-colors ${
                    i <= active ? "bg-green" : "bg-charcoal/10"
                  }`}
                />
              </div>
            ))}
          </div>
          <div className="mt-2.5 hidden sm:flex justify-between">
            {steps.map((s, i) => (
              <button
                key={s.step}
                type="button"
                onClick={() => setActive(i)}
                className={`font-warm-display text-xs font-semibold transition-colors ${
                  i === active ? "text-green-deep" : "text-charcoal/40 hover:text-charcoal/60"
                }`}
              >
                {s.stage}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Step cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => {
            const selected = active === i;
            return (
              <Reveal key={s.step} delay={0.08 + i * 0.05}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={selected}
                  className={`group w-full rounded-[1.5rem] border bg-cream p-6 text-left transition-all ${
                    selected
                      ? `border-transparent shadow-[0_18px_40px_-20px_rgba(48,54,48,0.35)] ring-2 ${s.ring}`
                      : "border-line-on-cream hover:border-charcoal/20 hover:shadow-[0_14px_30px_-22px_rgba(48,54,48,0.3)]"
                  }`}
                >
                  <div className={`flex h-14 w-14 items-center justify-center rounded-full ${s.tint} text-charcoal`}>
                    <s.icon size={22} strokeWidth={1.75} />
                  </div>
                  <p className="mt-5 font-warm-display text-xs font-semibold tracking-wide text-charcoal/40">
                    {s.step}
                  </p>
                  <p className="mt-1 font-warm-display font-bold text-xl text-charcoal">{s.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-charcoal/60">{s.detail}</p>

                  <ul className="mt-4 space-y-2 border-t border-line-on-cream pt-4">
                    {s.features.map((f) => (
                      <li key={f} className="flex gap-2 text-xs leading-relaxed text-charcoal/65">
                        <Check size={13} strokeWidth={2.5} className="mt-0.5 flex-none text-green-deep" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Current Focus preview */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.step}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: reducedMotion ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 rounded-2xl bg-cream-soft p-6 md:p-7"
          >
            <p className="font-warm-display text-xs font-semibold uppercase tracking-wide text-green-deep">
              Current focus: {current.stage}
            </p>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-charcoal/70">{current.focus}</p>
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button href="/book-a-lesson" variant="warm-primary">
            Book a Lesson
          </Button>
          <Button href="/drive-ready" variant="warm-outline">
            Explore Drive Ready
          </Button>
        </div>
      </Container>
    </section>
  );
}

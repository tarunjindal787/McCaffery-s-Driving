"use client";

import { useState } from "react";
import { useReducedMotion } from "motion/react";
import { Compass, ClipboardCheck, KeyRound } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";

const stages = [
  {
    label: "Day 1",
    title: "Quiet Streets",
    icon: Compass,
    tint: "bg-sky",
    soft: "bg-sky/20",
    ring: "ring-sky",
    glow: "#B9D9E8",
    detail:
      "Just the basics: controls, observation and low-traffic streets around Emu Plains while you get comfortable.",
  },
  {
    label: "Test Day",
    title: "Calm & Ready",
    icon: ClipboardCheck,
    tint: "bg-sunshine",
    soft: "bg-sunshine/25",
    ring: "ring-sunshine",
    glow: "#F4D77C",
    detail:
      "Mock runs, honest feedback and one last confidence check before you sit your test.",
  },
  {
    label: "Licence in Hand",
    title: "First Solo Drive",
    icon: KeyRound,
    tint: "bg-green",
    soft: "bg-green/15",
    ring: "ring-green",
    glow: "#668C63",
    detail:
      "The moment it's just you, the car and the open road. Every lesson before this was leading here.",
  },
] as const;

export default function LicenceMilestone() {
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();

  return (
    <section className="bg-cream border-t border-line-on-cream">
      <Container className="py-16 md:py-20">
        <Reveal className="mb-10 max-w-lg">
          <p className="font-warm-display text-xs font-semibold tracking-[0.1em] text-green-deep uppercase">
            Your licence milestones
          </p>
          <h2 className="mt-2 font-warm-display font-bold text-2xl md:text-3xl text-charcoal">
            See where every lesson is leading.
          </h2>
        </Reveal>

        <Reveal delay={0.08} className="relative">
          {/* Connecting road-line — desktop only, purely decorative */}
          <div
            className="pointer-events-none absolute left-[16.5%] right-[16.5%] top-7 hidden h-0.5 lg:block"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to right, var(--line-on-cream) 0 10px, transparent 10px 20px)",
            }}
            aria-hidden="true"
          />

          <div className="grid gap-5 sm:grid-cols-3">
            {stages.map((s, i) => {
              const selected = active === i;
              return (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={selected}
                  className={`group relative overflow-hidden rounded-[1.75rem] p-6 text-left transition-all duration-300 ${
                    selected
                      ? `${s.soft} ring-2 ${s.ring} shadow-[0_18px_40px_-20px_rgba(48,54,48,0.35)] sm:-translate-y-1.5`
                      : "bg-cream-soft hover:bg-cream-soft/70"
                  }`}
                >
                  <div
                    className={`pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full blur-2xl transition-opacity duration-300 ${
                      selected ? "opacity-30" : "opacity-0"
                    }`}
                    style={{ background: s.glow }}
                    aria-hidden="true"
                  />

                  <div className="relative flex items-center justify-between">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-full text-charcoal transition-transform duration-300 ${s.tint} ${
                        selected ? "scale-110" : ""
                      }`}
                    >
                      <s.icon size={20} strokeWidth={1.75} />
                    </span>
                    <span className="font-warm-display text-xs font-bold text-charcoal/35">0{i + 1}</span>
                  </div>

                  <p className="relative mt-5 font-warm-display text-xs font-semibold uppercase tracking-wide text-charcoal/45">
                    {s.label}
                  </p>
                  <p className="relative mt-1 font-warm-display font-bold text-xl text-charcoal">{s.title}</p>
                  <p className="relative mt-2 text-sm leading-relaxed text-charcoal/65">{s.detail}</p>

                  {selected ? (
                    <span
                      className={`relative mt-4 inline-flex items-center gap-1.5 rounded-full ${s.tint} px-3 py-1 font-warm-display text-[0.7rem] font-bold text-charcoal ${
                        reducedMotion ? "" : "animate-pulse"
                      }`}
                    >
                      You are here
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

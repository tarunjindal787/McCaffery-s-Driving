import { type LucideIcon } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";

export type JourneyStep = {
  icon: LucideIcon;
  tint: string;
  title: string;
  detail: string;
};

export default function JourneySteps({
  heading,
  steps,
  tone = "light",
}: {
  heading: string;
  steps: JourneyStep[];
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <section className={dark ? "bg-charcoal" : "bg-cream"}>
      <Container className="py-20 md:py-24">
        <Reveal className="mb-14 max-w-xl">
          <h2 className={`font-warm-display font-bold text-3xl md:text-4xl leading-[1.1] ${dark ? "text-cream" : "text-charcoal"}`}>
            {heading}
          </h2>
        </Reveal>

        <div className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div
            className="pointer-events-none absolute left-0 right-0 top-7 hidden h-px lg:block"
            style={{
              backgroundImage: `repeating-linear-gradient(to right, ${
                dark ? "var(--line-on-charcoal)" : "var(--line-on-cream)"
              } 0 8px, transparent 8px 16px)`,
            }}
            aria-hidden="true"
          />
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.07} className="relative">
              <div className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full ${s.tint}`}>
                <s.icon size={21} strokeWidth={1.75} />
              </div>
              <p className={`mt-4 font-warm-display font-bold text-xl ${dark ? "text-cream" : "text-charcoal"}`}>{s.title}</p>
              <p className={`mt-1 text-sm leading-relaxed max-w-[14rem] ${dark ? "text-cream/60" : "text-charcoal/60"}`}>{s.detail}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

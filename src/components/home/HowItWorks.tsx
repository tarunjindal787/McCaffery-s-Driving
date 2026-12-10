import { Hand, Compass, Route, PartyPopper } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";

const steps = [
  {
    step: "01",
    icon: Hand,
    tint: "bg-sky/60 text-charcoal",
    title: "Say hello",
    detail: "Tell us where you're starting.",
  },
  {
    step: "02",
    icon: Compass,
    tint: "bg-sunshine/60 text-charcoal",
    title: "Get comfortable",
    detail: "Begin with the basics.",
  },
  {
    step: "03",
    icon: Route,
    tint: "bg-green/25 text-charcoal",
    title: "Build your skills",
    detail: "Practise everyday driving situations.",
  },
  {
    step: "04",
    icon: PartyPopper,
    tint: "bg-sky/60 text-charcoal",
    title: "Celebrate progress",
    detail: "Become more confident behind the wheel.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-cream">
      <Container className="py-20 md:py-28">
        <Reveal className="mb-16 max-w-xl">
          <h2 className="font-warm-display font-bold text-3xl md:text-4xl lg:text-[2.75rem] leading-[1.1] text-charcoal">
            From your first lesson to feeling at home on the road.
          </h2>
        </Reveal>

        <div className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div
            className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px lg:block"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to right, var(--line-on-cream) 0 8px, transparent 8px 16px)",
            }}
            aria-hidden="true"
          />
          {steps.map((s, i) => (
            <Reveal key={s.step} delay={i * 0.07} className="relative">
              <div
                className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-full ${s.tint}`}
              >
                <s.icon size={24} strokeWidth={1.75} />
              </div>
              <p className="mt-5 font-warm-display text-xs font-semibold tracking-wide text-charcoal/40">
                {s.step}
              </p>
              <p className="mt-1 font-warm-display font-bold text-2xl text-charcoal">
                {s.title}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-charcoal/60 max-w-[14rem]">
                {s.detail}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

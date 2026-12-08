import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const steps = [
  {
    step: "01",
    title: "Find your starting point",
    detail: "Take the Drive Ready confidence check, or just tell us honestly.",
  },
  {
    step: "02",
    title: "Your first lesson",
    detail: "Low-pressure, in the streets you already know.",
  },
  {
    step: "03",
    title: "Build real skills",
    detail: "Roundabouts, intersections, parking — one at a time, properly.",
  },
  {
    step: "04",
    title: "Get test-ready",
    detail: "Mock runs and honest feedback before the real thing.",
  },
  {
    step: "05",
    title: "Drive with confidence",
    detail: "Licensed, or just comfortable behind the wheel again.",
  },
];

export default function LearningJourney() {
  return (
    <section className="bg-paper border-t border-line-on-light">
      <Container className="py-24">
        <SectionHeading
          title="From first lesson to confident driver."
          tone="light"
        />

        <div className="mt-16 border-t border-line-on-light">
          {steps.map((s, i) => (
            <Reveal key={s.step} delay={i * 0.05}>
              <div
                className={`grid gap-3 border-b border-line-on-light py-8 md:grid-cols-[100px_1fr_1.2fr] md:items-baseline md:gap-10 ${
                  i === 0 ? "md:py-10" : ""
                }`}
              >
                <span className="font-display font-extrabold text-2xl text-lime-deep">
                  {s.step}
                </span>
                <p
                  className={`font-display font-bold text-navy ${i === 0 ? "text-3xl" : "text-xl"}`}
                >
                  {s.title}
                </p>
                <p className="text-sm leading-relaxed text-navy/55 max-w-sm">
                  {s.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/Button";

const scenarios = [
  {
    label: "Roundabouts",
    icon: (
      <svg viewBox="0 0 48 48" className="h-7 w-7">
        <circle cx="24" cy="24" r="14" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path d="M24 10 A14 14 0 0 1 36 17" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M34 13 L36 17 L31 18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Intersections",
    icon: (
      <svg viewBox="0 0 48 48" className="h-7 w-7">
        <path d="M24 4 V44 M4 24 H44" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="24" cy="24" r="4" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "Lane changes",
    icon: (
      <svg viewBox="0 0 48 48" className="h-7 w-7">
        <path d="M14 6 V42 M34 6 V42" stroke="currentColor" strokeWidth="2.5" strokeDasharray="5 5" />
        <path d="M14 30 L30 16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M24 16 H30 V22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
  {
    label: "Parallel parking",
    icon: (
      <svg viewBox="0 0 48 48" className="h-7 w-7">
        <rect x="6" y="18" width="10" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <rect x="32" y="18" width="10" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <rect x="16" y="14" width="16" height="10" rx="2" fill="currentColor" opacity="0.25" stroke="currentColor" strokeWidth="2.5" />
      </svg>
    ),
  },
  {
    label: "Road signs",
    icon: (
      <svg viewBox="0 0 48 48" className="h-7 w-7">
        <path d="M24 6 L42 38 H6 Z" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M24 20 V28 M24 32 V32.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function DriveReadyTeaser() {
  return (
    <section className="relative overflow-hidden bg-charcoal">
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-[480px] w-[480px] rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, #b9d9e8, transparent 70%)" }}
      />
      <Container className="relative py-20 md:py-24">
        <Reveal>
          <p className="font-warm-display font-semibold text-sunshine">
            Meet Drive Ready
          </p>
          <h2 className="mt-3 font-warm-display font-bold text-3xl md:text-4xl lg:text-[2.75rem] leading-[1.1] text-cream max-w-xl">
            Get a little more comfortable before you even start.
          </h2>
          <p className="mt-5 max-w-lg text-base md:text-lg leading-relaxed text-cream/65">
            A friendly, interactive way to walk through the everyday driving
            moments learners ask about most &mdash; at your own pace, before
            you ever speak to an instructor.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 border-t border-line-on-charcoal pt-8">
          <div className="flex flex-wrap gap-x-8 gap-y-6">
            {scenarios.map((s) => (
              <div key={s.label} className="flex items-center gap-3">
                <span className="text-sky">{s.icon}</span>
                <span className="font-warm-display text-base font-semibold text-cream">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.16} className="mt-10">
          <Button href="/drive-ready" variant="warm-primary">
            Explore Drive Ready
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}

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
    <section className="relative overflow-hidden bg-graphite">
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #c6ff3d, transparent 70%)" }}
      />
      <Container className="relative py-24">
        <Reveal>
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-[1.02] text-paper max-w-2xl">
            Meet McCaffery&rsquo;s{" "}
            <span className="text-lime">Drive Ready.</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-paper/65">
            Step through real driving scenarios in an interactive 3D
            experience, take a two-minute confidence check, and get a
            personalised lesson pathway &mdash; before you ever speak to an
            instructor.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 border-t border-line-on-dark pt-10">
          <div className="flex flex-wrap gap-x-10 gap-y-8">
            {scenarios.map((s) => (
              <div key={s.label} className="flex items-center gap-3">
                <span className="text-lime">{s.icon}</span>
                <span className="font-display text-base font-semibold text-paper">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.16} className="mt-12">
          <Button href="/drive-ready" variant="primary">
            Enter Drive Ready
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}

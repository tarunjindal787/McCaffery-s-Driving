import type { Metadata } from "next";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import FinalCta from "@/components/FinalCta";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "McCaffery's Driving School — local driving lessons across Emu Plains, Penrith and the Lower Mountains, NSW.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy-deep pt-20 pb-16 md:pt-28">
        <Container>
          <Reveal>
            <h1 className="font-display font-extrabold text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.98] text-paper max-w-2xl">
              Teaching confidence, not just technique.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/65 italic">
              [Placeholder — McCaffery&rsquo;s own story, how the school
              started and why, goes here once confirmed by the owner.]
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-paper">
        <Container className="py-24 grid gap-16 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display font-bold text-3xl text-navy">
              Our teaching philosophy
            </h2>
            <p className="mt-5 text-base leading-relaxed text-navy/65">
              Every learner arrives with a different starting point &mdash;
              some have never touched a wheel, others are rebuilding
              confidence after years away from driving. Lessons are shaped
              around the person in the seat, not a fixed syllabus everyone is
              pushed through at the same pace.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display font-bold text-3xl text-navy">
              Commitment to confidence
            </h2>
            <p className="mt-5 text-base leading-relaxed text-navy/65">
              A licence is the outcome, but confidence behind the wheel is
              the actual goal. That means slowing down for nervous drivers,
              being honest about what still needs work, and never rushing
              someone past a skill they haven&rsquo;t actually got yet.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-navy-deep">
        <Container className="py-24">
          <Reveal className="max-w-2xl">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-paper">
              Part of the local community.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-paper/65">
              Based at 27 Annett Street in Emu Plains, lessons run across
              streets and roads that are actually familiar &mdash; Emu
              Plains, Penrith and the Lower Mountains &mdash; not a generic
              test route memorised from a manual.
            </p>
          </Reveal>

          <div className="mt-14 border-t border-line-on-dark pt-10">
            <p className="text-sm uppercase tracking-wide text-metal font-semibold mb-4">
              Instructor &amp; vehicle photography
            </p>
            <div className="rounded-2xl border border-dashed border-paper/20 p-10 text-center text-sm text-paper/40">
              [Placeholder — real photos of the instructor(s) and vehicle go
              here once supplied.]
            </div>
          </div>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}

import type { Metadata } from "next";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import FinalCta from "@/components/FinalCta";
import ParallaxImage from "@/components/ParallaxImage";
import { images } from "@/lib/images";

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
        <Container className="py-20 grid gap-16 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display font-bold text-3xl text-navy">
              Our teaching philosophy
            </h2>
            <p className="mt-5 text-base leading-relaxed text-navy/65">
              Every learner starts somewhere different. Lessons follow the
              person in the seat, not a fixed syllabus everyone moves
              through at the same pace.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display font-bold text-3xl text-navy">
              Commitment to confidence
            </h2>
            <p className="mt-5 text-base leading-relaxed text-navy/65">
              A licence is the outcome. Confidence behind the wheel is the
              actual goal &mdash; never rushed past a skill you haven&rsquo;t
              really got yet.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-navy-deep">
        <Container className="py-20 grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-paper">
              Part of the local community.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-paper/65">
              Based at 27 Annett Street in Emu Plains &mdash; lessons run on
              streets that are actually familiar, not a test route memorised
              from a manual.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="h-72 md:h-96 rounded-3xl overflow-hidden">
            <ParallaxImage
              src={images.forestDrivePOV.src}
              alt={images.forestDrivePOV.alt}
              className="h-full w-full"
              strength={30}
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </Reveal>
        </Container>

        <Container className="pb-20">
          <div className="border-t border-line-on-dark pt-10">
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

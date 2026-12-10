import type { Metadata } from "next";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/Button";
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
      <section className="relative overflow-hidden bg-cream">
        <div className="pointer-events-none absolute right-0 -top-16 h-72 w-72 rounded-full bg-sky/40 blur-3xl" aria-hidden="true" />
        <Container className="relative grid gap-12 pt-16 pb-16 md:pt-24 md:pb-20 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <Reveal>
            <h1 className="font-warm-display font-bold text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.1] text-charcoal max-w-lg">
              Good people. Patient teaching.{" "}
              <span className="text-green">More confident drivers.</span>
            </h1>
            <p className="mt-6 max-w-md text-base md:text-lg leading-relaxed text-charcoal/70">
              Learning to drive is about more than passing a test. It&rsquo;s
              about feeling comfortable, capable and ready for the road.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="relative h-64 md:h-80 lg:h-[26rem] rounded-[2rem] overflow-hidden">
            <ParallaxImage
              src={images.joyfulDrive.src}
              alt={images.joyfulDrive.alt}
              className="h-full w-full"
              priority
              strength={22}
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </Reveal>
        </Container>
      </section>

      {/* Meet the people behind the lessons */}
      <section className="bg-cream-soft">
        <Container className="py-20 md:py-24 grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal className="relative h-72 md:h-96 rounded-[2rem] overflow-hidden">
            <ParallaxImage
              src={images.instructorTestPrep.src}
              alt={images.instructorTestPrep.alt}
              className="h-full w-full"
              strength={22}
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-warm-display font-bold text-3xl md:text-4xl text-charcoal max-w-md">
              Meet the people behind the lessons.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-charcoal/65">
              Every lesson here is one-on-one, led by someone who&rsquo;d
              rather you actually understood a roundabout than just
              memorised your way past one. The goal is a friendly, relaxed
              car — not a classroom on wheels.
            </p>
            <div className="mt-7 rounded-2xl border border-dashed border-charcoal/20 p-6 text-sm text-charcoal/50">
              Real instructor &amp; vehicle photos go here once supplied —
              this section is built to drop them straight in.
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Our approach */}
      <section className="bg-cream">
        <Container className="py-20 md:py-24">
          <Reveal className="mb-16 max-w-xl">
            <h2 className="font-warm-display font-bold text-3xl md:text-4xl leading-[1.1] text-charcoal">
              Everyone learns differently. We understand that.
            </h2>
          </Reveal>

          <div className="space-y-px overflow-hidden rounded-[1.75rem] bg-line-on-cream">
            <Principle
              tint="bg-sky/35"
              mark="bg-sky"
              title="Patience over pressure"
              detail="Learn without feeling rushed."
              align="left"
            />
            <Principle
              tint="bg-sunshine/30"
              mark="bg-sunshine"
              title="Progress over perfection"
              detail="Every lesson is an opportunity to improve."
              align="right"
            />
            <Principle
              tint="bg-green/15"
              mark="bg-green"
              title="Confidence over rushing"
              detail="Build skills at a pace that feels comfortable."
              align="left"
            />
          </div>
        </Container>
      </section>

      {/* Warm photo collage */}
      <section className="bg-cream-soft">
        <Container className="py-20 md:py-24">
          <Reveal className="mb-10 max-w-lg">
            <h2 className="font-warm-display font-bold text-2xl md:text-3xl text-charcoal">
              What a comfortable lesson looks like.
            </h2>
          </Reveal>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {[
              { img: images.lessonInProgress, cls: "" },
              { img: images.localMarket, cls: "md:mt-10" },
              { img: images.handsOnWheel, cls: "col-span-2 md:col-span-1" },
            ].map(({ img, cls }, i) => (
              <Reveal
                key={img.alt}
                delay={i * 0.06}
                className={`relative h-44 md:h-64 rounded-2xl overflow-hidden ${cls}`}
              >
                <ParallaxImage src={img.src} alt={img.alt} className="h-full w-full" strength={14} sizes="33vw" />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Why the right learning environment matters */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <ParallaxImage
            src={images.treeLinedRoad.src}
            alt={images.treeLinedRoad.alt}
            className="h-full w-full"
            strength={18}
            sizes="100vw"
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(180deg, rgba(48,54,48,0.1) 0%, rgba(48,54,48,0.6) 100%)" }}
          />
        </div>
        <Container className="relative py-24 md:py-32">
          <Reveal className="max-w-lg">
            <h2 className="font-warm-display font-bold text-2xl md:text-3xl text-cream">
              Why the right learning environment matters.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-cream/80">
              A friendly, unhurried environment is what actually lets
              someone relax enough to learn — so lessons here are built
              around feeling supported first, with the skills following
              naturally once the nerves settle.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Closing CTA */}
      <section className="bg-cream-soft">
        <Container className="py-20 md:py-24 text-center">
          <Reveal>
            <h2 className="font-warm-display font-bold text-3xl md:text-4xl text-charcoal max-w-xl mx-auto">
              Let&rsquo;s make your driving journey a good one.
            </h2>
            <div className="mt-8">
              <Button href="/book-a-lesson" variant="warm-primary">
                Book a Driving Lesson
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

function Principle({
  tint,
  mark,
  title,
  detail,
  align,
}: {
  tint: string;
  mark: string;
  title: string;
  detail: string;
  align: "left" | "right";
}) {
  return (
    <div className={`${tint} px-8 py-10 md:px-12 md:py-12`}>
      <div className={`flex items-center gap-4 ${align === "right" ? "md:flex-row-reverse md:text-right" : ""}`}>
        <span className={`h-3 w-3 flex-none rounded-full ${mark}`} aria-hidden="true" />
        <div>
          <p className="font-warm-display font-bold text-2xl md:text-3xl text-charcoal">{title}</p>
          <p className="mt-1.5 text-sm md:text-base text-charcoal/65">{detail}</p>
        </div>
      </div>
    </div>
  );
}

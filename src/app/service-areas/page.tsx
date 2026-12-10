import type { Metadata } from "next";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/Button";
import ParallaxImage from "@/components/ParallaxImage";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Service Areas",
  description:
    "Driving lessons across Emu Plains, Penrith and the Lower Mountains, NSW.",
};

const areas = [
  { id: "emu-plains", name: "Emu Plains" },
  { id: "penrith", name: "Penrith" },
  { id: "lower-mountains", name: "Lower Mountains" },
];

export default function ServiceAreasPage() {
  return (
    <>
      {/* Hero — full-bleed landscape photo */}
      <section className="relative h-[52vh] md:h-[64vh] overflow-hidden">
        <ParallaxImage
          src={images.countryRoadSunset.src}
          alt={images.countryRoadSunset.alt}
          className="absolute inset-0 h-full w-full"
          priority
          strength={24}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(48,54,48,0.45) 0%, rgba(48,54,48,0.6) 100%)" }}
        />
        <Container className="relative flex h-full flex-col justify-end pb-12">
          <Reveal>
            <h1 className="font-warm-display font-bold text-[clamp(1.9rem,4.4vw,3.25rem)] leading-[1.1] text-cream max-w-xl">
              Your neighbourhood. Your roads. Your driving journey.
            </h1>
            <p className="mt-5 max-w-lg text-base md:text-lg leading-relaxed text-cream/80">
              Learn with a local driving school familiar with the roads
              around Emu Plains, Penrith and the Lower Mountains.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {areas.map((a) => (
                <a
                  key={a.id}
                  href={`#${a.id}`}
                  className="rounded-full border border-cream/40 px-4 py-2 font-warm-display text-sm font-semibold text-cream hover:bg-cream hover:text-charcoal transition-colors"
                >
                  {a.name}
                </a>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Emu Plains — full-bleed, text overlay */}
      <section id="emu-plains" className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <ParallaxImage
          src={images.gumTreeDirtRoad.src}
          alt={images.gumTreeDirtRoad.alt}
          className="absolute inset-0 h-full w-full"
          strength={24}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(0deg, rgba(48,54,48,0.6) 0%, rgba(48,54,48,0.05) 55%, transparent 80%)" }}
        />
        <Container className="relative flex h-full flex-col justify-end pb-14">
          <Reveal>
            <p className="font-warm-display text-sm font-semibold text-sunshine">Home base</p>
            <h2 className="mt-2 font-warm-display font-bold text-3xl md:text-4xl text-cream max-w-md">
              Emu Plains
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-cream/80">
              We&rsquo;re based right here on Annett Street, so lessons
              often start and finish close to home on familiar, quieter
              streets.
            </p>
            <div className="mt-6">
              <Button href="/contact" variant="warm-outline-on-photo">
                Enquire about Emu Plains lessons
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Penrith — split row */}
      <section id="penrith" className="bg-cream">
        <Container className="py-20 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <Reveal>
              <h2 className="font-warm-display font-bold text-3xl md:text-4xl text-charcoal">Penrith</h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-charcoal/65">
                Busier roads, multi-lane stretches and roundabouts once
                you&rsquo;re ready to build beyond the basics.
              </p>
              <div className="mt-7">
                <Button href="/contact" variant="warm-primary">
                  Enquire about Penrith lessons
                </Button>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="relative h-64 md:h-80 rounded-[2rem] overflow-hidden">
              <ParallaxImage
                src={images.treeLinedRoad.src}
                alt={images.treeLinedRoad.alt}
                className="h-full w-full"
                strength={20}
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Lower Mountains — tall portrait panel */}
      <section id="lower-mountains" className="bg-charcoal">
        <Container className="py-20 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <Reveal className="relative h-72 md:h-[32rem] rounded-[2rem] overflow-hidden">
              <ParallaxImage
                src={images.blueMountainsLookout.src}
                alt={images.blueMountainsLookout.alt}
                className="h-full w-full"
                strength={26}
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-warm-display font-bold text-3xl md:text-4xl text-cream">Lower Mountains</h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-cream/65">
                Hillier roads and tighter bends for learners ready to build
                on flat-road confidence, including the kind of elevation
                changes a licence test can include.
              </p>
              <div className="mt-7">
                <Button href="/contact" variant="warm-outline-on-photo">
                  Enquire about Lower Mountains lessons
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Local learning collage */}
      <section className="bg-cream">
        <Container className="py-20 md:py-24">
          <Reveal className="mb-12 max-w-xl">
            <h2 className="font-warm-display font-bold text-3xl md:text-4xl leading-[1.1] text-charcoal">
              Get comfortable on the roads around you.
            </h2>
          </Reveal>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {[
              images.roundaboutAerial,
              images.suburbAerial,
              images.forestDrivePOV,
              images.countryRoadSunset,
              images.handsOnWheel,
              images.joyfulDrive,
            ].map(
              (img, i) => (
                <Reveal
                  key={img.alt}
                  delay={i * 0.05}
                  className={`relative h-40 md:h-52 rounded-2xl overflow-hidden ${i % 3 === 1 ? "md:mt-8" : ""}`}
                >
                  <ParallaxImage src={img.src} alt={img.alt} className="h-full w-full" strength={12} sizes="33vw" />
                </Reveal>
              ),
            )}
          </div>
        </Container>
      </section>

      {/* Final CTA */}
      <section className="bg-cream-soft">
        <Container className="py-20 md:py-24 text-center">
          <Reveal>
            <h2 className="font-warm-display font-bold text-3xl md:text-4xl text-charcoal max-w-xl mx-auto">
              Looking for lessons in your area?
            </h2>
            <div className="mt-8">
              <Button href="/contact" variant="warm-primary">
                Contact Us
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

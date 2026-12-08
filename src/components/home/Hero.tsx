import Container from "@/components/Container";
import { Button } from "@/components/Button";
import HeroSceneClient from "@/components/three/HeroSceneClient";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-deep">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 15% 10%, rgba(198,255,61,0.08), transparent 60%), radial-gradient(ellipse 60% 50% at 90% 80%, rgba(21,23,28,0.9), transparent 60%)",
        }}
      />

      <Container className="relative grid gap-10 pt-12 pb-20 md:pt-16 md:pb-28 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:pt-20">
        <div className="relative z-10">
          <h1 className="font-display font-extrabold text-[clamp(2.25rem,6vw,5rem)] leading-[0.98] text-paper max-w-2xl">
            Your journey to
            <br />
            confident driving
            <br />
            <span className="text-lime">starts here.</span>
          </h1>

          <p className="mt-6 max-w-md text-base md:text-lg leading-relaxed text-paper/70">
            Learn with confidence. Build real-world driving skills. Get ready
            for the road with McCaffery&rsquo;s Driving School.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button
              href="/book-a-lesson"
              variant="primary"
              data-cta="hero-primary"
            >
              Book a Driving Lesson
            </Button>
            <Button href="/drive-ready" variant="secondary">
              Explore Your Driving Journey
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-paper/45">
            <span>Emu Plains</span>
            <span className="text-lime">&middot;</span>
            <span>Penrith</span>
            <span className="text-lime">&middot;</span>
            <span>Lower Mountains</span>
          </div>
        </div>

        <div className="relative h-[42vh] md:h-[50vh] lg:h-[70vh] lg:-mr-10">
          <div className="absolute inset-0 lg:inset-y-0 lg:-right-6 lg:left-8">
            <HeroSceneClient />
          </div>
        </div>
      </Container>
    </section>
  );
}

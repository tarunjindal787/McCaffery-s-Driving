import Container from "@/components/Container";
import { Button } from "@/components/Button";
import ParallaxImage from "@/components/ParallaxImage";
import AnimatedHeadline from "@/components/AnimatedHeadline";
import { images } from "@/lib/images";

function HeroNote({ className = "" }: { className?: string }) {
  return (
    <div
      className={`max-w-[15rem] rounded-2xl bg-cream px-5 py-4 shadow-[0_18px_40px_-16px_rgba(48,54,48,0.35)] -rotate-2 ${className}`}
    >
      <p className="font-warm-display text-sm font-semibold text-charcoal leading-snug">
        Every confident driver starts somewhere.
      </p>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream lg:min-h-[86vh]">
      <div
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-sky/50 blur-3xl hidden lg:block"
        aria-hidden="true"
      />

      {/* Full-height, edge-to-edge image — desktop only. Absolutely
          positioned against the full-width section (not the max-width
          Container), so it reaches the real viewport edge with no inset
          frame, margin, or rounded cutout. */}
      <div className="absolute inset-y-0 right-0 hidden lg:block lg:w-[52%]">
        <ParallaxImage
          src={images.joyfulDrive.src}
          alt={images.joyfulDrive.alt}
          className="h-full w-full"
          objectPosition="50% 25%"
          priority
          strength={20}
          sizes="52vw"
        />
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-cream to-transparent"
          aria-hidden="true"
        />
        <HeroNote className="absolute bottom-10 left-8" />
      </div>

      {/* Full-bleed top image band — mobile/tablet. Sits outside Container
          so it spans the true viewport width with no outer margin. */}
      <div className="relative h-[50vh] sm:h-[54vh] w-full lg:hidden">
        <ParallaxImage
          src={images.joyfulDrive.src}
          alt={images.joyfulDrive.alt}
          className="h-full w-full"
          objectPosition="50% 25%"
          priority
          strength={16}
          sizes="100vw"
        />
        <HeroNote className="absolute bottom-6 left-5 right-5 md:left-8 md:right-auto" />
      </div>

      <Container className="relative lg:flex lg:min-h-[86vh] lg:items-center">
        <div className="relative z-10 py-10 lg:py-0 lg:max-w-[46%]">
          <AnimatedHeadline
            className="font-warm-display font-bold text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.08] text-charcoal max-w-lg"
            lines={[
              "Your road to confidence",
              <span key="accent" className="text-green">
                starts with one happy lesson.
              </span>,
            ]}
          />

          <p className="mt-6 max-w-md text-base md:text-lg leading-relaxed text-charcoal/70">
            First time behind the wheel or getting ready for your test?
            We&rsquo;re here to make learning feel easier, calmer and more
            enjoyable.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href="/book-a-lesson" variant="warm-primary" data-cta="hero-primary">
              Book Your First Lesson
            </Button>
            <Button href="/about" variant="warm-outline">
              Meet Your Driving School
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

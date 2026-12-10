import Container from "@/components/Container";
import { Button } from "@/components/Button";
import ParallaxImage from "@/components/ParallaxImage";
import AnimatedHeadline from "@/components/AnimatedHeadline";
import { images } from "@/lib/images";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-sky/50 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-10 top-32 h-40 w-40 rounded-full bg-sunshine/40 blur-2xl hidden lg:block"
        aria-hidden="true"
      />

      <Container className="relative grid gap-12 pt-14 pb-20 md:pt-20 md:pb-24 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-10">
        <div className="relative z-10">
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

        <div className="relative">
          <div className="relative h-[46vh] md:h-[52vh] lg:h-[64vh] rounded-[2rem] overflow-hidden rotate-[0.6deg]">
            <ParallaxImage
              src={images.joyfulDrive.src}
              alt={images.joyfulDrive.alt}
              className="h-full w-full"
              priority
              strength={24}
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>

          {/* Floating note — a small, hand-picked detail rather than a stat or badge. */}
          <div className="absolute -bottom-6 left-4 md:left-8 max-w-[15rem] rounded-2xl bg-cream px-5 py-4 shadow-[0_18px_40px_-16px_rgba(48,54,48,0.35)] -rotate-2">
            <p className="font-warm-display text-sm font-semibold text-charcoal leading-snug">
              Every confident driver starts somewhere.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

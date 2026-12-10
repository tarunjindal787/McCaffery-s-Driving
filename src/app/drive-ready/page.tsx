import type { Metadata } from "next";
import { Compass, Eye, TrendingUp } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/Button";
import ParallaxImage from "@/components/ParallaxImage";
import JourneySteps from "@/components/JourneySteps";
import ScenarioExperience from "@/components/drive-ready/ScenarioExperience";
import ConfidenceQuiz from "@/components/drive-ready/ConfidenceQuiz";
import ProgressDashboard from "@/components/drive-ready/ProgressDashboard";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Drive Ready",
  description:
    "Step through everyday driving scenarios, take a confidence check, and get a personalised lesson pathway before you book.",
};

const howItWorks = [
  {
    icon: Compass,
    tint: "bg-sky/60 text-charcoal",
    title: "Explore",
    detail: "Answer a few friendly questions about driving situations.",
  },
  {
    icon: Eye,
    tint: "bg-sunshine/60 text-charcoal",
    title: "Understand",
    detail: "Discover which areas you feel comfortable with.",
  },
  {
    icon: TrendingUp,
    tint: "bg-green/25 text-charcoal",
    title: "Improve",
    detail: "Find areas where additional practice may help.",
  },
];

export default function DriveReadyPage() {
  return (
    <>
      {/* Intro */}
      <section className="relative overflow-hidden bg-cream">
        <div className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-sunshine/35 blur-3xl" aria-hidden="true" />
        <Container className="relative grid gap-12 pt-16 pb-16 md:pt-24 md:pb-20 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <Reveal>
            <p className="font-warm-display text-xs font-semibold tracking-[0.15em] text-green-deep uppercase">
              Your driving journey starts here
            </p>
            <h1 className="mt-3 font-warm-display font-bold text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.1] text-charcoal max-w-lg">
              How ready do you feel for the road?
            </h1>
            <p className="mt-6 max-w-md text-base md:text-lg leading-relaxed text-charcoal/70">
              Take a few minutes to explore everyday driving situations and
              see where you feel confident and where a little more practice
              might help.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Button href="#confidence-check" variant="warm-primary">
                Let&rsquo;s Get Started
              </Button>
              <a
                href="#how-it-works"
                className="font-warm-display text-sm font-semibold text-charcoal/70 hover:text-green transition-colors"
              >
                How It Works
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="relative">
            <div className="relative h-64 md:h-80 lg:h-[26rem] rounded-[2rem] overflow-hidden">
              <ParallaxImage
                src={images.instructorTestPrep.src}
                alt={images.instructorTestPrep.alt}
                className="h-full w-full"
                priority
                strength={22}
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
            <div className="absolute -bottom-6 left-4 md:left-8 max-w-[15rem] rounded-2xl bg-cream px-5 py-4 shadow-[0_18px_40px_-16px_rgba(48,54,48,0.35)] -rotate-2">
              <p className="font-warm-display text-sm font-semibold text-charcoal leading-snug">
                Every driver learns at their own pace.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* How it works */}
      <div id="how-it-works">
        <JourneySteps heading="How it works." steps={howItWorks} />
      </div>

      {/* Confidence check */}
      <section id="confidence-check" className="bg-cream-soft">
        <Container className="py-20 md:py-24">
          <Reveal className="mb-10 max-w-xl">
            <h2 className="font-warm-display font-bold text-3xl md:text-4xl leading-[1.1] text-charcoal">
              Let&rsquo;s see how comfortable you feel.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal/65">
              Five honest questions, no wrong answers — just a clearer idea
              of where to start. Take your time.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="max-w-2xl">
            <ConfidenceQuiz />
          </Reveal>
        </Container>
      </section>

      {/* Driving scenarios */}
      <section className="bg-cream">
        <Container className="py-20 md:py-24">
          <Reveal className="mb-10 max-w-xl">
            <h2 className="font-warm-display font-bold text-3xl md:text-4xl leading-[1.1] text-charcoal">
              Explore five everyday situations.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal/65">
              Tap each one to see what to expect — and what to watch for on
              Australian roads.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <ScenarioExperience />
          </Reveal>
        </Container>
      </section>

      {/* Progress preview */}
      <section className="bg-cream-soft">
        <Container className="py-20 md:py-24">
          <Reveal className="mb-10 max-w-xl">
            <h2 className="font-warm-display font-bold text-3xl md:text-4xl leading-[1.1] text-charcoal">
              My Driving Progress.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal/65">
              Once you&rsquo;re booked in, this is where you&rsquo;ll track
              real lessons. Here&rsquo;s a preview with sample data.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <ProgressDashboard />
          </Reveal>
        </Container>
      </section>

      {/* Connect to driving lessons */}
      <section className="bg-cream">
        <Container className="py-20 md:py-24 text-center">
          <Reveal>
            <h2 className="font-warm-display font-bold text-3xl md:text-4xl text-charcoal max-w-xl mx-auto">
              Want a little help with your next step?
            </h2>
            <p className="mt-4 max-w-md mx-auto text-base leading-relaxed text-charcoal/65">
              Practising with a friendly instructor can help turn
              uncertainty into confidence.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/driving-lessons" variant="warm-primary">
                Explore Driving Lessons
              </Button>
              <Button href="/contact" variant="warm-outline">
                Contact Us
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { Check, Hand, Route, Gauge, PartyPopper } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/Button";
import ParallaxImage from "@/components/ParallaxImage";
import JourneySteps from "@/components/JourneySteps";
import LessonFinder from "@/components/driving-lessons/LessonFinder";
import { business, lessonServices } from "@/lib/business";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Driving Lessons",
  description:
    "Beginner, learner, test-prep and refresher driving lessons across Emu Plains, Penrith and the Lower Mountains.",
};

const featuredSlugs = [
  "beginner-driving-lessons",
  "learner-driver-training",
  "driving-test-preparation",
  "refresher-driving-lessons",
] as const;

const imageBySlug: Record<string, (typeof images)[keyof typeof images]> = {
  "beginner-driving-lessons": images.gumTreeDirtRoad,
  "learner-driver-training": images.suburbAerial,
  "driving-test-preparation": images.forestDrivePOV,
  "refresher-driving-lessons": images.handsOnWheel,
};

const journey = [
  { icon: Hand, tint: "bg-sky/60 text-charcoal", title: "Start with the basics", detail: "Controls, observation and quiet streets first." },
  { icon: Route, tint: "bg-sunshine/60 text-charcoal", title: "Practise real roads", detail: "The streets and situations you'll actually drive." },
  { icon: Gauge, tint: "bg-green/25 text-charcoal", title: "Improve your skills", detail: "Roundabouts, parking and merging, one at a time." },
  { icon: PartyPopper, tint: "bg-sky/60 text-charcoal", title: "Prepare for your test", detail: "Mock runs and honest feedback before the real thing." },
];

export default function DrivingLessonsPage() {
  const featuredServices = featuredSlugs
    .map((slug) => lessonServices.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const [featured, alternate, ...rest] = featuredServices;

  return (
    <>
      <section className="relative overflow-hidden bg-cream">
        <div className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-sunshine/40 blur-3xl" aria-hidden="true" />
        <Container className="relative grid gap-12 pt-16 pb-16 md:pt-24 md:pb-20 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <Reveal>
            <h1 className="font-warm-display font-bold text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.1] text-charcoal max-w-lg">
              Every driver starts somewhere. Let&rsquo;s find your starting point.
            </h1>
            <p className="mt-6 max-w-md text-base md:text-lg leading-relaxed text-charcoal/70">
              Whether you&rsquo;re learning from scratch, building confidence or
              preparing for your test, we&rsquo;ll help you take the next step.
            </p>
            <div className="mt-8">
              <Button href="#finder" variant="warm-primary">
                Find Your Lesson
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="relative h-64 md:h-80 lg:h-[26rem] rounded-[2rem] overflow-hidden">
            <ParallaxImage
              src={images.lessonInProgress.src}
              alt={images.lessonInProgress.alt}
              className="h-full w-full"
              priority
              strength={22}
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </Reveal>
        </Container>
      </section>

      <LessonFinder />

      <div id="lessons">
        {/* Featured service — large, image-led */}
        <section className="bg-cream-soft">
          <Container className="py-20 md:py-24">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <Reveal className="relative h-64 md:h-96 lg:h-[28rem] rounded-[2rem] overflow-hidden">
                <ParallaxImage
                  src={imageBySlug[featured.slug].src}
                  alt={imageBySlug[featured.slug].alt}
                  className="h-full w-full"
                  strength={22}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="font-warm-display font-bold text-3xl md:text-4xl text-charcoal">
                  {featured.name}
                </h2>
                <p className="mt-3 max-w-md text-base leading-relaxed text-charcoal/65">
                  {featured.summary}
                </p>
                <p className="mt-4 font-warm-display font-semibold text-green-deep">
                  Best for: {featured.forWho}
                </p>
                <ul className="mt-6 space-y-3 border-t border-line-on-cream pt-6">
                  {featured.benefits.map((b) => (
                    <li key={b} className="flex gap-3 text-sm leading-relaxed text-charcoal/70">
                      <Check size={16} strokeWidth={2.5} className="mt-0.5 flex-none text-green" />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <Button href="/book-a-lesson" variant="warm-primary">
                    Enquire about this lesson
                  </Button>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>

        {/* Second service — alternate, medium */}
        <section className="bg-cream">
          <Container className="py-20 md:py-24">
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <Reveal>
                <h2 className="font-warm-display font-bold text-3xl md:text-4xl text-charcoal">
                  {alternate.name}
                </h2>
                <p className="mt-3 max-w-md text-base leading-relaxed text-charcoal/65">
                  {alternate.summary}
                </p>
                <p className="mt-4 font-warm-display font-semibold text-green-deep">
                  Best for: {alternate.forWho}
                </p>
                <ul className="mt-6 space-y-3 border-t border-line-on-cream pt-6">
                  {alternate.benefits.map((b) => (
                    <li key={b} className="flex gap-3 text-sm leading-relaxed text-charcoal/70">
                      <Check size={16} strokeWidth={2.5} className="mt-0.5 flex-none text-green" />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <Button href="/book-a-lesson" variant="warm-outline">
                    Enquire about this lesson
                  </Button>
                </div>
              </Reveal>
              <Reveal delay={0.08} className="relative h-56 md:h-72 rounded-[2rem] overflow-hidden lg:order-2">
                <ParallaxImage
                  src={imageBySlug[alternate.slug].src}
                  alt={imageBySlug[alternate.slug].alt}
                  className="h-full w-full"
                  strength={20}
                  sizes="(min-width: 1024px) 45vw, 100vw"
                />
              </Reveal>
            </div>
          </Container>
        </section>

        {/* Remaining two services — compact, supporting pair */}
        <section className="bg-cream-soft">
          <Container className="py-20 md:py-24">
            <div className="grid gap-8 md:grid-cols-2">
              {rest.map((service) => (
                <Reveal key={service.slug} className="rounded-[1.75rem] bg-cream overflow-hidden">
                  <div className="relative h-44">
                    <ParallaxImage
                      src={imageBySlug[service.slug].src}
                      alt={imageBySlug[service.slug].alt}
                      className="h-full w-full"
                      strength={14}
                      sizes="(min-width: 768px) 45vw, 100vw"
                    />
                  </div>
                  <div className="p-6 md:p-7">
                    <h3 className="font-warm-display font-bold text-xl text-charcoal">{service.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/65">{service.summary}</p>
                    <p className="mt-3 text-xs font-warm-display font-semibold text-green-deep">
                      Best for: {service.forWho}
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-line-on-cream pt-4">
                      {service.benefits.map((b) => (
                        <li key={b} className="flex gap-2.5 text-xs leading-relaxed text-charcoal/65">
                          <Check size={14} strokeWidth={2.5} className="mt-0.5 flex-none text-green" />
                          {b}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5">
                      <Button href="/book-a-lesson" variant="warm-outline" className="text-[0.8rem] px-5 py-2.5">
                        Enquire about this lesson
                      </Button>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      </div>

      {/* Nervous driver section */}
      <section className="bg-cream">
        <Container className="py-20 md:py-24 grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal className="relative h-64 md:h-80 rounded-[2rem] overflow-hidden lg:order-2">
            <ParallaxImage
              src={images.instructorTestPrep.src}
              alt={images.instructorTestPrep.alt}
              className="h-full w-full"
              strength={20}
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
          </Reveal>
          <Reveal>
            <h2 className="font-warm-display font-bold text-3xl md:text-4xl text-charcoal max-w-md">
              It&rsquo;s okay if driving doesn&rsquo;t feel easy yet.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-charcoal/65">
              Most learners feel unsure at some point — that&rsquo;s normal, not a
              sign you&rsquo;re behind. Patient guidance and steady practice are
              what actually build comfort behind the wheel, lesson by lesson,
              at a pace that suits you.
            </p>
          </Reveal>
        </Container>
      </section>

      <JourneySteps heading="How a typical learning journey looks." steps={journey} />

      {/* Final CTA */}
      <section className="bg-cream-soft">
        <Container className="py-20 md:py-24 text-center">
          <Reveal>
            <h2 className="font-warm-display font-bold text-3xl md:text-4xl text-charcoal max-w-xl mx-auto">
              Not sure which lesson is right for you?
            </h2>
            <p className="mt-4 max-w-md mx-auto text-base leading-relaxed text-charcoal/65">
              Tell us a little about where you&rsquo;re at and we&rsquo;ll help you
              work out the next step.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/contact" variant="warm-primary">
                Get in Touch
              </Button>
              <Button href={business.phoneHref} variant="warm-outline">
                Call {business.phone}
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

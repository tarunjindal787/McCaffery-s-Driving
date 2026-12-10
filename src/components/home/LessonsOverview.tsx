import Link from "next/link";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import ParallaxImage from "@/components/ParallaxImage";
import { lessonServices } from "@/lib/business";
import { images } from "@/lib/images";

const featuredSlugs = [
  "beginner-driving-lessons",
  "learner-driver-training",
  "driving-test-preparation",
  "refresher-driving-lessons",
] as const;

const imageBySlug: Record<(typeof featuredSlugs)[number], (typeof images)[keyof typeof images]> = {
  "beginner-driving-lessons": images.gumTreeDirtRoad,
  "learner-driver-training": images.treeLinedRoad,
  "driving-test-preparation": images.forestDrivePOV,
  "refresher-driving-lessons": images.handsOnWheel,
};

export default function LessonsOverview() {
  const featured = featuredSlugs
    .map((slug) => lessonServices.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const [first, second, third, fourth] = featured;

  return (
    <section className="bg-cream-soft">
      <Container className="py-20 md:py-28">
        <Reveal className="mb-14 max-w-xl">
          <h2 className="font-warm-display font-bold text-3xl md:text-4xl lg:text-[2.75rem] leading-[1.1] text-charcoal">
            Whatever stage you&rsquo;re at, let&rsquo;s get you moving.
          </h2>
        </Reveal>

        <div className="space-y-6">
          {first ? <LessonFeature service={first} image={imageBySlug[first.slug as (typeof featuredSlugs)[number]]} size="lg" /> : null}

          <div className="grid gap-6 md:grid-cols-2">
            {second ? <LessonFeature service={second} image={imageBySlug[second.slug as (typeof featuredSlugs)[number]]} size="sm" /> : null}
            {third ? <LessonFeature service={third} image={imageBySlug[third.slug as (typeof featuredSlugs)[number]]} size="sm" /> : null}
          </div>

          {fourth ? (
            <LessonFeature
              service={fourth}
              image={imageBySlug[fourth.slug as (typeof featuredSlugs)[number]]}
              size="lg"
              reverse
            />
          ) : null}
        </div>
      </Container>
    </section>
  );
}

function LessonFeature({
  service,
  image,
  size,
  reverse = false,
}: {
  service: (typeof lessonServices)[number];
  image: (typeof images)[keyof typeof images];
  size: "lg" | "sm";
  reverse?: boolean;
}) {
  return (
    <Reveal
      className={`group relative rounded-[1.75rem] bg-cream overflow-hidden ${
        size === "lg" ? "grid gap-0 md:grid-cols-2" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden ${
          size === "lg" ? "h-56 md:h-full" : "h-48"
        } ${reverse ? "md:order-2" : ""}`}
      >
        <ParallaxImage
          src={image.src}
          alt={image.alt}
          className="h-full w-full transition-transform duration-500 group-hover:scale-[1.04]"
          strength={18}
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </div>
      <div className={`p-6 md:p-8 flex flex-col justify-center ${reverse ? "md:order-1" : ""}`}>
        <h3 className="font-warm-display font-bold text-xl md:text-2xl text-charcoal">
          {service.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-charcoal/65 max-w-sm">
          {service.summary}
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 font-warm-display text-sm font-semibold text-green-deep">
          See driving lessons
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
            &rarr;
          </span>
        </span>
      </div>

      <Link
        href="/driving-lessons"
        className="absolute inset-0 z-10"
        aria-label={`${service.name} — view driving lessons`}
      />
    </Reveal>
  );
}

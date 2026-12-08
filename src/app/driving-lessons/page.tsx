import type { Metadata } from "next";
import { Check } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/Button";
import FinalCta from "@/components/FinalCta";
import ParallaxImage from "@/components/ParallaxImage";
import { lessonServices } from "@/lib/business";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Driving Lessons",
  description:
    "Beginner, learner, test-prep, refresher and confidence-building driving lessons across Emu Plains, Penrith and the Lower Mountains.",
};

export default function DrivingLessonsPage() {
  const firstHalf = lessonServices.slice(0, 3);
  const secondHalf = lessonServices.slice(3);

  return (
    <>
      <section className="bg-navy-deep pt-20 pb-16 md:pt-28">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <Reveal>
            <h1 className="font-display font-extrabold text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.98] text-paper max-w-2xl">
              Lessons built around where you&rsquo;re starting from.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/65">
              Not sure which fits?{" "}
              <a href="/drive-ready" className="text-lime underline underline-offset-2">
                Take the Drive Ready confidence check
              </a>
              .
            </p>
          </Reveal>
          <Reveal delay={0.1} className="h-56 md:h-72 rounded-3xl overflow-hidden">
            <ParallaxImage
              src={images.handsOnWheel.src}
              alt={images.handsOnWheel.alt}
              className="h-full w-full"
              strength={30}
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </Reveal>
        </Container>
      </section>

      {firstHalf.map((service, i) => (
        <LessonRow key={service.slug} service={service} index={i} />
      ))}

      <section className="relative h-[46vh] md:h-[60vh] overflow-hidden">
        <ParallaxImage
          src={images.forestDrivePOV.src}
          alt={images.forestDrivePOV.alt}
          className="absolute inset-0 h-full w-full"
          priority
        />
        <div className="absolute inset-0 bg-navy-deep/55" />
        <Container className="relative flex h-full items-end pb-12">
          <Reveal>
            <p className="font-display font-bold text-2xl md:text-4xl text-paper max-w-lg">
              Every lesson happens on roads you&rsquo;ll actually drive again.
            </p>
          </Reveal>
        </Container>
      </section>

      {secondHalf.map((service, i) => (
        <LessonRow key={service.slug} service={service} index={i + 3} />
      ))}

      <FinalCta />
    </>
  );
}

function LessonRow({
  service,
  index,
}: {
  service: (typeof lessonServices)[number];
  index: number;
}) {
  const dark = index % 2 === 0;
  return (
    <section className={dark ? "bg-navy-deep" : "bg-paper"}>
      <Container className="py-20">
        <div
          className={`grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center ${
            index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
          }`}
        >
          <Reveal>
            <h2
              className={`font-display font-bold text-3xl md:text-4xl ${dark ? "text-paper" : "text-navy"}`}
            >
              {service.name}
            </h2>
            <p
              className={`mt-4 max-w-md text-base leading-relaxed ${dark ? "text-paper/65" : "text-navy/60"}`}
            >
              {service.summary}
            </p>
            <p
              className={`mt-3 text-sm font-medium ${dark ? "text-lime" : "text-lime-deep"}`}
            >
              Best for: {service.forWho}
            </p>
            <div className="mt-7">
              <Button href="/book-a-lesson" variant={dark ? "primary" : "ghost-dark"}>
                Enquire about this lesson
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <ul
              className={`space-y-4 border-t pt-6 ${dark ? "border-line-on-dark" : "border-line-on-light"}`}
            >
              {service.benefits.map((b) => (
                <li
                  key={b}
                  className={`flex gap-3 text-sm leading-relaxed ${dark ? "text-paper/75" : "text-navy/70"}`}
                >
                  <Check
                    size={16}
                    strokeWidth={2.5}
                    className={`mt-0.5 flex-none ${dark ? "text-lime" : "text-lime-deep"}`}
                  />
                  {b}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

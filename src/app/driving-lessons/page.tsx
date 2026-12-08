import type { Metadata } from "next";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/Button";
import FinalCta from "@/components/FinalCta";
import { lessonServices } from "@/lib/business";

export const metadata: Metadata = {
  title: "Driving Lessons",
  description:
    "Beginner, learner, test-prep, refresher and confidence-building driving lessons across Emu Plains, Penrith and the Lower Mountains.",
};

export default function DrivingLessonsPage() {
  return (
    <>
      <section className="bg-navy-deep pt-20 pb-16 md:pt-28">
        <Container>
          <Reveal>
            <h1 className="font-display font-extrabold text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.98] text-paper max-w-2xl">
              Lessons built around where you&rsquo;re starting from.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/65">
              Not sure which of these fits? Take the{" "}
              <a href="/drive-ready" className="text-lime underline underline-offset-2">
                Drive Ready confidence check
              </a>{" "}
              and we&rsquo;ll suggest a starting point.
            </p>
          </Reveal>
        </Container>
      </section>

      {lessonServices.map((service, i) => {
        const dark = i % 2 === 0;
        return (
          <section
            key={service.slug}
            className={dark ? "bg-navy-deep" : "bg-paper"}
          >
            <Container className="py-20">
              <div
                className={`grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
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
                        <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-lime" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </Container>
          </section>
        );
      })}

      <FinalCta />
    </>
  );
}

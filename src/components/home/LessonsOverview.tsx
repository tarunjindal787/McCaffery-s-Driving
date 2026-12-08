import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/Button";
import { lessonServices } from "@/lib/business";

export default function LessonsOverview() {
  const featured = lessonServices.slice(0, 4);

  return (
    <section className="bg-paper">
      <Container className="py-24">
        <div className="flex flex-wrap items-end justify-between gap-8 mb-16">
          <SectionHeading
            title="Lessons built around where you're starting from."
            tone="light"
          />
          <Button href="/driving-lessons" variant="ghost-dark">
            View all lessons
          </Button>
        </div>

        <div className="divide-y divide-line-on-light border-t border-line-on-light">
          {featured.map((service, i) => (
            <Reveal key={service.slug} delay={i * 0.05}>
              <div className="grid gap-4 py-8 md:grid-cols-[1fr_1fr] md:items-center md:gap-10">
                <h3 className="font-display font-bold text-2xl text-navy">
                  {service.name}
                </h3>
                <p className="text-sm leading-relaxed text-navy/60 max-w-md">
                  {service.summary}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

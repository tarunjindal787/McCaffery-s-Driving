import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { testimonials } from "@/lib/business";

export default function Testimonials() {
  const [lead, ...rest] = testimonials;

  return (
    <section className="bg-paper border-t border-line-on-light">
      <Container className="py-24">
        <SectionHeading
          title="What our students say."
          description="Placeholder content — replace with real student testimonials before launch."
          tone="light"
        />

        <Reveal className="mt-16 max-w-3xl">
          <p className="font-display text-2xl md:text-3xl font-medium leading-snug text-navy/85 italic">
            &ldquo;{lead.quote}&rdquo;
          </p>
          <p className="mt-5 font-display font-semibold text-sm text-navy">
            {lead.name}{" "}
            <span className="font-body font-normal text-navy/45">
              &mdash; {lead.context}
            </span>
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 border-t border-line-on-light pt-10 sm:grid-cols-2">
          {rest.map((t, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="text-base leading-relaxed text-navy/65 italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <p className="mt-4 font-display font-semibold text-sm text-navy">
                {t.name}{" "}
                <span className="font-body font-normal text-navy/45">
                  &mdash; {t.context}
                </span>
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

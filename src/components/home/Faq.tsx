import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import FaqAccordion from "@/components/FaqAccordion";
import { faqs } from "@/lib/business";

export default function Faq() {
  return (
    <section className="bg-cream-soft">
      <Container className="py-20 md:py-28 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <h2 className="font-warm-display font-bold text-3xl md:text-4xl leading-[1.1] text-charcoal">
            Questions, answered plainly.
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <FaqAccordion items={faqs} tone="warm" />
        </Reveal>
      </Container>
    </section>
  );
}

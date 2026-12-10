import { Phone, MessageCircleQuestion } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import FaqAccordion from "@/components/FaqAccordion";
import { faqs, business } from "@/lib/business";

export default function Faq() {
  return (
    <section className="bg-cream-soft">
      <Container className="py-20 md:py-28 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <Reveal>
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky/50 text-charcoal">
            <MessageCircleQuestion size={22} strokeWidth={1.75} />
          </div>
          <h2 className="mt-5 font-warm-display font-bold text-3xl md:text-4xl leading-[1.1] text-charcoal">
            Questions, answered plainly.
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-charcoal/60">
            The honest answers to what people ask us most. Can&rsquo;t find
            yours here? Just call and we&rsquo;ll talk it through.
          </p>
          <a
            href={business.phoneHref}
            className="mt-5 inline-flex items-center gap-2 font-warm-display text-sm font-semibold text-green-deep"
          >
            <Phone size={15} strokeWidth={2.25} />
            {business.phone}
          </a>
        </Reveal>
        <Reveal delay={0.08}>
          <FaqAccordion items={faqs} tone="warm" />
        </Reveal>
      </Container>
    </section>
  );
}

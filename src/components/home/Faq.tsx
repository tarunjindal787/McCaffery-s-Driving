import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import FaqAccordion from "@/components/FaqAccordion";
import { faqs } from "@/lib/business";

export default function Faq() {
  return (
    <section className="bg-navy-deep">
      <Container className="py-24 grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading title="Questions, answered plainly." tone="dark" />
        <FaqAccordion items={faqs} tone="dark" />
      </Container>
    </section>
  );
}

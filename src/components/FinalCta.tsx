import Container from "@/components/Container";
import { Button } from "@/components/Button";
import { business } from "@/lib/business";

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-lime">
      <div
        className="pointer-events-none absolute -left-20 -bottom-28 h-80 w-80 rounded-full bg-navy/10 blur-3xl"
        aria-hidden="true"
      />
      <Container className="py-24 text-center">
        <h2 className="font-display font-extrabold text-4xl md:text-6xl leading-[0.98] text-navy-deep max-w-3xl mx-auto">
          Ready to get on the road?
        </h2>
        <p className="mt-6 max-w-xl mx-auto text-lg text-navy-deep/70">
          Book your first lesson, or call us on {business.phone} if you'd
          rather talk it through first.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button href="/book-a-lesson" variant="solid-dark">
            Book a Driving Lesson
          </Button>
          <a
            href={business.phoneHref}
            className="inline-flex items-center justify-center rounded-full border border-navy-deep/40 px-7 py-3.5 font-display font-semibold text-sm uppercase tracking-wide text-navy-deep hover:border-navy-deep transition-colors"
          >
            Call {business.phone}
          </a>
        </div>
      </Container>
    </section>
  );
}

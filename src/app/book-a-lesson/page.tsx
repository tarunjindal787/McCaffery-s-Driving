import type { Metadata } from "next";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import EnquiryForm from "@/components/EnquiryForm";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "Book a Lesson",
  description:
    "Book a driving lesson with McCaffery's Driving School — Emu Plains, Penrith and the Lower Mountains.",
};

export default function BookALessonPage() {
  return (
    <section className="bg-navy-deep py-20 md:py-28">
      <Container className="grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <Reveal>
          <h1 className="font-display font-extrabold text-[clamp(2.25rem,5vw,4rem)] leading-[0.98] text-paper max-w-md">
            Book your first lesson.
          </h1>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-paper/65">
            Fill in a few details and we&rsquo;ll be in touch to confirm your
            lesson. Prefer to talk it through first?
          </p>
          <a
            href={business.phoneHref}
            className="mt-6 inline-flex items-center gap-2 font-display font-semibold text-lime"
          >
            Call {business.phone} &rarr;
          </a>

          <div className="mt-14 border-t border-line-on-dark pt-8 max-w-sm">
            <p className="font-display font-semibold text-sm uppercase tracking-wide text-metal mb-3">
              Not sure what you need yet?
            </p>
            <p className="text-sm leading-relaxed text-paper/60">
              Try the{" "}
              <a href="/drive-ready" className="text-lime underline underline-offset-2">
                Drive Ready confidence check
              </a>{" "}
              first for a personalised lesson pathway.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <EnquiryForm kind="booking" />
        </Reveal>
      </Container>
    </section>
  );
}

import type { Metadata } from "next";
import { Check } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import EnquiryForm from "@/components/EnquiryForm";
import { business } from "@/lib/business";

const whatHappensNext = [
  "You tell us where you're starting and what you need",
  "We confirm a lesson time that actually suits you",
  "You take your first lesson, at your own pace",
];

export const metadata: Metadata = {
  title: "Book a Lesson",
  description:
    "Book a driving lesson with McCaffery's Driving School — Emu Plains, Penrith and the Lower Mountains.",
};

export default function BookALessonPage() {
  return (
    <section className="bg-cream py-16 md:py-24">
      <Container className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <Reveal>
          <h1 className="font-warm-display font-bold text-[clamp(1.9rem,4vw,2.9rem)] leading-[1.1] text-charcoal max-w-md">
            Book your first lesson.
          </h1>
          <p className="mt-5 max-w-sm text-base md:text-lg leading-relaxed text-charcoal/70">
            Fill in a few details and we&rsquo;ll be in touch to confirm your
            lesson. Prefer to talk it through first?
          </p>
          <a
            href={business.phoneHref}
            className="mt-5 inline-flex items-center gap-2 font-warm-display font-semibold text-green-deep"
          >
            Call {business.phone} &rarr;
          </a>

          <div className="mt-10 border-t border-line-on-cream pt-7 max-w-sm">
            <p className="font-warm-display font-semibold text-xs uppercase tracking-wide text-charcoal/45 mb-4">
              What happens next
            </p>
            <ul className="space-y-3">
              {whatHappensNext.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-charcoal/70">
                  <Check size={16} strokeWidth={2.5} className="mt-0.5 flex-none text-green" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 rounded-2xl bg-cream-soft p-5 max-w-sm">
            <p className="font-warm-display font-semibold text-xs uppercase tracking-wide text-charcoal/45 mb-2">
              Not sure what you need yet?
            </p>
            <p className="text-sm leading-relaxed text-charcoal/60">
              Try the{" "}
              <a href="/drive-ready" className="text-green-deep underline underline-offset-2">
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

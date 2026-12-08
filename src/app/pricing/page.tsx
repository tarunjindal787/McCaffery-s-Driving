import type { Metadata } from "next";
import { Check } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/Button";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "Pricing & Lesson Packages",
  description:
    "Lesson packages at McCaffery's Driving School — contact us for current pricing.",
};

const packages = [
  {
    name: "Single Lesson",
    description: "One lesson, no commitment — a good way to start.",
    included: [
      "Flexible booking, no package to commit to",
      "Lesson focus chosen with your instructor",
      "Honest feedback at the end of the lesson",
    ],
  },
  {
    name: "Learner Package",
    description: "Multiple lessons booked together as you build experience.",
    included: [
      "Progress tracked lesson to lesson",
      "Covers the full range of core driving situations",
      "Better continuity than one-off bookings",
    ],
  },
  {
    name: "Test-Ready Package",
    description: "A short, focused run of lessons in the weeks before your test.",
    included: [
      "Mock test runs with honest feedback",
      "Focus on common fail points",
      "Confidence check-in before test day",
    ],
  },
];

export default function PricingPage() {
  return (
    <section className="bg-navy-deep py-20 md:py-28">
      <Container>
        <Reveal>
          <h1 className="font-display font-extrabold text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.98] text-paper max-w-2xl">
            Straightforward packages. No pricing games.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/65">
            Contact us for current lesson pricing and exact package
            inclusions &mdash; the structure below gives you the shape of
            what&rsquo;s on offer.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line-on-dark bg-line-on-dark md:grid-cols-3">
          {packages.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08} className="bg-navy-raised p-8 md:p-10">
              <p className="font-display font-bold text-2xl text-paper">
                {p.name}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-paper/60">
                {p.description}
              </p>
              <p className="mt-6 font-display font-semibold text-sm text-lime">
                Contact us for current lesson pricing
              </p>
              <ul className="mt-6 space-y-3 border-t border-line-on-dark pt-6">
                {p.included.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-paper/75">
                    <Check size={16} strokeWidth={2.5} className="mt-0.5 flex-none text-lime" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button href="/book-a-lesson" variant="primary" className="w-full">
                  Enquire
                </Button>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-12 max-w-xl">
          <p className="text-sm leading-relaxed text-paper/50">
            Lesson duration and exact package inclusions are confirmed when
            you enquire or call{" "}
            <a href={business.phoneHref} className="text-lime">
              {business.phone}
            </a>
            .
          </p>
        </Reveal>
      </Container>
    </section>
  );
}

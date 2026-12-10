import type { Metadata } from "next";
import { Check, Mail, MessageSquare, ListChecks, Rocket, PlayCircle, Layers, Target, Phone, MessageCircleQuestion } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/Button";
import JourneySteps from "@/components/JourneySteps";
import PageHero from "@/components/PageHero";
import FaqAccordion from "@/components/FaqAccordion";
import { business } from "@/lib/business";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Pricing & Lesson Packages",
  description:
    "Lesson packages at McCaffery's Driving School — contact us for current pricing.",
};

const packages = [
  {
    name: "Single Lesson",
    icon: PlayCircle,
    tint: "bg-sky/50",
    description: "One lesson, no commitment — a good way to start.",
    included: [
      "Flexible booking, no package to commit to",
      "Lesson focus chosen with your instructor",
      "Honest feedback at the end of the lesson",
    ],
  },
  {
    name: "Learner Package",
    icon: Layers,
    tint: "bg-sunshine/50",
    description: "Multiple lessons booked together as you build experience.",
    included: [
      "Progress tracked lesson to lesson",
      "Covers the full range of core driving situations",
      "Better continuity than one-off bookings",
    ],
  },
  {
    name: "Test-Ready Package",
    icon: Target,
    tint: "bg-green/25",
    description: "A short, focused run of lessons in the weeks before your test.",
    included: [
      "Mock test runs with honest feedback",
      "Focus on common fail points",
      "Confidence check-in before test day",
    ],
  },
];

const steps = [
  { icon: Mail, tint: "bg-sky/60 text-charcoal", title: "Enquiry", detail: "Reach out online or by phone." },
  { icon: MessageSquare, tint: "bg-sunshine/60 text-charcoal", title: "Discuss your needs", detail: "We talk through where you're starting from." },
  { icon: ListChecks, tint: "bg-green/25 text-charcoal", title: "Choose a lesson", detail: "Pick the package that fits your goals." },
  { icon: Rocket, tint: "bg-sky/60 text-charcoal", title: "Get started", detail: "Your first lesson is booked in." },
];

const pricingFaqs = [
  {
    question: "How much does a driving lesson cost?",
    answer:
      "Contact us for current lesson pricing — rates depend on lesson type and package. We'd rather give you an accurate number directly than a figure that's gone stale on a webpage.",
  },
  {
    question: "Can I ask about lesson packages?",
    answer:
      "Yes — Single Lesson, Learner Package and Test-Ready Package are all genuine options here. Ask when you enquire and we'll talk through which shape suits you.",
  },
  {
    question: "How do I book?",
    answer:
      "Use the Book a Lesson page, or call us directly on (02) 4735 4368 — whichever is easier for you.",
  },
  {
    question: "How can I find the right lesson?",
    answer:
      "Tell us honestly where you're starting from when you enquire, or try the Drive Ready confidence check for a personalised starting estimate first.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        image={images.handsOnWheel}
        minHeight="lg:min-h-[58vh]"
        decoration={
          <div
            className="pointer-events-none absolute -left-16 top-0 h-60 w-60 rounded-full bg-green/15 blur-3xl hidden lg:block"
            aria-hidden="true"
          />
        }
      >
        <Reveal>
          <h1 className="font-warm-display font-bold text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.1] text-charcoal max-w-lg">
            Straightforward lessons. No surprises.
          </h1>
          <p className="mt-6 max-w-md text-base md:text-lg leading-relaxed text-charcoal/70">
            Find out about lesson options and get in touch for the latest
            pricing.
          </p>
        </Reveal>
      </PageHero>

      <section className="bg-cream-soft">
        <Container className="py-20 md:py-24">
          <div className="grid gap-6 md:grid-cols-3">
            {packages.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.07} className="rounded-[1.75rem] bg-cream p-8">
                <div className={`flex h-12 w-12 items-center justify-center rounded-full ${p.tint} text-charcoal`}>
                  <p.icon size={20} strokeWidth={1.75} />
                </div>
                <p className="mt-5 font-warm-display font-bold text-2xl text-charcoal">{p.name}</p>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/60">{p.description}</p>
                <p className="mt-6 font-warm-display font-semibold text-green-deep">
                  Contact us for current pricing
                </p>
                <ul className="mt-6 space-y-3 border-t border-line-on-cream pt-6">
                  {p.included.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-charcoal/70">
                      <Check size={16} strokeWidth={2.5} className="mt-0.5 flex-none text-green" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button href="/book-a-lesson" variant="warm-primary" className="w-full">
                    Enquire
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2} className="mt-10 max-w-xl">
            <p className="text-sm leading-relaxed text-charcoal/55">
              Lesson duration and exact package inclusions are confirmed when
              you enquire or call{" "}
              <a href={business.phoneHref} className="text-green-deep font-semibold">
                {business.phone}
              </a>
              .
            </p>
          </Reveal>
        </Container>
      </section>

      <JourneySteps heading="What to expect." steps={steps} />

      <section className="bg-cream-soft">
        <Container className="py-20 md:py-24 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <Reveal>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sunshine/50 text-charcoal">
              <MessageCircleQuestion size={22} strokeWidth={1.75} />
            </div>
            <h2 className="mt-5 font-warm-display font-bold text-3xl md:text-4xl leading-[1.1] text-charcoal">
              Pricing questions, answered plainly.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-charcoal/60">
              No pricing games, just straight answers. Anything else, give
              us a call.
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
            <FaqAccordion items={pricingFaqs} tone="warm" />
          </Reveal>
        </Container>
      </section>

      <section className="bg-cream">
        <Container className="py-20 md:py-24 text-center">
          <Reveal>
            <h2 className="font-warm-display font-bold text-3xl md:text-4xl text-charcoal max-w-xl mx-auto">
              Let&rsquo;s find the right lesson for you.
            </h2>
            <div className="mt-8">
              <Button href="/contact" variant="warm-primary">
                Get in Touch
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

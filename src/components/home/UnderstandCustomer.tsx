import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import ParallaxImage from "@/components/ParallaxImage";
import { images } from "@/lib/images";

const blocks = [
  {
    chip: "bg-sky",
    prompt: "First time driving?",
    detail: "We'll help you get comfortable with the basics.",
  },
  {
    chip: "bg-sunshine",
    prompt: "Worried about making mistakes?",
    detail: "That's part of learning. Take it one step at a time.",
  },
  {
    chip: "bg-green/70",
    prompt: "Getting ready for your test?",
    detail: "Practise the skills that help you feel prepared.",
  },
];

export default function UnderstandCustomer() {
  return (
    <section className="bg-cream">
      <Container className="grid gap-12 py-20 md:py-28 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
        <Reveal className="relative h-72 md:h-[26rem] lg:h-[30rem] rounded-[2rem] overflow-hidden">
          <ParallaxImage
            src={images.instructorTestPrep.src}
            alt={images.instructorTestPrep.alt}
            className="h-full w-full"
            strength={24}
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
        </Reveal>

        <div>
          <Reveal>
            <h2 className="font-warm-display font-bold text-3xl md:text-4xl lg:text-[2.75rem] leading-[1.1] text-charcoal max-w-md">
              A little nervous about driving? You&rsquo;re not alone.
            </h2>
          </Reveal>

          <div className="mt-10 space-y-7 border-t border-line-on-cream pt-8">
            {blocks.map((b, i) => (
              <Reveal key={b.prompt} delay={i * 0.07} className="flex gap-4">
                <span
                  className={`mt-1.5 h-2.5 w-2.5 flex-none rounded-full ${b.chip}`}
                  aria-hidden="true"
                />
                <div>
                  <p className="font-warm-display font-bold text-2xl text-charcoal">
                    {b.prompt}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-charcoal/65">
                    {b.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.25} className="mt-9">
            <p className="font-warm-display font-semibold text-green-deep">
              No pressure. No judgement. Just friendly guidance.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

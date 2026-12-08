import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const reasons = [
  {
    title: "A pathway, not a guess",
    detail:
      "Drive Ready tells you what to practise before your first lesson, not after your third.",
  },
  {
    title: "Honest about what things cost",
    detail:
      "No pricing games. Clear lesson packages, and a straight answer when you ask.",
  },
  {
    title: "Book your way",
    detail:
      "A real enquiry form if you'd rather not call, and a real phone number if you would.",
  },
  {
    title: "We actually know this area",
    detail:
      "Emu Plains, Penrith and the Lower Mountains are our roads, not a suburb list.",
  },
];

export default function WhyUs() {
  const [lead, ...rest] = reasons;

  return (
    <section className="bg-navy-deep">
      <Container className="py-24">
        <SectionHeading
          title="Local driving lessons, done without the usual friction."
          tone="dark"
        />

        <Reveal className="mt-16 max-w-2xl">
          <p className="font-display font-bold text-3xl md:text-4xl text-lime">
            {lead.title}
          </p>
          <p className="mt-3 text-base leading-relaxed text-paper/60 max-w-lg">
            {lead.detail}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-x-10 gap-y-10 border-t border-line-on-dark pt-10 sm:grid-cols-3">
          {rest.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.06}>
              <p className="font-display font-bold text-lg text-paper">
                {r.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-paper/55">
                {r.detail}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

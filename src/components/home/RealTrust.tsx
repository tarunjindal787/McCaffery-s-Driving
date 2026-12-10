import Container from "@/components/Container";
import Reveal from "@/components/Reveal";

// No real testimonials have been supplied yet (see OWNER-REVIEW.md) — rather
// than publish placeholder quotes as real reviews, this section speaks to our
// actual, verified teaching approach instead.
const approach = [
  {
    tint: "bg-sky",
    title: "A pathway, not a guess",
    detail:
      "Drive Ready tells you what to practise before your first lesson, not after your third.",
  },
  {
    tint: "bg-sunshine",
    title: "Honest about what things cost",
    detail: "No pricing games. Clear lesson packages, and a straight answer when you ask.",
  },
  {
    tint: "bg-green",
    title: "Book your way",
    detail:
      "A real enquiry form if you'd rather not call, and a real phone number if you would.",
  },
  {
    tint: "bg-sky",
    title: "We actually know this area",
    detail: "Emu Plains, Penrith and the Lower Mountains are our roads, not a suburb list.",
  },
];

export default function RealTrust() {
  return (
    <section className="bg-cream">
      <Container className="py-20 md:py-28">
        <Reveal className="mb-14 max-w-xl">
          <h2 className="font-warm-display font-bold text-3xl md:text-4xl lg:text-[2.75rem] leading-[1.1] text-charcoal">
            Good lessons make a difference.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-charcoal/60">
            We don&rsquo;t have a wall of reviews to show you yet &mdash; here&rsquo;s
            what we can tell you honestly about how we teach.
          </p>
        </Reveal>

        <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
          {approach.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.06} className="flex gap-4">
              <span className={`mt-1.5 h-2.5 w-2.5 flex-none rounded-full ${a.tint}`} aria-hidden="true" />
              <div>
                <p className="font-warm-display font-bold text-2xl text-charcoal">{a.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-charcoal/65 max-w-sm">
                  {a.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

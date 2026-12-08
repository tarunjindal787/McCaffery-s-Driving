import Container from "@/components/Container";
import Reveal from "@/components/Reveal";

const points = [
  {
    title: "Taught by local instructors",
    detail: "Who know Emu Plains, Penrith and the Lower Mountains roads.",
  },
  {
    title: "Paced to you, not a syllabus",
    detail: "Beginner, nervous, or test-ready — the lesson plan follows you.",
  },
  {
    title: "Two ways to book",
    detail: "A real enquiry form, or just call us directly. Your choice.",
  },
];

export default function TrustStrip() {
  return (
    <section className="bg-paper border-b border-line-on-light">
      <Container className="py-14 grid gap-10 md:grid-cols-3">
        {points.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <p className="font-display font-bold text-xl text-navy">
              {p.title}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-navy/60">
              {p.detail}
            </p>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}

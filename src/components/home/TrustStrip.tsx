import Container from "@/components/Container";
import Reveal from "@/components/Reveal";

const points = [
  "Local driving lessons",
  "Friendly instruction",
  "Learn at your own pace",
  "Emu Plains and surrounding areas",
];

export default function TrustStrip() {
  return (
    <section className="bg-cream-soft border-b border-line-on-cream">
      <Container className="py-8 md:py-10">
        <Reveal>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-center">
            {points.map((p) => (
              <li
                key={p}
                className="font-warm-display text-sm md:text-base font-semibold text-charcoal/80"
              >
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

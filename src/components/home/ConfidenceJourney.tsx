import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import ParallaxImage from "@/components/ParallaxImage";
import { images } from "@/lib/images";

const stages = [
  {
    label: "Where most lessons start",
    detail: "Quiet residential streets, low traffic, time to get comfortable with the basics.",
    image: images.suburbAerial,
    tint: "bg-sky/50",
  },
  {
    label: "Where confidence takes you",
    detail: "Roundabouts, busier roads and the situations your test — and daily driving — will actually include.",
    image: images.roundaboutAerial,
    tint: "bg-sunshine/50",
  },
];

export default function ConfidenceJourney() {
  return (
    <section className="bg-cream">
      <Container className="py-20 md:py-28">
        <Reveal className="mb-12 max-w-xl">
          <h2 className="font-warm-display font-bold text-3xl md:text-4xl leading-[1.1] text-charcoal">
            Every confident driver covers this same ground.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-charcoal/65">
            Lessons build the same way for everyone — starting quiet, and
            getting busier only once it feels right.
          </p>
        </Reveal>

        <div className="relative grid gap-6 md:grid-cols-2">
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream shadow-[0_8px_24px_-8px_rgba(48,54,48,0.3)] md:flex z-10"
            aria-hidden="true"
          >
            <span className="font-warm-display font-bold text-green-deep">&rarr;</span>
          </div>

          {stages.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="relative h-72 md:h-80 rounded-[2rem] overflow-hidden">
              <ParallaxImage
                src={s.image.src}
                alt={s.image.alt}
                className="h-full w-full"
                strength={20}
                sizes="(min-width: 768px) 50vw, 100vw"
              />
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(0deg, rgba(48,54,48,0.65) 0%, rgba(48,54,48,0.05) 55%, transparent 75%)" }}
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className={`inline-block rounded-full ${s.tint} px-3 py-1 font-warm-display text-xs font-semibold text-charcoal`}>
                  {i === 0 ? "Start" : "Later on"}
                </span>
                <p className="mt-2 font-warm-display font-bold text-xl text-cream">{s.label}</p>
                <p className="mt-1 text-sm text-cream/80 max-w-xs">{s.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

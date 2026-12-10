import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/Button";
import ParallaxImage from "@/components/ParallaxImage";
import { images } from "@/lib/images";

const areas = [
  {
    name: "Emu Plains",
    detail: "Our home base, and where most first lessons start.",
  },
  {
    name: "Penrith",
    detail: "Busier roads and roundabouts once the basics feel solid.",
  },
  {
    name: "Lower Mountains",
    detail: "Hillier roads for learners ready to build on flat-road confidence.",
  },
];

export default function LocalConnection() {
  return (
    <section className="bg-cream-soft">
      <Container className="py-20 md:py-28">
        <Reveal className="relative h-[42vh] md:h-[52vh] rounded-[2rem] overflow-hidden">
          <ParallaxImage
            src={images.blueMountainsLookout.src}
            alt={images.blueMountainsLookout.alt}
            className="h-full w-full"
            strength={26}
            sizes="100vw"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(0deg, rgba(48,54,48,0.55) 0%, rgba(48,54,48,0.05) 55%, transparent 80%)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
            <h2 className="font-warm-display font-bold text-2xl md:text-4xl text-cream max-w-md">
              We know the roads around here.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 md:grid-cols-[1fr_1fr_1fr_auto] md:items-start">
          {areas.map((a, i) => (
            <Reveal key={a.name} delay={i * 0.07}>
              <p className="font-warm-display font-bold text-2xl text-charcoal">{a.name}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-charcoal/65 max-w-[14rem]">
                {a.detail}
              </p>
            </Reveal>
          ))}
          <Reveal delay={0.2} className="md:pt-1">
            <Button href="/service-areas" variant="warm-outline">
              Explore Service Areas
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

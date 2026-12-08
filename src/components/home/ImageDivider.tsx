import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import ParallaxImage from "@/components/ParallaxImage";
import { images } from "@/lib/images";

export default function ImageDivider() {
  return (
    <section className="relative h-[50vh] md:h-[64vh] overflow-hidden">
      <ParallaxImage
        src={images.treeLinedRoad.src}
        alt={images.treeLinedRoad.alt}
        className="absolute inset-0 h-full w-full"
        priority
      />
      <div className="absolute inset-0 bg-navy-deep/50" />
      <Container className="relative flex h-full items-end pb-14">
        <Reveal>
          <p className="font-display font-bold text-2xl md:text-4xl text-paper max-w-lg">
            Real roads. Real conditions. Real confidence.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}

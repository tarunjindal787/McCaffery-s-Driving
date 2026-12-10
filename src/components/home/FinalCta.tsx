import Container from "@/components/Container";
import { Button } from "@/components/Button";
import ParallaxImage from "@/components/ParallaxImage";
import { business } from "@/lib/business";
import { images } from "@/lib/images";

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <ParallaxImage
          src={images.countryRoadSunset.src}
          alt={images.countryRoadSunset.alt}
          className="h-full w-full"
          strength={20}
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(48,54,48,0.55) 0%, rgba(48,54,48,0.65) 100%)",
          }}
        />
      </div>

      <Container className="relative py-24 md:py-32 text-center">
        <h2 className="font-warm-display font-bold text-3xl md:text-5xl leading-[1.1] text-cream max-w-2xl mx-auto">
          Your next adventure starts behind the wheel.
        </h2>
        <p className="mt-5 max-w-xl mx-auto text-base md:text-lg text-cream/80">
          Let&rsquo;s make your first step towards confident driving a happy
          one.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Button href="/book-a-lesson" variant="warm-primary">
            Book a Driving Lesson
          </Button>
          <Button href={business.phoneHref} variant="warm-outline-on-photo">
            Call {business.phone}
          </Button>
        </div>
      </Container>
    </section>
  );
}

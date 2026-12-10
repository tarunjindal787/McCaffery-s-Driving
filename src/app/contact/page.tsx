import type { Metadata } from "next";
import { Phone, MapPin } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/Button";
import ParallaxImage from "@/components/ParallaxImage";
import EnquiryForm from "@/components/EnquiryForm";
import { business } from "@/lib/business";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with McCaffery's Driving School — Emu Plains, Penrith and the Lower Mountains, NSW.",
};

const mapQuery = encodeURIComponent(
  `${business.address.street}, ${business.address.suburb} ${business.address.state} ${business.address.postcode}, ${business.address.country}`
);

export default function ContactPage() {
  return (
    <>
      {/* Hero — compact */}
      <section className="relative overflow-hidden bg-cream">
        <Container className="relative grid gap-10 pt-14 pb-10 md:pt-20 md:pb-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <Reveal>
            <h1 className="font-warm-display font-bold text-[clamp(1.9rem,4vw,2.9rem)] leading-[1.1] text-charcoal max-w-md">
              Let&rsquo;s get you on the road.
            </h1>
            <p className="mt-5 max-w-md text-base md:text-lg leading-relaxed text-charcoal/70">
              Have a question about driving lessons? Not sure where to
              start? We&rsquo;d love to help you find the right next step.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="relative h-44 md:h-56 rounded-[2rem] overflow-hidden">
            <ParallaxImage
              src={images.instructorTestPrep.src}
              alt={images.instructorTestPrep.alt}
              className="h-full w-full"
              priority
              strength={16}
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
          </Reveal>
        </Container>
      </section>

      {/* Say hello / send an enquiry */}
      <section className="bg-cream-soft">
        <Container className="py-16 md:py-20 grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal>
            <h2 className="font-warm-display font-bold text-2xl text-charcoal">Say hello.</h2>

            <div className="mt-8 space-y-7">
              <div>
                <p className="font-warm-display font-semibold text-xs uppercase tracking-wide text-charcoal/45 mb-1.5">
                  Phone
                </p>
                <a
                  href={business.phoneHref}
                  className="inline-flex items-center gap-2 font-warm-display text-xl font-bold text-green-deep"
                >
                  <Phone size={18} strokeWidth={2.25} />
                  {business.phone}
                </a>
              </div>

              <div>
                <p className="font-warm-display font-semibold text-xs uppercase tracking-wide text-charcoal/45 mb-1.5">
                  Address
                </p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 text-base text-charcoal/80 hover:text-green transition-colors"
                >
                  <MapPin size={17} strokeWidth={2} className="mt-0.5 flex-none text-charcoal/40" />
                  <span>
                    {business.address.street}
                    <br />
                    {business.address.suburb} {business.address.state}{" "}
                    {business.address.postcode}
                  </span>
                </a>
              </div>

              <div>
                <p className="font-warm-display font-semibold text-xs uppercase tracking-wide text-charcoal/45 mb-1.5">
                  Service areas
                </p>
                <p className="text-base text-charcoal/80">
                  {business.serviceAreas.join(", ")}
                </p>
              </div>

              <div>
                <p className="font-warm-display font-semibold text-xs uppercase tracking-wide text-charcoal/45 mb-1.5">
                  Facebook
                </p>
                <a
                  href={business.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base text-charcoal/80 underline underline-offset-2 hover:text-green transition-colors"
                >
                  facebook.com/McCafferysDrivingSchool
                </a>
              </div>
            </div>

            <div className="mt-8 relative h-36 w-full max-w-xs rounded-2xl overflow-hidden">
              <ParallaxImage
                src={images.handsOnWheel.src}
                alt={images.handsOnWheel.alt}
                className="h-full w-full"
                strength={12}
                sizes="20rem"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="font-warm-display font-bold text-2xl text-charcoal mb-6">
              Send an enquiry.
            </h2>
            <EnquiryForm kind="contact" />
            <p className="mt-4 text-sm text-charcoal/55">
              We&rsquo;ll be happy to help you work out where to begin.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Location */}
      <section className="bg-cream">
        <Container className="py-16 md:py-20">
          <Reveal className="mb-8 max-w-lg">
            <h2 className="font-warm-display font-bold text-2xl md:text-3xl text-charcoal">
              Find us in Emu Plains.
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="relative overflow-hidden rounded-[1.75rem] border border-line-on-cream shadow-[0_18px_50px_-28px_rgba(48,54,48,0.3)]">
            <iframe
              title="McCaffery's Driving School location"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              className="h-[340px] w-full bg-cream-soft"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 right-4 rounded-full bg-cream/95 px-5 py-2.5 font-warm-display text-xs font-semibold text-charcoal backdrop-blur-sm hover:text-green transition-colors shadow"
            >
              Open in Google Maps &rarr;
            </a>
          </Reveal>
        </Container>
      </section>

      {/* Final CTA */}
      <section className="bg-cream-soft">
        <Container className="py-16 md:py-20 text-center">
          <Reveal>
            <h2 className="font-warm-display font-bold text-3xl md:text-4xl text-charcoal max-w-xl mx-auto">
              Your driving journey can start with a simple hello.
            </h2>
            <div className="mt-8">
              <Button href={business.phoneHref} variant="warm-primary">
                Call Us Today
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

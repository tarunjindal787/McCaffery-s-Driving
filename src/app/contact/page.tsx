import type { Metadata } from "next";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import EnquiryForm from "@/components/EnquiryForm";
import { business } from "@/lib/business";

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
      <section className="bg-navy-deep pt-20 pb-16 md:pt-28">
        <Container className="grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal>
            <h1 className="font-display font-extrabold text-[clamp(2.25rem,5vw,4rem)] leading-[0.98] text-paper max-w-md">
              Get in touch.
            </h1>

            <div className="mt-10 space-y-8">
              <div>
                <p className="font-display font-semibold text-sm uppercase tracking-wide text-metal mb-2">
                  Phone
                </p>
                <a
                  href={business.phoneHref}
                  className="font-display text-2xl font-bold text-lime"
                >
                  {business.phone}
                </a>
              </div>

              <div>
                <p className="font-display font-semibold text-sm uppercase tracking-wide text-metal mb-2">
                  Address
                </p>
                <p className="text-base text-paper/80">
                  {business.address.street}
                  <br />
                  {business.address.suburb} {business.address.state}{" "}
                  {business.address.postcode}
                </p>
              </div>

              <div>
                <p className="font-display font-semibold text-sm uppercase tracking-wide text-metal mb-2">
                  Service areas
                </p>
                <p className="text-base text-paper/80">
                  {business.serviceAreas.join(", ")}
                </p>
              </div>

              <div>
                <p className="font-display font-semibold text-sm uppercase tracking-wide text-metal mb-2">
                  Facebook
                </p>
                <a
                  href={business.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base text-paper/80 underline underline-offset-2 hover:text-lime"
                >
                  facebook.com/McCafferysDrivingSchool
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <EnquiryForm kind="contact" />
          </Reveal>
        </Container>
      </section>

      <section className="bg-navy-deep pb-20">
        <Container>
          <Reveal className="relative overflow-hidden rounded-3xl border border-line-on-dark">
            <iframe
              title="McCaffery's Driving School location"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              className="h-[420px] w-full bg-navy-raised"
              style={{ border: 0, filter: "invert(0.92) hue-rotate(180deg)" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 right-4 rounded-full bg-navy-deep/90 px-5 py-2.5 text-xs font-display font-semibold uppercase tracking-wide text-paper backdrop-blur-sm hover:text-lime"
            >
              Open in Google Maps &rarr;
            </a>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Container from "@/components/Container";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How McCaffery's Driving School handles your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-navy-deep py-20 md:py-28">
      <Container className="max-w-3xl">
        <h1 className="font-display font-extrabold text-4xl md:text-5xl text-paper">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-metal">
          Last updated: 2026. This is a general-purpose policy template —
          please have it reviewed by a qualified professional before relying
          on it as your official policy.
        </p>

        <div className="mt-12 space-y-10 text-sm leading-relaxed text-paper/70">
          <section>
            <h2 className="font-display font-bold text-lg text-paper mb-3">
              What we collect
            </h2>
            <p>
              When you enquire about a lesson or contact us through this
              website, we collect the details you provide &mdash; typically
              your name, phone number, email address, and any message or
              lesson preferences you share.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-paper mb-3">
              How we use it
            </h2>
            <p>
              We use your details only to respond to your enquiry, arrange
              lessons, and communicate with you about your booking. We do
              not sell or share your information with third parties for
              marketing purposes.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-paper mb-3">
              How long we keep it
            </h2>
            <p>
              We retain enquiry and booking details for as long as
              reasonably necessary to provide our services and meet any
              legal or accounting obligations.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-paper mb-3">
              Your rights
            </h2>
            <p>
              You can ask us what information we hold about you, request a
              correction, or ask us to delete it, by contacting us directly
              using the details below.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-paper mb-3">
              Contact us
            </h2>
            <p>
              {business.name}, {business.address.street},{" "}
              {business.address.suburb} {business.address.state}{" "}
              {business.address.postcode} &mdash; {business.phone}
            </p>
          </section>
        </div>
      </Container>
    </section>
  );
}

import type { Metadata } from "next";
import Container from "@/components/Container";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms and conditions for lessons with McCaffery's Driving School.",
};

export default function TermsPage() {
  return (
    <section className="bg-navy-deep py-20 md:py-28">
      <Container className="max-w-3xl">
        <h1 className="font-display font-extrabold text-4xl md:text-5xl text-paper">
          Terms and Conditions
        </h1>
        <p className="mt-4 text-sm text-metal">
          Last updated: 2026. This is a general-purpose terms template —
          please have it reviewed by a qualified professional, and updated
          with your actual booking, cancellation and payment policies,
          before relying on it.
        </p>

        <div className="mt-12 space-y-10 text-sm leading-relaxed text-paper/70">
          <section>
            <h2 className="font-display font-bold text-lg text-paper mb-3">
              Bookings and enquiries
            </h2>
            <p>
              Submitting a booking or contact form is an enquiry, not a
              confirmed lesson. We&rsquo;ll follow up directly to confirm
              details, timing, and availability.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-paper mb-3">
              Cancellations
            </h2>
            <p>
              [Placeholder &mdash; confirm the business&rsquo;s actual
              cancellation and reschedule policy, including any notice
              period or fee, before publishing.]
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-paper mb-3">
              Payment
            </h2>
            <p>
              [Placeholder &mdash; confirm accepted payment methods and
              timing (e.g. paid per lesson, or package paid upfront) before
              publishing.]
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-paper mb-3">
              Learner responsibilities
            </h2>
            <p>
              Learners must hold a valid learner or provisional licence as
              required by NSW law for the lesson type booked, and must
              disclose any relevant medical or licensing conditions.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-paper mb-3">
              Contact
            </h2>
            <p>
              Questions about these terms can be directed to {business.name}{" "}
              on {business.phone}.
            </p>
          </section>
        </div>
      </Container>
    </section>
  );
}

"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { submitEnquiry, type EnquiryKind, type EnquiryState } from "@/lib/enquiries";
import { lessonServices, business } from "@/lib/business";

const initialState: EnquiryState = { status: "idle" };

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center rounded-full bg-lime px-8 py-4 font-display font-semibold text-sm uppercase tracking-wide text-navy-deep shadow-[0_10px_24px_-10px_rgba(198,255,61,0.55)] transition-colors hover:bg-lime-deep disabled:opacity-60"
    >
      {pending ? "Sending…" : label}
    </button>
  );
}

const fieldClass =
  "w-full rounded-xl border border-line-on-dark bg-navy-deep px-4 py-3 text-sm text-paper placeholder:text-metal-dim focus:border-lime";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-metal">
        {label}
      </span>
      {children}
    </label>
  );
}

export default function EnquiryForm({ kind }: { kind: EnquiryKind }) {
  const action = submitEnquiry.bind(null, kind);
  const [state, formAction] = useActionState(action, initialState);

  if (state.status === "success" || state.status === "no-backend") {
    return (
      <div className="rounded-3xl border border-line-on-dark bg-navy-raised p-8 md:p-10">
        <p
          className={`font-display font-bold text-xl ${state.status === "success" ? "text-lime" : "text-paper"}`}
        >
          {state.status === "success" ? "Enquiry sent" : "Give us a call instead"}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-paper/70">
          {state.message}
        </p>
        {state.status === "no-backend" ? (
          <a
            href={business.phoneHref}
            className="mt-5 inline-flex items-center justify-center rounded-full bg-lime px-7 py-3.5 font-display font-semibold text-sm uppercase tracking-wide text-navy-deep"
          >
            Call {business.phone}
          </a>
        ) : null}
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-6">
      {/* Honeypot field — hidden from real visitors, catches simple bots. */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full name">
          <input required name="name" className={fieldClass} placeholder="Jordan Lee" />
        </Field>
        <Field label="Phone number">
          <input
            required
            name="phone"
            type="tel"
            className={fieldClass}
            placeholder="04xx xxx xxx"
          />
        </Field>
      </div>

      <Field label="Email">
        <input name="email" type="email" className={fieldClass} placeholder="you@example.com" />
      </Field>

      {kind === "booking" ? (
        <>
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Preferred lesson type">
              <select name="lessonType" className={fieldClass} defaultValue="">
                <option value="" disabled>
                  Select a lesson type
                </option>
                {lessonServices.map((l) => (
                  <option key={l.slug} value={l.name}>
                    {l.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Driving experience">
              <select name="experience" className={fieldClass} defaultValue="">
                <option value="" disabled>
                  Select one
                </option>
                <option>Complete beginner</option>
                <option>Some experience, nervous</option>
                <option>Learner, building experience</option>
                <option>Licensed, returning after a break</option>
              </select>
            </Field>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Preferred date">
              <input name="preferredDate" type="date" className={fieldClass} />
            </Field>
            <Field label="Preferred time">
              <input name="preferredTime" type="time" className={fieldClass} />
            </Field>
          </div>

          <Field label="Pickup suburb">
            <input
              name="pickupSuburb"
              className={fieldClass}
              placeholder="e.g. Emu Plains"
            />
          </Field>
        </>
      ) : null}

      <Field label={kind === "booking" ? "Additional message" : "Message"}>
        <textarea
          name="message"
          rows={4}
          className={fieldClass}
          placeholder={
            kind === "booking"
              ? "Anything else we should know?"
              : "How can we help?"
          }
        />
      </Field>

      <p className="text-xs leading-relaxed text-metal">
        We only use these details to respond to your enquiry — never shared
        with anyone else.
      </p>

      <SubmitButton label={kind === "booking" ? "Send Booking Enquiry" : "Send Message"} />
    </form>
  );
}

"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { motion, useReducedMotion } from "motion/react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { submitEnquiry, type EnquiryKind, type EnquiryState } from "@/lib/enquiries";
import { lessonServices, business } from "@/lib/business";

const initialState: EnquiryState = { status: "idle" };

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center rounded-full bg-green px-8 py-4 font-warm-display font-semibold text-sm text-cream shadow-[0_10px_24px_-10px_rgba(102,140,99,0.45)] transition-colors hover:bg-green-deep disabled:opacity-60"
    >
      {pending ? "Sending…" : label}
    </button>
  );
}

const fieldClass =
  "w-full rounded-xl border border-line-on-cream bg-cream-soft px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/35 focus:border-green focus:outline-none transition-colors";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-warm-display text-xs font-semibold uppercase tracking-wide text-charcoal/50">
        {label}
      </span>
      {children}
    </label>
  );
}

export default function EnquiryForm({ kind }: { kind: EnquiryKind }) {
  const action = submitEnquiry.bind(null, kind);
  const [state, formAction] = useActionState(action, initialState);
  const reducedMotion = useReducedMotion();

  if (state.status === "success" || state.status === "no-backend") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-[1.75rem] bg-cream p-8 md:p-10 shadow-[0_18px_50px_-24px_rgba(48,54,48,0.25)]"
      >
        <div className="flex items-center gap-3">
          {state.status === "success" ? (
            <CheckCircle2 size={26} strokeWidth={2} className="flex-none text-green" />
          ) : (
            <AlertCircle size={26} strokeWidth={2} className="flex-none text-sunshine" />
          )}
          <p className="font-warm-display font-bold text-xl text-charcoal">
            {state.status === "success" ? "Enquiry sent" : "Give us a call instead"}
          </p>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{state.message}</p>
        {state.status === "no-backend" ? (
          <a
            href={business.phoneHref}
            className="mt-5 inline-flex items-center justify-center rounded-full bg-green px-7 py-3.5 font-warm-display font-semibold text-sm text-cream hover:bg-green-deep transition-colors"
          >
            Call {business.phone}
          </a>
        ) : null}
      </motion.div>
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

      {state.status === "error" ? (
        <div className="flex items-start gap-2.5 rounded-xl bg-sunshine/30 px-4 py-3 text-sm text-charcoal">
          <AlertCircle size={16} strokeWidth={2.25} className="mt-0.5 flex-none" />
          {state.message}
        </div>
      ) : null}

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

      <Field label="What type of lesson are you interested in?">
        <select name="lessonType" className={fieldClass} defaultValue="">
          <option value="">Not sure yet / general enquiry</option>
          {lessonServices.map((l) => (
            <option key={l.slug} value={l.name}>
              {l.name}
            </option>
          ))}
        </select>
      </Field>

      {kind === "booking" ? (
        <>
          <div className="grid gap-6 sm:grid-cols-2">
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
            <Field label="Pickup suburb">
              <input
                name="pickupSuburb"
                className={fieldClass}
                placeholder="e.g. Emu Plains"
              />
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

      <p className="text-xs leading-relaxed text-charcoal/45">
        We only use these details to respond to your enquiry — never shared
        with anyone else.
      </p>

      <SubmitButton label={kind === "booking" ? "Send Booking Enquiry" : "Send My Enquiry"} />
    </form>
  );
}

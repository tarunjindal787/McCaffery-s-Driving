"use server";

import { Resend } from "resend";
import { business } from "./business";

export type EnquiryKind = "booking" | "contact";

export type EnquiryState = {
  status: "idle" | "success" | "no-backend" | "error";
  message?: string;
};

function str(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

export async function submitEnquiry(
  kind: EnquiryKind,
  _prev: EnquiryState,
  formData: FormData
): Promise<EnquiryState> {
  // Honeypot — real users never fill this hidden field in.
  if (str(formData.get("company"))) {
    return { status: "success" };
  }

  const name = str(formData.get("name"));
  const phone = str(formData.get("phone"));
  const email = str(formData.get("email"));
  const message = str(formData.get("message"));

  if (!name || !phone) {
    return {
      status: "error",
      message: "Please provide at least your name and phone number.",
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toAddress = process.env.ENQUIRY_TO_EMAIL;

  if (!apiKey || !toAddress) {
    // No production backend configured in this environment. Rather than
    // falsely claiming the enquiry was sent, tell the visitor honestly.
    return {
      status: "no-backend",
      message: `Online enquiries aren't connected yet — please call us directly on ${business.phone} and we'll help right away.`,
    };
  }

  try {
    const resend = new Resend(apiKey);
    const fields = Object.fromEntries(formData.entries());

    await resend.emails.send({
      from: "McCaffery's Driving School <enquiries@mccafferysdrivingschool.com.au>",
      to: toAddress,
      replyTo: email || undefined,
      subject:
        kind === "booking"
          ? `New lesson booking enquiry — ${name}`
          : `New contact enquiry — ${name}`,
      text: Object.entries(fields)
        .filter(([key]) => key !== "company")
        .map(([key, value]) => `${key}: ${value}`)
        .join("\n"),
    });

    return {
      status: "success",
      message:
        kind === "booking"
          ? "Thanks — your enquiry is through. We'll be in touch to confirm your lesson shortly."
          : "Thanks — your message is through. We'll get back to you shortly.",
    };
  } catch {
    return {
      status: "error",
      message: `Something went wrong sending that. Please call us on ${business.phone} instead.`,
    };
  }
}

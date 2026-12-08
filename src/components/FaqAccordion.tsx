"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { type Faq } from "@/lib/business";

export default function FaqAccordion({
  items,
  tone = "dark",
}: {
  items: Faq[];
  tone?: "dark" | "light";
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const border = tone === "dark" ? "border-line-on-dark" : "border-line-on-light";
  const heading = tone === "dark" ? "text-paper" : "text-navy";
  const body = tone === "dark" ? "text-paper/65" : "text-navy/60";

  return (
    <div className={`border-t ${border}`}>
      {items.map((item, i) => {
        const open = openIndex === i;
        return (
          <div key={item.question} className={`border-b ${border}`}>
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : i)}
              aria-expanded={open}
              className="flex w-full items-center justify-between gap-6 py-6 text-left"
            >
              <span className={`font-display font-semibold text-lg ${heading}`}>
                {item.question}
              </span>
              <Plus
                size={18}
                strokeWidth={2.25}
                aria-hidden="true"
                className={`flex-none text-lime transition-transform duration-200 ${open ? "rotate-45" : ""}`}
              />
            </button>
            {open ? (
              <p className={`pb-6 max-w-2xl text-sm leading-relaxed ${body}`}>
                {item.answer}
              </p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

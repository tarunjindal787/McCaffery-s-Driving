"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { nav, business } from "@/lib/business";
import { Button } from "./Button";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line-on-cream bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 md:px-10">
        <Link
          href="/"
          className="font-warm-display font-bold text-lg text-charcoal"
          onClick={() => setOpen(false)}
        >
          McCaffery&rsquo;s
          <span className="text-green">.</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {nav
            .filter((item) => item.href !== "/")
            .map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-warm-display text-sm font-medium text-charcoal/75 hover:text-green transition-colors"
              >
                {item.label}
              </Link>
            ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href={business.phoneHref}
            className="inline-flex items-center gap-2 font-warm-display text-sm font-semibold text-charcoal/85 hover:text-green transition-colors"
          >
            <Phone size={15} strokeWidth={2.25} />
            {business.phone}
          </a>
          <Button href="/book-a-lesson" variant="warm-primary" className="px-5 py-2.5 text-[0.85rem]">
            Book a Lesson
          </Button>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden flex h-10 w-10 items-center justify-center text-charcoal"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open ? (
        <div className="lg:hidden border-t border-line-on-cream bg-cream px-6 py-6">
          <nav className="flex flex-col gap-1">
            {nav
              .filter((item) => item.href !== "/")
              .map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="font-warm-display py-3 text-base font-medium text-charcoal/85 border-b border-line-on-cream last:border-0"
                >
                  {item.label}
                </Link>
              ))}
          </nav>
          <div className="mt-6 flex flex-col gap-3">
            <a
              href={business.phoneHref}
              className="inline-flex items-center justify-center gap-2 font-warm-display text-center text-sm font-semibold text-charcoal py-2"
            >
              <Phone size={16} strokeWidth={2.25} />
              Call {business.phone}
            </a>
            <Button href="/book-a-lesson" variant="warm-primary" className="w-full">
              Book a Lesson
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}

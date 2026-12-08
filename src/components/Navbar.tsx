"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { nav, business } from "@/lib/business";
import { Button } from "./Button";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        solid
          ? "border-line-on-dark bg-navy-deep/85 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 md:px-10">
        <Link
          href="/"
          className="font-display font-extrabold text-lg tracking-tight text-paper"
          onClick={() => setOpen(false)}
        >
          McCaffery&rsquo;s
          <span className="text-lime">.</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {nav
            .filter((item) => item.href !== "/")
            .map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-paper/80 hover:text-lime transition-colors"
              >
                {item.label}
              </Link>
            ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href={business.phoneHref}
            className="inline-flex items-center gap-2 text-sm font-semibold text-paper/90 hover:text-lime transition-colors"
          >
            <Phone size={15} strokeWidth={2.25} />
            {business.phone}
          </a>
          <Button href="/book-a-lesson" variant="primary" className="px-5 py-2.5 text-xs">
            Book a Lesson
          </Button>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden flex h-10 w-10 items-center justify-center text-paper"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open ? (
        <div className="lg:hidden border-t border-line-on-dark bg-navy-deep px-6 py-6">
          <nav className="flex flex-col gap-1">
            {nav
              .filter((item) => item.href !== "/")
              .map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="py-3 text-base font-medium text-paper/85 border-b border-line-on-dark last:border-0"
                >
                  {item.label}
                </Link>
              ))}
          </nav>
          <div className="mt-6 flex flex-col gap-3">
            <a
              href={business.phoneHref}
              className="inline-flex items-center justify-center gap-2 text-center text-sm font-semibold text-paper py-2"
            >
              <Phone size={16} strokeWidth={2.25} />
              Call {business.phone}
            </a>
            <Button href="/book-a-lesson" variant="primary" className="w-full">
              Book a Lesson
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}

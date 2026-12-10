"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X, Phone } from "lucide-react";
import { nav, business } from "@/lib/business";
import { Button } from "./Button";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-line-on-cream bg-cream/95 backdrop-blur-md">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 items-center gap-4 px-6 py-4 md:px-10 lg:grid-cols-[auto_1fr_auto]">
        <Link
          href="/"
          className="justify-self-start shrink-0 whitespace-nowrap font-warm-display font-bold text-lg text-charcoal"
          onClick={() => setOpen(false)}
        >
          McCaffery&rsquo;s
          <span className="text-green">.</span>
        </Link>

        <nav className="hidden lg:flex items-center justify-self-center gap-4 lg:gap-6">
          {nav
            .filter((item) => item.href !== "/")
            .map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative shrink-0 whitespace-nowrap font-warm-display text-sm font-medium transition-colors ${
                    active ? "text-green" : "text-charcoal/75 hover:text-green"
                  }`}
                >
                  {item.label}
                  {active ? (
                    <span className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full bg-green" aria-hidden="true" />
                  ) : null}
                </Link>
              );
            })}
        </nav>

        <div className="hidden lg:flex shrink-0 items-center justify-self-end gap-4">
          <a
            href={business.phoneHref}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-warm-display text-sm font-semibold text-charcoal/85 hover:text-green transition-colors"
          >
            <Phone size={15} strokeWidth={2.25} />
            {business.phone}
          </a>
          <Button href="/book-a-lesson" variant="warm-primary" className="shrink-0 whitespace-nowrap px-5 py-2.5 text-[0.85rem]">
            Book a Lesson
          </Button>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden flex h-11 w-11 items-center justify-center justify-self-end text-charcoal"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden border-t border-line-on-cream bg-cream"
          >
            <div className="px-6 py-6">
              <nav className="flex flex-col gap-1">
                {nav
                  .filter((item) => item.href !== "/")
                  .map((item) => {
                    const active = isActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`font-warm-display py-3 text-base font-medium border-b border-line-on-cream last:border-0 ${
                          active ? "text-green" : "text-charcoal/85"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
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
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

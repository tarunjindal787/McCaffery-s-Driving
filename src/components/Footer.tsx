import Link from "next/link";
import { Phone, MapPin, ArrowRight } from "lucide-react";
import { business, nav, legalNav } from "@/lib/business";

function FacebookMark() {
  return (
    <svg viewBox="0 0 24 24" width={15} height={15} fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-8.1h2.7l.4-3.2h-3.1V7.6c0-.9.3-1.6 1.6-1.6h1.7V3.1C16.5 3 15.5 3 14.4 3c-2.4 0-4 1.4-4 4.1v2.6H7.7v3.2h2.7V21h3.1Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-line-on-charcoal bg-charcoal">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-16 grid gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="font-warm-display font-bold text-2xl text-cream">
            McCaffery&rsquo;s<span className="text-sunshine">.</span>
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/60">
            Learn with confidence. Real-world driving lessons across Emu
            Plains, Penrith and the Lower Mountains, NSW.
          </p>
          <div className="mt-6 flex gap-4 text-sm">
            <a
              href={business.phoneHref}
              className="inline-flex items-center gap-2 text-cream/90 font-semibold hover:text-sunshine"
            >
              <Phone size={15} strokeWidth={2.25} />
              {business.phone}
            </a>
          </div>
        </div>

        <div>
          <p className="font-warm-display text-xs font-semibold uppercase tracking-[0.2em] text-cream/50 mb-5">
            Site
          </p>
          <ul className="space-y-3 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-cream/75 hover:text-sunshine transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/book-a-lesson"
                className="text-cream/75 hover:text-sunshine transition-colors"
              >
                Book a Lesson
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-warm-display text-xs font-semibold uppercase tracking-[0.2em] text-cream/50 mb-5">
            Find us
          </p>
          <p className="flex gap-2 text-sm text-cream/75 leading-relaxed">
            <MapPin size={16} strokeWidth={2} className="mt-0.5 flex-none text-cream/50" />
            <span>
              {business.address.street}
              <br />
              {business.address.suburb} {business.address.state}{" "}
              {business.address.postcode}
            </span>
          </p>
          <a
            href={business.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm text-cream/75 hover:text-sunshine transition-colors"
          >
            <FacebookMark />
            Facebook
            <ArrowRight size={14} />
          </a>
        </div>
      </div>
      <div className="border-t border-line-on-charcoal py-6">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-cream/40">
            &copy; 2026 McCaffery&rsquo;s Driving School. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs">
            {legalNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-cream/40 hover:text-sunshine transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

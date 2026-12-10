import Link from "next/link";
import { Phone, MapPin, ArrowRight } from "lucide-react";
import { business, legalNav } from "@/lib/business";

function FacebookMark() {
  return (
    <svg viewBox="0 0 24 24" width={15} height={15} fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-8.1h2.7l.4-3.2h-3.1V7.6c0-.9.3-1.6 1.6-1.6h1.7V3.1C16.5 3 15.5 3 14.4 3c-2.4 0-4 1.4-4 4.1v2.6H7.7v3.2h2.7V21h3.1Z" />
    </svg>
  );
}

const exploreLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/driving-lessons", label: "Driving Lessons" },
  { href: "/drive-ready", label: "Drive Ready" },
];

const usefulLinks = [
  { href: "/service-areas", label: "Service Areas" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
  ...legalNav,
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t-2 border-green/25 bg-cream-soft">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky/25 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1400px] px-6 md:px-10 py-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div>
          <p className="font-warm-display font-bold text-2xl text-charcoal">
            McCaffery&rsquo;s<span className="text-green">.</span>
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-charcoal/60">
            Helping local learners feel comfortable, confident and ready for
            the road.
          </p>
        </div>

        <div>
          <p className="font-warm-display text-xs font-semibold uppercase tracking-[0.15em] text-charcoal/45 mb-5">
            Explore
          </p>
          <ul className="space-y-3 text-sm">
            {exploreLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-charcoal/70 hover:text-green transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-warm-display text-xs font-semibold uppercase tracking-[0.15em] text-charcoal/45 mb-5">
            Useful links
          </p>
          <ul className="space-y-3 text-sm">
            {usefulLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-charcoal/70 hover:text-green transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-warm-display text-xs font-semibold uppercase tracking-[0.15em] text-charcoal/45 mb-5">
            Get in touch
          </p>
          <a
            href={business.phoneHref}
            className="inline-flex items-center gap-2 text-sm text-charcoal/80 font-semibold hover:text-green transition-colors"
          >
            <Phone size={15} strokeWidth={2.25} />
            {business.phone}
          </a>
          <p className="mt-4 flex gap-2 text-sm text-charcoal/70 leading-relaxed">
            <MapPin size={16} strokeWidth={2} className="mt-0.5 flex-none text-charcoal/40" />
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
            className="mt-4 inline-flex items-center gap-2 text-sm text-charcoal/70 hover:text-green transition-colors"
          >
            <FacebookMark />
            Facebook
            <ArrowRight size={14} />
          </a>
        </div>
      </div>

      <div className="relative border-t border-line-on-cream py-6">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 flex flex-wrap items-center justify-between gap-3">
          <p className="font-warm-display text-sm text-charcoal/60">
            Here&rsquo;s to happier, more confident journeys.
          </p>
          <p className="text-xs text-charcoal/40">
            &copy; {year} McCaffery&rsquo;s Driving School. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

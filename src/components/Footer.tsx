import Link from "next/link";
import { business, nav } from "@/lib/business";

export default function Footer() {
  return (
    <footer className="border-t border-line-on-dark bg-navy-deep">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-16 grid gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="font-display font-extrabold text-2xl text-paper">
            McCaffery&rsquo;s<span className="text-lime">.</span>
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-metal">
            Learn with confidence. Real-world driving lessons across Emu
            Plains, Penrith and the Lower Mountains, NSW.
          </p>
          <div className="mt-6 flex gap-4 text-sm">
            <a
              href={business.phoneHref}
              className="text-paper/90 font-semibold hover:text-lime"
            >
              {business.phone}
            </a>
          </div>
        </div>

        <div>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-metal mb-5">
            Site
          </p>
          <ul className="space-y-3 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-paper/75 hover:text-lime transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/book-a-lesson"
                className="text-paper/75 hover:text-lime transition-colors"
              >
                Book a Lesson
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-metal mb-5">
            Find us
          </p>
          <p className="text-sm text-paper/75 leading-relaxed">
            {business.address.street}
            <br />
            {business.address.suburb} {business.address.state}{" "}
            {business.address.postcode}
          </p>
          <a
            href={business.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm text-paper/75 hover:text-lime transition-colors"
          >
            Facebook &rarr;
          </a>
        </div>
      </div>
      <div className="border-t border-line-on-dark py-6">
        <p className="mx-auto max-w-[1400px] px-6 md:px-10 text-xs text-metal-dim">
          &copy; 2026 McCaffery&rsquo;s Driving School. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

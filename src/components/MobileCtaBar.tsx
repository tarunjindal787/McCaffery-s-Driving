import { Phone } from "lucide-react";
import { business } from "@/lib/business";
import { Button } from "./Button";

export default function MobileCtaBar() {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 flex gap-3 border-t border-line-on-cream bg-cream/95 backdrop-blur-md px-4 py-3">
      <a
        href={business.phoneHref}
        className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-charcoal/25 py-3 text-sm font-warm-display font-semibold text-charcoal"
      >
        <Phone size={15} strokeWidth={2.25} />
        Call Now
      </a>
      <Button href="/book-a-lesson" variant="warm-primary" className="flex-1">
        Book
      </Button>
    </div>
  );
}

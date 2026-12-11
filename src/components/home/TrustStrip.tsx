import { MapPin, Heart, Clock, PhoneCall } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";

const points = [
  { icon: MapPin, label: "Based in Emu Plains" },
  { icon: Heart, label: "Friendly instruction" },
  { icon: Clock, label: "Learn at your own pace" },
  { icon: PhoneCall, label: "Book online or by phone" },
];

export default function TrustStrip() {
  return (
    <section className="bg-cream-soft border-b border-line-on-cream">
      <Container className="py-7 md:py-8">
        <Reveal>
          <ul className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
            {points.map((p) => (
              <li
                key={p.label}
                className="inline-flex items-center gap-2 rounded-full border border-line-on-cream bg-cream px-4 py-2 font-warm-display text-sm font-semibold text-charcoal/80"
              >
                <p.icon size={15} strokeWidth={2.25} className="flex-none text-green-deep" />
                {p.label}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

import Link from "next/link";
import { type ReactNode } from "react";

type Variant =
  | "primary"
  | "secondary"
  | "ghost-dark"
  | "ghost-light"
  | "solid-dark"
  | "warm-primary"
  | "warm-outline"
  | "warm-outline-on-photo";

const variants: Record<Variant, string> = {
  primary:
    "bg-lime text-navy-deep hover:bg-lime-deep shadow-[0_10px_24px_-10px_rgba(198,255,61,0.55)]",
  secondary:
    "bg-transparent text-paper border border-paper/40 hover:border-lime hover:text-lime",
  "ghost-dark":
    "bg-transparent text-navy border border-navy/30 hover:border-navy hover:bg-navy hover:text-paper",
  "ghost-light":
    "bg-transparent text-paper border border-paper/40 hover:bg-paper hover:text-navy",
  "solid-dark": "bg-navy-deep text-paper border border-navy-deep hover:bg-navy",
  // Warm-direction variants (homepage only, see DESIGN.md addendum).
  "warm-primary":
    "bg-green text-cream hover:bg-green-deep shadow-[0_10px_24px_-10px_rgba(102,140,99,0.45)]",
  "warm-outline":
    "bg-transparent text-charcoal border border-charcoal/25 hover:border-green hover:text-green",
  "warm-outline-on-photo":
    "bg-cream/90 text-charcoal border border-cream/90 hover:bg-cream",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 transition-colors duration-200";

// The original system's buttons are uppercase/wide-tracked Unbounded; the
// warm variants use Quicksand in normal sentence case — shouty uppercase
// reads corporate, not like a friendly local business.
const isWarm = (v: Variant) => v.startsWith("warm-");
const textStyle = (v: Variant) =>
  isWarm(v)
    ? "font-warm-display font-semibold text-[0.95rem]"
    : "font-display font-semibold text-sm uppercase tracking-wide";

export function Button({
  href,
  variant = "primary",
  children,
  className = "",
  onClick,
  type,
  ...rest
}: {
  href?: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  [key: `data-${string}`]: string | undefined;
}) {
  const classes = `${base} ${textStyle(variant)} ${variants[variant]} ${className}`;
  if (href) {
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type ?? "button"} onClick={onClick} className={classes} {...rest}>
      {children}
    </button>
  );
}

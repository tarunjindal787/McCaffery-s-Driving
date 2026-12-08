import Link from "next/link";
import { type ReactNode } from "react";

type Variant =
  | "primary"
  | "secondary"
  | "ghost-dark"
  | "ghost-light"
  | "solid-dark";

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
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-display font-semibold text-sm uppercase tracking-wide transition-colors duration-200";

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
  const classes = `${base} ${variants[variant]} ${className}`;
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

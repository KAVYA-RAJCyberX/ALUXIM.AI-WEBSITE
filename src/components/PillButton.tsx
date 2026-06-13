import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary";

const base =
  "inline-flex items-center justify-center gap-2 px-7 py-3 md:px-8 md:py-3.5 rounded-full font-medium text-sm transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-teal focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent-teal text-white shadow-md shadow-accent-teal/10 hover:bg-accent-purple hover:text-slate-900 hover:shadow-xl hover:shadow-accent-purple/25 hover:ring-4 hover:ring-accent-purple/15",
  secondary:
    "border border-border bg-card/70 backdrop-blur hover:bg-accent-purple-light hover:border-accent-purple/40 hover:text-accent-teal",
};

export function PillLink({
  to,
  children,
  variant = "primary",
}: {
  to: string;
  children: ReactNode;
  variant?: Variant;
}) {
  return (
    <Link to={to} className={`${base} ${variants[variant]}`}>
      {children}
    </Link>
  );
}

export function PillButton({
  children,
  variant = "primary",
  onClick,
  type = "button",
}: {
  children: ReactNode;
  variant?: Variant;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  return (
    <button type={type} onClick={onClick} className={`${base} ${variants[variant]}`}>
      {children}
    </button>
  );
}
import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="font-mono text-[10px] uppercase tracking-widest text-accent-teal">
      {children}
    </span>
  );
}

export function DisplayHeading({
  children,
  className = "",
  as: As = "h2",
}: {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <As className={`font-display tracking-tight text-balance ${className}`}>
      {children}
    </As>
  );
}
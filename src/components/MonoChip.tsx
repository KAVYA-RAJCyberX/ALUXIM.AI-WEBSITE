import type { ReactNode } from "react";

export function MonoChip({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/50 backdrop-blur">
      <span className="size-1.5 rounded-full bg-accent-teal animate-pulse" aria-hidden />
      <span className="font-mono text-[10px] uppercase tracking-widest">{children}</span>
    </div>
  );
}
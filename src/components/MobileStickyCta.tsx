import { Link } from "@tanstack/react-router";

export function MobileStickyCta() {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 md:hidden z-50">
      <Link
        to="/contact"
        className="px-8 py-4 rounded-full bg-accent-teal text-white font-medium shadow-2xl flex items-center gap-3 hover:bg-accent-purple hover:text-slate-900 transition-all"
      >
        <span>Book a Demo</span>
        <span className="size-1.5 rounded-full bg-white" aria-hidden />
      </Link>
    </div>
  );
}
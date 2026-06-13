import { Link, useLocation, useRouter } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { ArrowLeft } from "lucide-react";

const links = [
  { to: "/product", label: "Products" },
  { to: "/services", label: "Services" },
  { to: "/solutions", label: "Industries" },
  { to: "/about", label: "About" },
  { to: "/careers", label: "Careers" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const router = useRouter();
  const isHomepage = location.pathname === "/";

  useEffect(() => {
    if (!isHomepage) {
      setScrolled(true);
      return;
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    // Set initial value
    setScrolled(window.scrollY > 20);

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomepage]);

  const handleBack = (e: React.MouseEvent) => {
    e.preventDefault();
    if (document.referrer && document.referrer.includes(window.location.host)) {
      window.history.back();
    } else {
      router.navigate({ to: "/" });
    }
  };

  const navBgClass = isHomepage && !scrolled
    ? "bg-transparent border-transparent"
    : "bg-background/80 backdrop-blur-md border-border";

  return (
    <nav className={`sticky top-0 z-50 w-full transition-all duration-300 border-b ${navBgClass}`}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3 md:gap-8">
          {!isHomepage && (
            <button
              onClick={handleBack}
              className="mr-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-card/50 text-muted-foreground hover:bg-accent-purple-light hover:text-accent-teal hover:border-accent-purple/40 text-xs font-mono uppercase tracking-widest transition-all cursor-pointer shadow-sm"
              aria-label="Go back"
            >
              <ArrowLeft className="size-3.5" />
              <span>Back</span>
            </button>
          )}
          <Link 
            to="/" 
            className="font-mono font-medium tracking-tighter text-xl text-foreground hover:text-accent-teal transition-colors" 
            aria-label="Aluxim home"
          >
            ALUXIM
          </Link>
          <div className="hidden md:flex gap-6">
            {links.slice(0, 6).map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="text-sm font-medium text-foreground hover:text-accent-teal transition-colors"
                activeProps={{ className: "text-accent-teal font-semibold" }}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/contact"
            className="text-sm font-medium px-6 py-2 rounded-full bg-foreground text-background hover:bg-foreground/90 transition-all shadow-md"
          >
            Book a Demo
          </Link>
        </div>
        <button
          type="button"
          className="md:hidden p-2 -mr-2 rounded-full border border-border text-foreground hover:bg-secondary transition-all"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <div className="size-5 flex flex-col justify-center gap-1">
            <span className={`h-px w-full bg-foreground transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`} />
            <span className={`h-px w-full bg-foreground transition-transform ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
          </div>
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-background text-foreground shadow-xl">
          <div className="px-6 py-4 flex flex-col gap-2">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-3 text-base font-medium border-b border-border last:border-0 hover:text-accent-teal transition-all"
                activeProps={{ className: "text-accent-teal" }}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
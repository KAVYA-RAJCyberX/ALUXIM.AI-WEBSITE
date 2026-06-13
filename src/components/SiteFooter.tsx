import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="pt-32 pb-12 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-12 gap-12 mb-24">
          <div className="col-span-12 md:col-span-4">
            <span className="font-mono font-medium tracking-tighter text-2xl mb-6 block">ALUXIM</span>
            <p className="text-muted-foreground text-sm max-w-xs mb-8">
              Building intelligent safety systems for a smarter, safer world.
            </p>
            <div className="flex gap-3">
              <a href="https://www.linkedin.com/company/aluximpvtltd/" aria-label="LinkedIn" className="size-9 rounded-full border border-border grid place-items-center text-xs font-mono hover:bg-secondary transition-all">in</a>
            </div>
          </div>
          <div className="col-span-6 md:col-span-2">
            <h4 className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link to="/" className="hover:text-accent-teal">Home</Link></li>
              <li><Link to="/product" className="hover:text-accent-teal">Products</Link></li>
              <li><Link to="/services" className="hover:text-accent-teal">Services</Link></li>
              <li><Link to="/solutions" className="hover:text-accent-teal">Industries</Link></li>
            </ul>
          </div>
          <div className="col-span-6 md:col-span-2">
            <h4 className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-6">Company</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link to="/about" className="hover:text-accent-teal">About</Link></li>
              <li><Link to="/careers" className="hover:text-accent-teal">Careers</Link></li>
              <li><Link to="/blog" className="hover:text-accent-teal">Blog</Link></li>
              <li><Link to="/contact" className="hover:text-accent-teal">Contact</Link></li>
            </ul>
          </div>
          <div className="col-span-12 md:col-span-4">
            <h4 className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-6">Connect</h4>
            <ul className="space-y-3 text-sm">
              <li><span className="text-muted-foreground">Email: </span><a href="mailto:Aluxim.mail@gmail.com" className="hover:text-accent-teal">Aluxim.mail@gmail.com</a></li>
              <li><span className="text-muted-foreground">Phone: </span><a href="tel:+919226030588" className="hover:text-accent-teal">+91 9226030588</a></li>
              <li className="text-muted-foreground text-xs pt-2">Hinjawadi, Pune, Maharashtra, India</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-border text-[10px] font-mono text-muted-foreground uppercase tracking-widest gap-4">
          <p>© 2026 Aluxim AI Labs, Inc. All rights reserved.</p>
          <div className="flex gap-8">
            <Link to="/privacy-policy" className="hover:text-foreground">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-foreground">Terms of Service</Link>
            <Link to="/cookie-policy" className="hover:text-foreground">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { PillButton } from "@/components/PillButton";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Aluxim AI Labs | Get a Demo or Project Consultation" },
      { name: "description", content: "Get in touch with the Aluxim AI Labs team to request a demo, discuss a custom deployment, or ask about our AI safety products. Based in Pune, India. Response within 24 hours." },
      { property: "og:title", content: "Contact Aluxim AI Labs | Get a Demo or Project Consultation" },
      { property: "og:description", content: "Request a demo, discuss deployment, or ask about our AI safety products." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <section className="pt-24 pb-12">
        <div className="max-w-5xl mx-auto px-6">
          <p className="font-mono text-[10px] uppercase tracking-widest text-accent-teal mb-4">Talk to Our Team</p>
          <h1 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-tight mb-6">
            Let&rsquo;s talk about making your facility safer.
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Whether you&rsquo;re ready to deploy, still evaluating options, or just want to understand what&rsquo;s possible with AI safety — we&rsquo;re here to have a real conversation. No pitch decks, no pressure.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-5xl mx-auto px-6 grid lg:grid-cols-[1fr_1.4fr] gap-12">
          <div className="space-y-8">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-accent-teal mb-3">Reach Us Directly</p>
              <div className="space-y-3 text-sm">
                <p><span className="text-muted-foreground">Email: </span><a href="mailto:Aluxim.mail@gmail.com" className="hover:text-accent-teal">Aluxim.mail@gmail.com</a></p>
                <p><span className="text-muted-foreground">Phone: </span><a href="tel:+919226030588" className="hover:text-accent-teal">+91 9226030588</a></p>
              </div>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-accent-teal mb-3">Our Office</p>
              <address className="not-italic text-sm text-muted-foreground leading-relaxed">
                Aluxim Pvt Ltd,<br />
                705B, Suratwaaal Mark Plaza,<br />
                Infotech Park (Hinjawadi),<br />
                Pune, Haveli, Maharashtra, India — 411057
              </address>
            </div>
          </div>

          <form className="bg-card border border-border rounded-2xl p-8 space-y-5" onSubmit={(e) => e.preventDefault()}>
            <p className="font-display text-2xl mb-2">Send Us a Message</p>
            <div>
              <label htmlFor="name" className="block text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">Full Name</label>
              <input id="name" required className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-accent-teal/30" />
            </div>
            <div>
              <label htmlFor="email" className="block text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">Email Address</label>
              <input id="email" type="email" required className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-accent-teal/30" />
            </div>
            <div>
              <label htmlFor="subject" className="block text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">Subject</label>
              <input id="subject" className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-accent-teal/30" />
            </div>
            <div>
              <label htmlFor="message" className="block text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">Message</label>
              <textarea id="message" rows={5} required className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-accent-teal/30" />
            </div>
            <PillButton type="submit">Send Message →</PillButton>
          </form>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-5xl mx-auto px-6">
          <p className="font-mono text-[10px] uppercase tracking-widest text-accent-teal mb-3">Find Us on the Map</p>
          <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-border">
            <iframe
              title="Aluxim AI Labs office location"
              src="https://www.google.com/maps?q=Hinjawadi+Phase+1+Pune&output=embed"
              loading="lazy"
              className="w-full h-full"
            />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { PillLink } from "@/components/PillButton";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "AI Integration, Deployment & Support Services | Aluxim AI Labs" },
      { name: "description", content: "Aluxim provides end-to-end AI deployment, custom model development, 24/7 monitoring, and team training services to ensure your safety systems perform from day one." },
      { property: "og:title", content: "AI Integration, Deployment & Support Services | Aluxim AI Labs" },
      { property: "og:description", content: "End-to-end AI deployment, custom computer vision models, 24/7 support, and platform training." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const services = [
  {
    h: "Seamless Integration with Your Existing Infrastructure",
    eyebrow: "AI Integration & Deployment",
    d: "You shouldn't need to rip out your current CCTV or IoT setup to deploy AI safety. Our engineers assess your existing infrastructure and integrate Aluxim's AI models with minimal disruption — going from deployment kickoff to live monitoring in days, not months. We handle the complexity so your team doesn't have to.",
  },
  {
    h: "Custom AI Models Built Around Your Specific Environment",
    eyebrow: "VisionIQ — Custom AI Model Development",
    d: "Every facility is unique. If our off-the-shelf products don't cover your exact operational challenge, our data scientists and ML engineers will build a bespoke computer vision model trained on your environment, your equipment, and your risk profile. The result: an AI that understands your site as well as your best safety officer does — and never takes a day off.",
  },
  {
    h: "Round-the-Clock Technical Support, Always On",
    eyebrow: "24/7 Monitoring & Support",
    d: "Industrial safety doesn't work business hours, and neither do we. Our dedicated support team provides continuous system monitoring, proactive issue resolution, and rapid-response technical assistance — ensuring your safety infrastructure stays online and performing at full capacity, every hour of every day.",
  },
  {
    h: "Your Team, Fully Equipped to Use Every Feature",
    eyebrow: "Platform Training & Onboarding",
    d: "A powerful safety platform is only as effective as the team running it. We provide structured onboarding and hands-on training that gives your staff the confidence to interpret alerts, act on insights, and extract maximum value from every Aluxim product — from day one and beyond.",
  },
];

function ServicesPage() {
  return (
    <SiteLayout>
      <section className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-6">
          <p className="font-mono text-[10px] uppercase tracking-widest text-accent-teal mb-4">How We Work With You</p>
          <h1 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-tight mb-6">
            From first consultation to full deployment — we&rsquo;re with you every step.
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mb-10">
            Our team of AI engineers and safety specialists handle the entire journey — integration, customization, ongoing support, and team training — so you can focus on operations, not implementation.
          </p>
          <PillLink to="/contact">Talk to our team</PillLink>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <Reveal key={s.h} delay={i * 80}>
              <div className="p-8 md:p-10 bg-card border border-border rounded-2xl h-full hover:border-accent-teal/40 hover:-translate-y-0.5 transition-all">
                <p className="font-mono text-[10px] uppercase tracking-widest text-accent-teal mb-3">{String(i + 1).padStart(2, "0")} / {s.eyebrow}</p>
                <h2 className="font-display text-2xl md:text-3xl mb-4 leading-tight">{s.h}</h2>
                <p className="text-muted-foreground leading-relaxed">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/solutions")({
  head: () => ({
    meta: [
      { title: "AI Safety Solutions for Manufacturing, Construction & More | Aluxim AI Labs" },
      { name: "description", content: "Aluxim AI serves manufacturing plants, construction sites, smart cities, and logistics hubs with tailored AI safety and hazard detection solutions built for each industry's unique risks." },
      { property: "og:title", content: "AI Safety Solutions for Manufacturing, Construction & More | Aluxim AI Labs" },
      { property: "og:description", content: "Tailored AI safety solutions for manufacturing, construction, smart cities, warehousing, and logistics." },
      { property: "og:url", content: "/solutions" },
    ],
    links: [{ rel: "canonical", href: "/solutions" }],
  }),
  component: SolutionsPage,
});

const industries = [
  {
    slug: "manufacturing",
    h: "Manufacturing — Protect Your People and Your Production Line",
    d: "Modern manufacturing environments are complex, fast-moving, and high-stakes. Aluxim's AI monitors every corner of your facility — ensuring workers are protected, machines are operating within safe parameters, and your perimeter is secure — all in real time, all without adding headcount to your safety team.",
    sols: ["Worker Safety Monitoring AI", "Industrial Equipment Fault Detection", "Intrusion & Security AI"],
  },
  {
    slug: "construction",
    h: "Construction — Complete Safety Oversight for Dynamic, High-Risk Sites",
    d: "Construction sites change daily — new hazards, new personnel, new risk zones. Our AI adapts with them, providing continuous PPE compliance monitoring, perimeter security for after-hours protection, and environmental hazard detection across your entire project site.",
    sols: ["Worker Safety Monitoring AI", "Intrusion & Security AI"],
  },
  {
    slug: "smart-cities",
    h: "Smart Cities & Transportation — Safer Public Spaces, Smarter Traffic",
    d: "From busy urban intersections to public transit hubs, Aluxim's traffic and fire detection AI works alongside city infrastructure to reduce accidents, improve emergency response times, and create public spaces that are genuinely safer — not just monitored.",
    sols: ["Traffic & Vehicle Hazard Detection", "Smart Fire & Smoke Detection"],
  },
  {
    slug: "warehousing",
    h: "Warehousing & Logistics — Keep Operations Running Safely at Scale",
    d: "High-volume warehouses and logistics hubs face a unique combination of risks: moving vehicles, physically demanding work, and high-value inventory in shared spaces. Aluxim's AI identifies unsafe behaviors, prevents forklift and vehicle collisions, and secures access points — so your facility stays both safe and productive.",
    sols: ["Worker Safety Monitoring AI", "Traffic & Vehicle Hazard Detection", "Intrusion & Security AI"],
  },
];

function SolutionsPage() {
  return (
    <SiteLayout>
      <section className="pt-24 pb-12">
        <div className="max-w-5xl mx-auto px-6">
          <p className="font-mono text-[10px] uppercase tracking-widest text-accent-teal mb-4">Industries We Serve</p>
          <h1 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-tight mb-6">
            Purpose-built AI safety for the industries that need it most.
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            High-risk environments require more than generic solutions. Aluxim&rsquo;s AI platform is configured for the specific hazards, workflows, and compliance requirements of each industry we serve.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-6xl mx-auto px-6 space-y-6">
          {industries.map((ind, i) => (
            <Reveal key={ind.slug} delay={i * 60}>
              <div className="p-8 md:p-12 bg-card border border-border rounded-2xl hover:border-accent-teal/40 transition-all">
                <div className="grid md:grid-cols-[1fr_1.5fr] gap-8">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-accent-teal mb-3">{String(i + 1).padStart(2, "0")} / Industry</p>
                    <h2 className="font-display text-3xl md:text-4xl leading-tight">{ind.h}</h2>
                  </div>
                  <div>
                    <p className="text-muted-foreground leading-relaxed mb-6">{ind.d}</p>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-3">Relevant Solutions</p>
                    <ul className="space-y-2">
                      {ind.sols.map((s) => (
                        <li key={s} className="text-sm flex gap-3"><span className="text-accent-teal">→</span><span>{s}</span></li>
                      ))}
                    </ul>
                    <Link to="/product" className="inline-block mt-6 font-mono text-[10px] uppercase tracking-widest border-b border-foreground pb-1 hover:text-accent-teal">View product details →</Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
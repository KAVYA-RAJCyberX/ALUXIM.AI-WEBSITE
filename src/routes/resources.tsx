import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Resources — Aluxim AI Labs" },
      { name: "description", content: "Whitepapers, case studies, and technical documentation for industrial safety teams." },
      { property: "og:title", content: "Resources — Aluxim AI Labs" },
      { property: "og:description", content: "Whitepapers, case studies, and docs." },
      { property: "og:url", content: "/resources" },
    ],
    links: [{ rel: "canonical", href: "/resources" }],
  }),
  component: ResourcesPage,
});

const items = [
  { kind: "Whitepaper", title: "The economics of zero-harm: ROI in 90 days", date: "2026" },
  { kind: "Case Study", title: "Global Steel — 84% incident reduction across 12 facilities", date: "2026" },
  { kind: "Docs", title: "Aluxim API reference & deployment guide", date: "2026" },
  { kind: "Webinar", title: "Vision AI for OSHA Form 300A automation", date: "2026" },
];

function ResourcesPage() {
  return (
    <SiteLayout>
      <section className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <p className="font-mono text-[10px] uppercase tracking-widest text-accent-teal mb-4">Resources</p>
          <h1 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-tight mb-12 max-w-3xl">
            Research, briefs, and field notes from the safety frontier.
          </h1>
          <ul className="divide-y divide-border border-y border-border">
            {items.map((it) => (
              <li key={it.title}>
                <a href="#" className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 py-6 hover:bg-secondary/30 -mx-4 px-4 rounded-lg transition-colors">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-accent-teal mb-1">{it.kind}</p>
                    <p className="font-display text-2xl md:text-3xl">{it.title}</p>
                  </div>
                  <p className="font-mono text-xs text-muted-foreground">{it.date}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteLayout>
  );
}
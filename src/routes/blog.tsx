import { createFileRoute, Link, Outlet, useMatches } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { BLOG_POSTS } from "@/lib/blog";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "AI Safety Insights & Industry Guides | Aluxim AI Labs Blog" },
      { name: "description", content: "Expert articles on AI-powered hazard detection, PPE compliance monitoring, edge vs. cloud AI, and the future of industrial workplace safety." },
      { property: "og:title", content: "AI Safety Insights & Industry Guides | Aluxim AI Labs Blog" },
      { property: "og:description", content: "Expert perspectives on AI safety technology and industrial safety trends." },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogLayout,
});

function BlogLayout() {
  const matches = useMatches();
  const isChild = matches.some((m) => m.routeId === "/blog/$slug");
  if (isChild) return <Outlet />;
  return (
    <SiteLayout>
      <section className="pt-24 pb-12">
        <div className="max-w-5xl mx-auto px-6">
          <p className="font-mono text-[10px] uppercase tracking-widest text-accent-teal mb-4">Knowledge & Insights</p>
          <h1 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-tight mb-6">
            The Aluxim AI Safety Blog.
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Expert perspectives on AI technology, industrial safety trends, and the science behind building systems that genuinely protect people.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-6">
          {BLOG_POSTS.map((p) => (
            <Link
              key={p.slug}
              to="/blog/$slug"
              params={{ slug: p.slug }}
              className="group p-8 bg-card border border-border rounded-2xl hover:border-accent-teal/40 hover:-translate-y-0.5 transition-all"
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-accent-teal mb-3">Article</p>
              <h2 className="font-display text-2xl md:text-3xl mb-4 leading-tight group-hover:text-accent-teal transition-colors">{p.title}</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">{p.summary}</p>
              <p className="mt-6 font-mono text-[10px] uppercase tracking-widest">Read more →</p>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
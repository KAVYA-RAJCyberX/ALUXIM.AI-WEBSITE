import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { PillLink } from "@/components/PillButton";
import { INDUSTRIES, INDUSTRY_IMAGES } from "@/lib/site";

export const Route = createFileRoute("/solutions/$industry")({
  loader: ({ params }) => {
    const ind = INDUSTRIES.find((i) => i.slug === params.industry);
    if (!ind) throw notFound();
    return { industry: ind };
  },
  head: ({ loaderData, params }) => {
    const name = loaderData?.industry.name ?? "Solution";
    return {
      meta: [
        { title: `${name} — Aluxim AI Labs` },
        { name: "description", content: loaderData?.industry.blurb ?? "" },
        { property: "og:title", content: `${name} — Aluxim AI Labs` },
        { property: "og:description", content: loaderData?.industry.blurb ?? "" },
        { property: "og:url", content: `/solutions/${params.industry}` },
        { property: "og:image", content: INDUSTRY_IMAGES[params.industry] },
      ],
      links: [{ rel: "canonical", href: `/solutions/${params.industry}` }],
    };
  },
  component: IndustryPage,
  notFoundComponent: () => (
    <SiteLayout>
      <div className="py-32 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">Industry not found</p>
        <h1 className="font-display text-5xl mb-8">We don&rsquo;t cover that sector — yet.</h1>
        <Link to="/solutions" className="underline">Back to all industries</Link>
      </div>
    </SiteLayout>
  ),
  errorComponent: ({ error, reset }) => (
    <SiteLayout>
      <div className="py-32 text-center">
        <h1 className="font-display text-5xl mb-4">Something went wrong</h1>
        <p className="text-muted-foreground mb-8">{error.message}</p>
        <button onClick={reset} className="underline">Try again</button>
      </div>
    </SiteLayout>
  ),
});

function IndustryPage() {
  const { industry } = Route.useLoaderData();
  const img = INDUSTRY_IMAGES[industry.slug];
  return (
    <SiteLayout>
      <section className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-accent-teal mb-4">{industry.eyebrow}</p>
            <h1 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-tight mb-8">{industry.name}</h1>
            <p className="text-lg text-muted-foreground mb-10 max-w-xl">{industry.blurb}</p>
            <div className="flex gap-4">
              <PillLink to="/contact">Book a Demo</PillLink>
              <PillLink to="/solutions" variant="secondary">All industries</PillLink>
            </div>
          </div>
          <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-border">
            <img src={img} alt={`${industry.name} environment`} width={896} height={1216} className="w-full h-full object-cover" />
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-card border border-border rounded-3xl p-12 md:p-16">
            <h2 className="font-display text-3xl md:text-4xl mb-8">Pilot outcomes</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <p className="font-display text-5xl text-accent-teal">[insert pilot metric %]</p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mt-2">Incident reduction</p>
              </div>
              <div>
                <p className="font-display text-5xl">99.8%</p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mt-2">Detection accuracy</p>
              </div>
              <div>
                <p className="font-display text-5xl">&lt; 90d</p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mt-2">Time to ROI</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
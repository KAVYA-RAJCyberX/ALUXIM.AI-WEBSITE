import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { MonoChip } from "@/components/MonoChip";
import { PillLink } from "@/components/PillButton";
import { DashboardMock } from "@/components/DashboardMock";
import { IndustryTile } from "@/components/IndustryTile";
import { Reveal } from "@/components/Reveal";
import { Counter } from "@/components/Counter";
import { DemoVideo } from "@/components/DemoVideo";
import { AnimatedBackdrop } from "@/components/AnimatedBackdrop";
import { INDUSTRIES, TRUST_LOGOS } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aluxim AI Labs" },
      { name: "description", content: "Aluxim AI Labs builds computer vision and edge AI systems that detect fires, monitor PPE compliance, and prevent workplace hazards in real time. Trusted by industrial facilities across India." },
      { property: "og:title", content: "Aluxim AI Labs" },
      { property: "og:description", content: "Computer vision and edge AI that detect fires, monitor PPE compliance, and prevent workplace hazards in real time." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Aluxim AI Labs",
          description: "AI-powered safety solutions for industrial workplaces.",
          url: "/",
        }),
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="group/hero relative -mt-16 pt-[120px] pb-20 md:pt-40 md:pb-48 overflow-hidden">
        <AnimatedBackdrop />
        <div className="max-w-5xl mx-auto px-5 md:px-6 text-center relative z-10 animate-reveal">
          <div className="mb-5 md:mb-8 flex justify-center">
            <MonoChip>AI Safety · Real-Time · 24/7</MonoChip>
          </div>
          <h1 className="font-display text-[2.6rem] sm:text-6xl md:text-8xl lg:text-9xl leading-[0.95] md:leading-[0.9] tracking-tight mb-5 md:mb-8 text-balance">
            Predict - Prevent - Protect
          </h1>
          <p className="max-w-xl mx-auto text-base md:text-lg text-muted-foreground mb-7 md:mb-10 text-pretty">
            Aluxim AI Labs builds real-time vision intelligence systems that detect hazards, enforce safety compliance, and protect industrial facilities — automatically, 24/7.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
            <PillLink to="/product">Explore Our Solutions</PillLink>
            <PillLink to="/contact" variant="secondary">Request a Free Demo</PillLink>
          </div>
        </div>
        <DashboardMock />
      </section>

      {/* Mission */}
      <section className="py-24 border-t border-border">
        <div className="max-w-4xl mx-auto px-6">
          <p className="font-mono text-[10px] uppercase tracking-widest text-accent-teal mb-4">Who We Are</p>
          <h2 className="font-display text-4xl md:text-5xl mb-8 leading-tight">We build AI that protects people and operations.</h2>
          <div className="space-y-5 text-muted-foreground text-lg leading-relaxed">
            <p>At Aluxim AI Labs, we develop AI-powered hazard detection and workplace safety systems purpose-built for factories, construction sites, warehouses, and public infrastructure.</p>
            <p>Our computer vision models identify dangers — from early-stage fires and chemical spills to PPE violations and equipment failures — minutes before they escalate into incidents. Backed by deep expertise in computer vision, embedded AI, and real-time system optimization, our solutions deliver actionable safety intelligence at the edge, in the cloud, or both.</p>
            <p>We help industries eliminate workplace accidents, achieve zero-incident goals, and stay ahead of safety regulations — without adding operational complexity.</p>
            <p className="text-foreground font-medium">We don&rsquo;t just detect danger. We eliminate it before it happens.</p>
          </div>
        </div>
      </section>

      {/* Products preview */}
      <section className="py-24 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="max-w-2xl mb-14">
              <p className="font-mono text-[10px] uppercase tracking-widest text-accent-teal mb-4">What We Build</p>
              <h2 className="font-display text-4xl md:text-5xl mb-4">A complete AI safety platform for high-risk environments.</h2>
              <p className="text-muted-foreground">Six specialized AI systems, engineered together to give your facility total safety coverage — from the factory floor to the perimeter gate.</p>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { t: "SafetyVision — Worker Safety AI", d: "Monitor PPE compliance, detect unsafe postures, and flag restricted area violations in real time — so your workers go home safe, every shift." },
              { t: "HazardAI — Fire & Smoke Detection", d: "Identify flames, smoke plumes, chemical spills, and gas leaks the moment they appear — with AI that sees danger before alarms even trigger." },
              { t: "EdgeGuard — On-Site Edge AI", d: "Run powerful safety analytics directly on embedded devices — no internet required, no latency, no compromise on privacy or response time." },
              { t: "Equipment Fault Detection AI", d: "Track thermal anomalies, abnormal vibrations, and early wear signals in industrial machinery to prevent breakdowns before they cause downtime." },
            ].map((p, i) => (
              <Reveal key={p.t} delay={i * 80}>
                <div className="p-8 bg-card border border-border rounded-2xl h-full hover:border-accent-teal/40 hover:-translate-y-0.5 transition-all">
                  <h3 className="font-display text-2xl mb-3">{p.t}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10">
            <PillLink to="/product">View All Products &amp; Features →</PillLink>
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="py-20 border-t border-border" aria-labelledby="trust-heading">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p id="trust-heading" className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-10">
            Setting the standard for global leaders
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-6 opacity-60">
            {TRUST_LOGOS.map((l) => (
              <span key={l} className="text-xl font-bold tracking-tighter text-muted-foreground">
                {l}
              </span>
            ))}
          </div>
          <div className="mt-12 inline-flex flex-col items-center">
            <Counter value={84} suffix="%" className="font-display text-6xl md:text-7xl text-accent-teal" />
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mt-2">
              Average reduction in recordable incidents
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="max-w-2xl mb-16">
              <p className="font-mono text-[10px] uppercase tracking-widest text-accent-teal mb-4">How it works</p>
              <h2 className="font-display text-4xl md:text-5xl">Three steps from camera feed to compliance.</h2>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { n: "01", t: "Connect existing cameras", d: "Plug into your RTSP feeds or cloud storage. No new hardware required to get started." },
              { n: "02", t: "Edge inference", d: "Proprietary vision models detect PPE violations, exclusion-zone breaches, and near-misses in milliseconds." },
              { n: "03", t: "Automated response", d: "Trigger floor alerts, route to supervisors, and generate audit-ready compliance reports." },
            ].map((s, i) => (
              <Reveal key={s.n} delay={i * 100}>
                <div className="p-8 bg-card border border-border rounded-2xl h-full">
                  <span className="font-mono text-accent-teal text-sm">{s.n} /</span>
                  <h3 className="font-display text-2xl mt-4 mb-3">{s.t}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Industry tiles */}
      <section className="py-32" aria-labelledby="industries-heading">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="max-w-lg">
              <h2 id="industries-heading" className="font-display text-4xl md:text-5xl mb-6">
                Applied safety across the heavy enterprise.
              </h2>
              <p className="text-muted-foreground">
                Aluxim adapts to the specific protocols of your environment — from continuous-cast steel mills to deep-pit mines.
              </p>
            </div>
            <Link
              to="/solutions"
              className="font-mono text-[10px] uppercase tracking-widest py-2 border-b border-foreground self-start"
            >
              Explore all industries →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INDUSTRIES.slice(0, 3).map((ind) => (
              <IndustryTile key={ind.slug} slug={ind.slug} name={ind.name} eyebrow={ind.eyebrow} />
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {INDUSTRIES.slice(3).map((ind) => (
              <IndustryTile key={ind.slug} slug={ind.slug} name={ind.name} eyebrow={ind.eyebrow} />
            ))}
          </div>
        </div>
      </section>

      {/* Case study */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="bg-foreground rounded-3xl p-12 md:p-24 overflow-hidden relative">
              <div className="relative z-10 max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-widest text-accent-cyan mb-8">
                  Case Study · Global Steel
                </p>
                <h2 className="font-display text-5xl md:text-6xl text-background mb-12 leading-tight">
                  Reduced critical incidents by <span className="text-accent-teal italic">84%</span> across 12 facilities.
                </h2>
                <div className="grid grid-cols-2 gap-8 mb-12">
                  <div>
                    <p className="text-4xl font-display text-background">$12.4M</p>
                    <p className="text-background/60 text-sm font-mono uppercase mt-1">Liability saved annually</p>
                  </div>
                  <div>
                    <p className="text-4xl font-display text-background">[insert pilot metric %]</p>
                    <p className="text-background/60 text-sm font-mono uppercase mt-1">Uptime increase</p>
                  </div>
                </div>
                <Link
                  to="/resources"
                  className="inline-flex px-8 py-4 rounded-full border border-background/20 text-background font-medium hover:bg-background hover:text-foreground transition-all"
                >
                  Read Full Analysis
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Demo Video */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <DemoVideo />
        </div>
      </section>
    </SiteLayout>
  );
}

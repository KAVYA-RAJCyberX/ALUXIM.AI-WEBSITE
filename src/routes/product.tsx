import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { MonoChip } from "@/components/MonoChip";
import { PillLink } from "@/components/PillButton";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/product")({
  head: () => ({
    meta: [
      { title: "AI Safety Products for Industrial Facilities | Aluxim AI Labs" },
      { name: "description", content: "Explore Aluxim's full AI product suite — worker safety monitoring, fire & smoke detection, edge AI, equipment fault detection, traffic hazard AI, and intrusion security systems." },
      { property: "og:title", content: "AI Safety Products for Industrial Facilities | Aluxim AI Labs" },
      { property: "og:description", content: "Worker safety, fire detection, edge AI, equipment fault, traffic hazard, and intrusion security — one unified safety platform." },
      { property: "og:url", content: "/product" },
    ],
    links: [{ rel: "canonical", href: "/product" }],
  }),
  component: ProductPage,
});

const products = [
  {
    name: "SafetyVision — Worker Safety AI",
    tag: "Your workforce, protected around the clock.",
    desc: "SafetyVision continuously monitors your facility using existing cameras, automatically verifying that every worker is properly equipped and operating safely — no manual checks, no blind spots, no missed violations.",
    features: [
      "Real-Time PPE Detection — helmets, high-vis vests, gloves, and safety boots",
      "Unsafe Posture Recognition — dangerous lifting, awkward bending, and strain-risk movements",
      "Fatigue & Drowsiness Monitoring — early alerts before impairment leads to accidents",
      "Restricted Zone Enforcement — instant alerts when workers enter off-limits areas",
    ],
    uses: "Construction Sites · Manufacturing Plants · Warehouses · Energy & Utilities",
  },
  {
    name: "HazardAI — Smart Fire & Smoke Detection",
    tag: "Stop fires in their first seconds, not their last minutes.",
    desc: "HazardAI uses AI-trained visual intelligence to spot the earliest signs of fire, smoke, and chemical hazards — long before conventional heat or smoke sensors activate. It integrates directly with your existing camera infrastructure and delivers instant alerts to your safety team.",
    features: [
      "Early Flame & Smoke Pattern Recognition — detects threats at formation stage",
      "Chemical Spill & Gas Leak Identification — visual analysis beyond standard sensor capability",
      "Instant Mobile & Dashboard Notifications — zero-delay alerts to the right people",
      "Industry-Low False Alarm Rate — high-confidence detections, fewer unnecessary evacuations",
    ],
    uses: "Industrial Plants · Warehouses · Parking Structures · Chemical Storage Facilities",
  },
  {
    name: "EdgeGuard — AI for Edge Devices",
    tag: "Full AI intelligence. No cloud. No delay. No compromise.",
    desc: "EdgeGuard brings enterprise-grade safety analytics directly to on-site hardware — cameras, gateways, and embedded processors. It operates fully offline, making it the ideal solution for remote sites, restricted zones, and environments where data privacy is non-negotiable.",
    features: [
      "Sub-second On-Device Processing — near-zero latency for life-critical decisions",
      "Full Offline Functionality — operates without any internet connectivity",
      "Air-Gapped Data Security — all footage and analytics stay on-site, always",
      "Optimized for Low-Power Hardware — runs efficiently on embedded and IoT platforms",
    ],
    uses: "Remote Industrial Sites · In-Vehicle Safety · Limited-Connectivity Facilities · Critical Infrastructure",
  },
  {
    name: "Industrial Equipment Fault Detection",
    tag: "Predict failures before they become shutdowns.",
    desc: "Our machine vision AI continuously monitors industrial equipment for the early indicators of mechanical failure — from thermal hotspots to unusual vibration signatures. Catch problems at the warning stage and schedule maintenance on your terms, not under emergency pressure.",
    features: [
      "Thermal Anomaly & Overheating Detection — catches hotspots invisible to the naked eye",
      "Spark & Smoke Identification — visual triggers for immediate equipment shutdown",
      "Vibration & Motion Pattern Analysis — flags abnormal mechanical behavior early",
      "IoT Sensor Integration — combines visual data with connected sensor feeds for maximum coverage",
    ],
    uses: "Factories · Power Plants · Heavy Machinery Operations · Assembly Lines",
  },
  {
    name: "Traffic & Vehicle Hazard Detection",
    tag: "Smarter movement. Fewer collisions. Safer sites.",
    desc: "Aluxim's traffic AI monitors intersections, loading bays, and industrial driveways in real time — predicting collision risks, detecting rule violations, and keeping pedestrians and vehicles safely separated.",
    features: [
      "Collision Risk Prediction — intervene before impact, not after",
      "Pedestrian-Vehicle Conflict Detection — automatic alerts in shared-use zones",
      "Traffic Rule Violation Monitoring — speed, lane, and right-of-way infractions flagged instantly",
      "Real-Time Vehicle Speed Tracking — continuous monitoring without hardware speed cameras",
    ],
    uses: "Smart Cities · Industrial Transport Zones · Logistics Hubs · Parking Facilities",
  },
  {
    name: "Intrusion & Security AI",
    tag: "Intelligent perimeter protection that never sleeps.",
    desc: "Protect your most sensitive areas with AI that recognizes unauthorized access the moment it happens — not after a security review the next morning. Intrusion AI integrates with your existing CCTV and alarm infrastructure for seamless, intelligent perimeter security.",
    features: [
      "Real-Time Intruder Detection & Tracking — identifies and follows unauthorized individuals",
      "Restricted Area Breach Alerts — instant notifications for any perimeter violation",
      "Perimeter Monitoring with Zone-Level Precision — customizable alert boundaries per area",
      "Native CCTV & Alarm System Integration — works with your existing security setup",
    ],
    uses: "Warehouses · Data Centers · Factories · Construction Sites (After Hours)",
  },
];

function ProductPage() {
  return (
    <SiteLayout>
      <section className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="mb-8 flex justify-center">
            <MonoChip>Our Solutions</MonoChip>
          </div>
          <h1 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-tight mb-6 text-balance">
            Six AI systems. One unified safety platform.
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-10">
            Every Aluxim product is built to operate independently or as part of a connected safety ecosystem — giving your facility intelligence that sees, learns, and responds in real time.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <PillLink to="/contact">Book a Demo</PillLink>
            <PillLink to="/services" variant="secondary">How we deploy</PillLink>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6 space-y-6">
          {products.map((p, i) => (
            <Reveal key={p.name} delay={i * 60}>
              <div className="p-8 md:p-12 bg-card border border-border rounded-2xl hover:border-accent-teal/40 transition-all">
                <div className="grid md:grid-cols-[1fr_2fr] gap-8">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-accent-teal mb-3">{String(i + 1).padStart(2, "0")} / Product</p>
                    <h2 className="font-display text-3xl md:text-4xl mb-3 leading-tight">{p.name}</h2>
                    <p className="text-accent-teal text-sm italic">{p.tag}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground leading-relaxed mb-6">{p.desc}</p>
                    <ul className="space-y-2 mb-6">
                      {p.features.map((f) => (
                        <li key={f} className="text-sm flex gap-3"><span className="text-accent-teal">→</span><span>{f}</span></li>
                      ))}
                    </ul>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Use Cases: {p.uses}</p>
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
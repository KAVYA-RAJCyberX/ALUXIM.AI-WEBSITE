import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Aluxim AI Labs | AI-Powered Industrial Safety Company India" },
      { name: "description", content: "Learn about Aluxim AI Labs — our mission to make industrial environments safer through computer vision, edge AI, and intelligent hazard detection systems built by a world-class technical team." },
      { property: "og:title", content: "About Aluxim AI Labs | AI-Powered Industrial Safety Company India" },
      { property: "og:description", content: "Our mission, our team, and the principles behind Aluxim AI Labs." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const sections = [
  {
    h: "What We Do",
    body: [
      "Aluxim AI Labs builds AI-driven hazard detection, workplace safety monitoring, and intelligent vision systems that help industrial facilities operate more safely and efficiently. Our solutions continuously analyze live environments, identify potential threats the moment they emerge, and deliver instant, actionable alerts — giving safety teams the time they need to intervene before incidents occur.",
      "We serve factories, construction sites, warehouses, and smart city infrastructure — anywhere that human safety depends on awareness and speed of response.",
    ],
  },
  {
    h: "Deep Technical Expertise, Applied to Real-World Safety",
    body: [
      "Our core engineering strength is the fusion of computer vision, deep learning, and embedded AI optimization — built to produce systems that are powerful, scalable, and efficient in demanding industrial conditions.",
      "Whether deployed on edge hardware, cloud infrastructure, or hybrid architectures, every Aluxim system is designed for low-latency detection, high-reliability performance, and robust adaptability to real-world environments that are noisy, complex, and constantly changing.",
    ],
  },
  {
    h: "A Multidisciplinary Team, Unified by One Goal",
    body: [
      "Every Aluxim product is built by a team of AI researchers, embedded systems engineers, and safety domain experts who share a single objective: make safety intelligent, autonomous, and proactive.",
      "Our systems integrate state-of-the-art neural network architectures with sensor fusion and real-time analytics pipelines — engineered not just to perform in controlled tests, but to operate reliably in the harsh, unpredictable conditions of real industrial environments.",
    ],
  },
  {
    h: "Leadership Shaped by Decades of Real-World Experience",
    body: [
      "Aluxim AI Labs is guided by a founding team with over two decades of combined experience in AI research, embedded systems engineering, and industrial safety innovation. Our leadership brings a rare combination of deep technical knowledge and practical operational insight — ensuring that every product we build is not only technically excellent but genuinely useful in the field.",
    ],
  },
  {
    h: "Our Vision: From Reactive Safety to Predictive Intelligence",
    body: [
      "We're not building another monitoring tool. We're building the infrastructure for a new paradigm of industrial safety — one where AI actively predicts and prevents incidents rather than simply recording them.",
      "At Aluxim AI Labs, our goal is to help every industry transition from reactive safety protocols to intelligent, self-aware safety ecosystems — where every environment is continuously aware of its own risks and capable of responding before harm occurs.",
      "By combining relentless innovation with genuine responsibility, we're working toward a world where workplace injuries are not just reduced, but made preventable by design.",
    ],
  },
];

function AboutPage() {
  return (
    <SiteLayout>
      <section className="pt-24 pb-12">
        <div className="max-w-4xl mx-auto px-6">
          <p className="font-mono text-[10px] uppercase tracking-widest text-accent-teal mb-4">Our Story</p>
          <h1 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-tight mb-8">
            We started with a simple belief: no worker should be harmed by a risk AI could have caught.
          </h1>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-4xl mx-auto px-6 space-y-16">
          {sections.map((s, i) => (
            <Reveal key={s.h} delay={i * 60}>
              <div>
                <h2 className="font-display text-3xl md:text-4xl mb-6 leading-tight">{s.h}</h2>
                <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                  {s.body.map((p, j) => <p key={j}>{p}</p>)}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
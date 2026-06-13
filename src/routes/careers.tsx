import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { PillLink } from "@/components/PillButton";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers at Aluxim AI Labs | AI & Tech Jobs in India" },
      { name: "description", content: "Join Aluxim AI Labs and help build the future of industrial safety. Open positions in AI/ML engineering, React development, and sales leadership. Based in Pune and Remote." },
      { property: "og:title", content: "Careers at Aluxim AI Labs | AI & Tech Jobs in India" },
      { property: "og:description", content: "Build technology that protects lives. Open roles in AI/ML, React, and sales leadership." },
      { property: "og:url", content: "/careers" },
    ],
    links: [{ rel: "canonical", href: "/careers" }],
  }),
  component: CareersPage,
});

const jobs = [
  {
    title: "Senior AI/ML Engineer",
    loc: "Remote · Full-Time",
    summary: "Design and deploy machine learning systems that detect real-world hazards in live industrial environments — work that directly protects people on factory floors and construction sites every day.",
    responsibilities: [
      "Architect and implement production-grade machine learning models for real-time video analysis at scale.",
      "Work closely with software engineers to integrate AI models into live safety systems.",
      "Optimize model performance for both cloud infrastructure and resource-constrained edge devices.",
      "Track and apply the latest advances in computer vision and deep learning research.",
      "Run rigorous experiments to improve detection accuracy, speed, and reliability in production.",
    ],
    qualifications: [
      "5+ years of experience in a machine learning or computer vision engineering role.",
      "Master's or Ph.D. in Computer Science, AI, Machine Learning, or a related field.",
      "Expert-level proficiency in Python and major deep learning frameworks (TensorFlow, PyTorch).",
      "Hands-on experience with MLOps tooling — Docker, Kubernetes, MLflow, or equivalent.",
      "Demonstrated history of deploying ML models successfully into production environments.",
    ],
  },
  {
    title: "React Frontend Developer",
    loc: "Pune, India · Full-Time",
    summary: "Build the interfaces that safety managers, operations teams, and executives use to monitor and act on critical safety data. Your work directly shapes how quickly decisions are made during high-stakes situations.",
    responsibilities: [
      "Develop and maintain high-quality user-facing features using React.js and TypeScript.",
      "Build a shared library of reusable components that scales across multiple products.",
      "Translate UX designs and wireframes into clean, responsive, production-ready code.",
      "Optimize components for performance across all modern browsers and device types.",
      "Collaborate with backend engineers to integrate REST APIs and real-time data services.",
    ],
    qualifications: [
      "3+ years of professional experience building with React and TypeScript.",
      "Strong command of JavaScript, CSS, and semantic HTML.",
      "Familiarity with modern frontend tooling — Vite, Webpack, or equivalent build pipelines.",
      "Experience with data visualization libraries such as D3.js or Chart.js (preferred).",
      "Sharp instinct for usability and attention to detail in interface design.",
    ],
  },
  {
    title: "Sales Director, Industrial Sector",
    loc: "Pune, India · Full-Time",
    summary: "Lead Aluxim's growth across the industrial sector — building relationships with facility managers, EHS directors, and C-suite decision-makers who need to know that AI safety solutions like ours exist.",
    responsibilities: [
      "Develop and execute a strategic sales plan targeting industrial and manufacturing enterprises.",
      "Build and sustain long-term relationships with enterprise clients and key accounts.",
      "Hire, coach, and lead a growing team of sales representatives.",
      "Collaborate with the marketing team to identify new market segments and optimize campaigns.",
      "Deliver accurate pipeline forecasts and performance reports to executive leadership.",
    ],
    qualifications: [
      "10+ years of B2B technology sales experience, with at least 5 years in a leadership role.",
      "Proven ability to consistently meet and exceed revenue targets in competitive markets.",
      "Genuine understanding of the industrial and manufacturing sectors and their buying cycles.",
      "Outstanding communication, negotiation, and executive-level presentation skills.",
      "Bachelor's degree in Business, Marketing, Engineering, or a related discipline.",
    ],
  },
];

function CareersPage() {
  return (
    <SiteLayout>
      <section className="pt-24 pb-12">
        <div className="max-w-5xl mx-auto px-6">
          <p className="font-mono text-[10px] uppercase tracking-widest text-accent-teal mb-4">Work With Us</p>
          <h1 className="font-display text-5xl md:text-7xl leading-[0.95] tracking-tight mb-6">
            Build technology that protects lives.
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            We&rsquo;re looking for engineers, builders, and leaders who want their work to mean something. At Aluxim AI Labs, every line of code and every deal closed makes industrial environments safer for real people.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-5xl mx-auto px-6 space-y-6">
          {jobs.map((j, i) => (
            <Reveal key={j.title} delay={i * 80}>
              <div className="p-8 md:p-12 bg-card border border-border rounded-2xl hover:border-accent-teal/40 transition-all">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                  <div>
                    <h2 className="font-display text-3xl md:text-4xl mb-2">{j.title}</h2>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{j.loc}</p>
                  </div>
                  <PillLink to="/contact">Apply Now</PillLink>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">{j.summary}</p>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-accent-teal mb-3">Responsibilities</p>
                    <ul className="space-y-2 text-sm">
                      {j.responsibilities.map((r) => (
                        <li key={r} className="flex gap-3"><span className="text-accent-teal">→</span><span>{r}</span></li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-accent-teal mb-3">Qualifications</p>
                    <ul className="space-y-2 text-sm">
                      {j.qualifications.map((q) => (
                        <li key={q} className="flex gap-3"><span className="text-accent-teal">→</span><span>{q}</span></li>
                      ))}
                    </ul>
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
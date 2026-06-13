import manufacturing from "@/assets/industry-manufacturing.jpg";
import construction from "@/assets/industry-construction.jpg";
import warehousing from "@/assets/industry-warehousing.jpg";
import mining from "@/assets/industry-mining.jpg";
import oilGas from "@/assets/industry-oil-gas.jpg";

export const SITE_NAME = "Aluxim AI Labs";
export const SITE_DESCRIPTION =
  "AI-powered safety solutions. Computer vision and proactive AI that eliminate worksite hazards across manufacturing, construction, warehousing, mining, and oil & gas.";

export const INDUSTRIES = [
  {
    slug: "manufacturing",
    name: "Manufacturing",
    eyebrow: "01 / Precision",
    blurb:
      "Line-side hazard monitoring, ergonomic analysis, and automated PPE compliance across high-throughput plants.",
  },
  {
    slug: "construction",
    name: "Construction",
    eyebrow: "02 / Hard Hat",
    blurb:
      "Fall detection, exclusion-zone enforcement, and dynamic hazard mapping on active build sites.",
  },
  {
    slug: "warehousing",
    name: "Warehousing",
    eyebrow: "03 / Scale",
    blurb:
      "Forklift proximity alerts, pedestrian safety, and automated zone-lockout for logistics networks.",
  },
  {
    slug: "mining",
    name: "Mining",
    eyebrow: "04 / Resilience",
    blurb:
      "Heavy-equipment collision avoidance, blast-zone monitoring, and personnel tracking in deep sites.",
  },
  {
    slug: "oil-gas",
    name: "Oil & Gas",
    eyebrow: "05 / Volatile",
    blurb:
      "Intrusion monitoring in restricted zones, leak and flare detection, and compliant audit trails.",
  },
] as const;

export type IndustrySlug = (typeof INDUSTRIES)[number]["slug"];

export const TRUST_LOGOS = [
  "STEELCORP",
  "TERRAFORM",
  "VOLT-AMP",
  "LITHOS",
  "NEXUS_OIL",
];

export const INDUSTRY_IMAGES: Record<string, string> = {
  manufacturing,
  construction,
  warehousing,
  mining,
  "oil-gas": oilGas,
};
import { Link } from "@tanstack/react-router";
import { INDUSTRY_IMAGES } from "@/lib/site";

export function IndustryTile({
  slug,
  name,
  eyebrow,
  priority = false,
}: {
  slug: string;
  name: string;
  eyebrow: string;
  priority?: boolean;
}) {
  const img = INDUSTRY_IMAGES[slug];
  return (
    <Link
      to="/solutions/$industry"
      params={{ industry: slug }}
      className="group relative overflow-hidden rounded-2xl aspect-[3/4] block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-teal focus-visible:ring-offset-2"
    >
      <img
        src={img}
        alt={`${name} environment served by Aluxim`}
        width={896}
        height={1216}
        loading={priority ? "eager" : "lazy"}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-8 text-white">
        <p className="font-mono text-[10px] uppercase tracking-widest mb-2 opacity-80">{eyebrow}</p>
        <h3 className="font-display text-4xl leading-none">{name}</h3>
      </div>
    </Link>
  );
}
import heroBg from "@/assets/Video Project 1.mp4";

/**
 * Full-bleed looping video backdrop for the hero. The page palette is
 * shifted toward the video's iridescent pearl/teal/violet wash so the
 * hero copy reads naturally on top.
 */
export function AnimatedBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      <video
        className="absolute inset-0 w-full h-full object-cover scale-[1.78] transition-transform duration-[1200ms] ease-out group-hover/hero:scale-[1.9]"
        src={heroBg}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      />

      {/* Floating accent orbs in the video's pearl / teal / violet palette */}
      <div className="absolute -top-24 -left-16 h-72 w-72 rounded-full bg-[#d8c8ff] opacity-40 blur-3xl animate-drift-a" />
      <div className="absolute top-1/3 -right-20 h-80 w-80 rounded-full bg-[#b8ecd9] opacity-40 blur-3xl animate-drift-b" />
      <div className="absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-[#cfe6ff] opacity-35 blur-3xl animate-drift-c" />

      {/* Tint wash matched to the video's pearl / teal / violet palette */}
      <div
        className="absolute inset-0 mix-blend-soft-light"
        style={{
          background:
            "radial-gradient(120% 80% at 20% 20%, #efe6ff 0%, transparent 55%), radial-gradient(110% 80% at 85% 30%, #d8f6ee 0%, transparent 60%), linear-gradient(180deg, rgba(246,241,255,0.35) 0%, rgba(234,247,241,0.35) 100%)",
        }}
      />

      {/* Subtle SVG grain overlay */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.18] mix-blend-overlay"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="aluxim-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#aluxim-grain)" />
      </svg>

      {/* Readability scrim + fade into page background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background" />
    </div>
  );
}
import { useState } from "react";

export function DemoVideo({
  src,
  poster,
  title = "60-second product demo",
}: {
  src?: string;
  poster?: string;
  title?: string;
}) {
  const [active, setActive] = useState(false);
  return (
    <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-foreground/90 ring-1 ring-black/5">
      {!active ? (
        <button
          type="button"
          onClick={() => setActive(true)}
          className="group absolute inset-0 flex items-center justify-center"
          aria-label={`Play ${title}`}
          style={{
            backgroundImage: poster ? `url(${poster})` : undefined,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <span className="size-20 rounded-full bg-background/95 backdrop-blur flex items-center justify-center shadow-2xl transition-transform group-hover:scale-105">
            <svg width="22" height="26" viewBox="0 0 22 26" fill="none" aria-hidden>
              <path d="M2 2L20 13L2 24V2Z" fill="currentColor" className="text-foreground" />
            </svg>
          </span>
          <span className="absolute bottom-6 left-6 font-mono text-[10px] uppercase tracking-widest text-background">
            ▶ Watch 60s Demo
          </span>
        </button>
      ) : src ? (
        <video
          className="w-full h-full"
          src={src}
          poster={poster}
          controls
          autoPlay
          title={title}
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center text-background/80 font-mono text-xs">
          Video URL not yet configured.
        </div>
      )}
    </div>
  );
}
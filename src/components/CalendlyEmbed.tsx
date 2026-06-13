import { useEffect } from "react";

export function CalendlyEmbed({
  url,
  height = 720,
}: {
  url?: string;
  height?: number;
}) {
  useEffect(() => {
    if (!url) return;
    const id = "calendly-widget-script";
    if (document.getElementById(id)) return;
    const s = document.createElement("script");
    s.id = id;
    s.src = "https://assets.calendly.com/assets/external/widget.js";
    s.async = true;
    document.body.appendChild(s);
  }, [url]);

  if (!url) {
    return (
      <div
        className="w-full rounded-2xl border border-border bg-card flex items-center justify-center flex-col p-12 text-center"
        style={{ minHeight: height }}
      >
        <div className="size-12 rounded-full bg-accent-teal/15 flex items-center justify-center mb-4">
          <div className="size-2 bg-accent-teal rounded-full animate-pulse" />
        </div>
        <div className="font-display text-2xl mb-2">Schedule a Demo</div>
        <p className="text-muted-foreground text-sm max-w-[36ch]">
          Calendly will load here once a booking URL is connected. We&rsquo;ll pair you with a safety engineer for a 15-minute walkthrough.
        </p>
      </div>
    );
  }

  return (
    <div
      className="calendly-inline-widget rounded-2xl overflow-hidden border border-border"
      data-url={url}
      style={{ minWidth: "320px", height }}
    />
  );
}
export function DashboardMock() {
  return (
    <div className="max-w-6xl mx-auto px-6 mt-24 relative z-20 animate-reveal">
      <div className="bg-card rounded-2xl border border-border shadow-2xl shadow-black/5 overflow-hidden ring-1 ring-black/5">
        <div className="h-12 border-b border-border bg-secondary/50 flex items-center px-4 gap-2">
          <div className="flex gap-1.5" aria-hidden>
            <div className="size-2.5 rounded-full bg-border" />
            <div className="size-2.5 rounded-full bg-border" />
            <div className="size-2.5 rounded-full bg-border" />
          </div>
          <div className="mx-auto font-mono text-[10px] text-muted-foreground">
            ALUXIM CONTROL CENTER v2.4
          </div>
        </div>
        <div className="p-4 sm:p-8 grid grid-cols-12 gap-4 sm:gap-8">
          <div className="col-span-12 lg:col-span-8 space-y-6">
            <div className="h-64 bg-secondary rounded-xl relative overflow-hidden">
              <ChartMock />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <KpiCard label="Hazard Detection" value="99.8%" accent />
              <KpiCard label="Response Time" value="0.4s" />
              <KpiCard label="Active Nodes" value="1,240" />
            </div>
          </div>
          <div className="col-span-12 lg:col-span-4 space-y-4">
            <div className="p-6 bg-foreground rounded-xl text-background">
              <p className="text-[10px] font-mono text-background/50 mb-4 uppercase tracking-tighter">
                Live Alert Stream
              </p>
              <div className="space-y-3">
                <div className="border-l border-accent-cyan pl-3">
                  <p className="text-xs">PPE Violation: Zone 4B rectified</p>
                </div>
                <div className="border-l border-background/20 pl-3 opacity-60">
                  <p className="text-xs">Heat signature nominal</p>
                </div>
                <div className="border-l border-background/20 pl-3 opacity-60">
                  <p className="text-xs">Vehicle proximity check passed</p>
                </div>
              </div>
            </div>
            <HeatmapMock />
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiCard({
  label,
  value,
  accent = false,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="p-4 border border-border rounded-xl bg-card">
      <p className="text-[10px] font-mono text-muted-foreground mb-1 uppercase tracking-tighter">
        {label}
      </p>
      <p
        className={`text-2xl font-display ${accent ? "text-accent-teal" : "text-foreground"}`}
      >
        {value}
      </p>
    </div>
  );
}

function ChartMock() {
  return (
    <svg viewBox="0 0 800 256" className="w-full h-full" aria-label="Incident prevention telemetry chart">
      <defs>
        <linearGradient id="aluxFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#0D9488" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#0D9488" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1="0" x2="800" y1={64 * (i + 1) - 32} y2={64 * (i + 1) - 32} stroke="#E5E5E0" strokeDasharray="4 6" />
      ))}
      <path
        d="M0,200 C80,180 140,150 220,160 C300,170 360,110 460,100 C560,90 620,140 700,80 L800,60 L800,256 L0,256 Z"
        fill="url(#aluxFill)"
      />
      <path
        d="M0,200 C80,180 140,150 220,160 C300,170 360,110 460,100 C560,90 620,140 700,80 L800,60"
        fill="none"
        stroke="#0D9488"
        strokeWidth="2.5"
      />
      <text x="16" y="24" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#6B6B6B">
        INCIDENT PREVENTION TELEMETRY
      </text>
    </svg>
  );
}

function HeatmapMock() {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <p className="text-[10px] font-mono text-muted-foreground mb-3 uppercase tracking-tighter">
        Zone Heatmap
      </p>
      <div className="grid grid-cols-8 gap-1 aspect-[8/5]">
        {Array.from({ length: 40 }).map((_, i) => {
          const intensity = (Math.sin(i * 1.3) * 0.5 + 0.5) * 0.7 + 0.1;
          return (
            <div
              key={i}
              className="rounded-sm"
              style={{ backgroundColor: `rgba(13,148,136,${intensity.toFixed(2)})` }}
            />
          );
        })}
      </div>
    </div>
  );
}
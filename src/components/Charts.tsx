/** Tiny SVG charts in lime: sparkline (in stat cards) and area chart (progress screen). */

function points(values: number[], w: number, h: number, pad = 3) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  return values.map((v, i) => [
    (i / (values.length - 1)) * w,
    pad + (1 - (v - min) / span) * (h - pad * 2),
  ]);
}

const line = (pts: number[][]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");

export function Sparkline({ values, className = "w-24 h-10" }: { values: number[]; className?: string }) {
  const w = 96;
  const h = 40;
  const pts = points(values, w, h);
  const last = pts[pts.length - 1];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={`shrink-0 overflow-visible ${className}`} aria-hidden>
      <path d={`${line(pts)} L${w} ${h} L0 ${h} Z`} fill="var(--color-accent)" opacity="0.12" />
      <path d={line(pts)} fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={last[0]} cy={last[1]} r="3" fill="var(--color-accent)" />
    </svg>
  );
}

export function AreaChart({ values, labels }: { values: number[]; labels: string[] }) {
  const w = 320;
  const h = 140;
  const pts = points(values, w, h, 10);
  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h}`} className="h-36 w-full overflow-visible" preserveAspectRatio="none" aria-hidden>
        {[0.25, 0.5, 0.75].map((k) => (
          <line key={k} x1="0" x2={w} y1={h * k} y2={h * k} stroke="var(--color-line)" strokeWidth="1" />
        ))}
        <path d={`${line(pts)} L${w} ${h} L0 ${h} Z`} fill="var(--color-accent)" opacity="0.14" />
        <path d={line(pts)} fill="none" stroke="var(--color-accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="mt-2 flex justify-between text-[0.6875rem] font-semibold text-label">
        {labels.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
    </div>
  );
}

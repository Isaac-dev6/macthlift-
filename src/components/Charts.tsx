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

/** Decorative thin wave under a big score: two lime lines that fade at both ends, one dot. */
export function Wave({ tone = "accent", className = "h-10 w-full" }: { tone?: "accent" | "bad"; className?: string }) {
  const color = tone === "bad" ? "var(--color-bad)" : "var(--color-accent)";
  const wave = (amp: number, phase: number) =>
    Array.from({ length: 81 }, (_, i) => {
      const x = (i / 80) * 320;
      const y = 20 + Math.sin((i / 80) * Math.PI * 4 + phase) * amp * Math.sin((i / 80) * Math.PI);
      return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(" ");
  return (
    <svg viewBox="0 0 320 40" preserveAspectRatio="none" className={className} aria-hidden>
      <defs>
        <linearGradient id="ml-wave-fade" x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="ml-wave-mask">
          <rect width="320" height="40" fill="url(#ml-wave-fade)" />
        </mask>
      </defs>
      <g mask="url(#ml-wave-mask)" fill="none" stroke={color} strokeLinecap="round">
        <path d={wave(14, 0)} strokeWidth="2" />
        <path d={wave(9, 1.4)} strokeWidth="1.25" opacity="0.45" />
      </g>
      <circle cx="198" cy={20 + Math.sin((198 / 320) * Math.PI * 4) * 14 * Math.sin((198 / 320) * Math.PI)} r="3.5" fill={color} />
    </svg>
  );
}

/**
 * Activity rings: up to three thick concentric rings with round ends (outer = first value),
 * in three shades of lime. Decorative: the tiles beside it carry the numbers.
 */
const RING_SHADES = [
  "var(--color-accent)",
  "rgb(198 255 62 / 0.62)",
  "rgb(198 255 62 / 0.34)",
];
export function ActivityRings({
  values,
  size = 132,
  className = "",
}: {
  values: number[];
  size?: number;
  className?: string;
}) {
  const stroke = size * 0.105;
  const gap = stroke * 0.28;
  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width={size}
      height={size}
      className={`-rotate-90 ${className}`}
      aria-hidden
    >
      {values.slice(0, 3).map((v, i) => {
        const r = size / 2 - stroke / 2 - i * (stroke + gap);
        return (
          <g key={i}>
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke="var(--color-surface-2)"
              strokeWidth={stroke}
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={RING_SHADES[i]}
              strokeWidth={stroke}
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray="100 100"
              strokeDashoffset={100 - Math.max(0, Math.min(100, v))}
              className="animate-fill"
              style={{ animationDelay: `${i * 120}ms` }}
            />
          </g>
        );
      })}
    </svg>
  );
}

export const RING_SHADE = RING_SHADES;

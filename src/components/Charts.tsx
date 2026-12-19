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

/**
 * Signal line under a big score: two intertwined sine waves that grow from the left, end in a
 * small triangle marker, then a thin flat line to the right edge. Decorative.
 */
export function Wave({ tone = "accent", className = "h-12 w-full" }: { tone?: "accent" | "blue" | "bad"; className?: string }) {
  const color = tone === "bad" ? "var(--color-bad)" : tone === "blue" ? "var(--color-blue)" : "var(--color-accent)";
  const end = 205;
  const wave = (sign: number) =>
    Array.from({ length: 91 }, (_, i) => {
      const t = i / 90;
      const x = 10 + t * (end - 10);
      // Envelope: grows from the left, closes on the marker.
      const env = Math.sin(t * Math.PI * 0.92) * 15;
      const y = 25 + sign * Math.sin(t * Math.PI * 6.5) * env;
      return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(" ");
  return (
    <svg viewBox="0 0 360 50" preserveAspectRatio="none" className={className} aria-hidden>
      <defs>
        <linearGradient id="ml-wave-fade" x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.3" stopColor="#fff" />
        </linearGradient>
        <mask id="ml-wave-mask">
          <rect width="360" height="50" fill="url(#ml-wave-fade)" />
        </mask>
      </defs>
      <g mask="url(#ml-wave-mask)" fill="none" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 4px ${color})` }}>
        <path d={wave(1)} stroke={color} strokeWidth="2" />
        <path d={wave(-1)} stroke={color} strokeWidth="1.5" opacity="0.55" />
      </g>
      <path d={`M${end} 25H352`} stroke="#fff" strokeOpacity="0.35" strokeWidth="1" />
      <path d={`M${end - 5} 17h10l-5 7z`} fill="#fff" opacity="0.9" />
    </svg>
  );
}

/**
 * Activity rings: up to three thick concentric rings with round ends (outer = first value),
 * in violet, teal and blue. Decorative: the tiles beside it carry the numbers.
 */
const RING_SHADES = ["var(--color-violet)", "var(--color-accent)", "var(--color-blue)"];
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

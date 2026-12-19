import type { CSSProperties } from "react";

/**
 * Score ring, 0 to 100, in the reference app's style: a dark bezel, a thick arc in a gradient
 * of its colour with a soft glow, a white needle across the end of the arc, the number in the
 * middle with a small unit and an optional italic caption. Fills and counts up in 800 ms (pure
 * CSS, so it also runs in the static preview).
 */
const SIZES = {
  xl: { box: 232, stroke: 16, num: "text-[5rem]", unit: "text-base", cap: "text-sm" },
  lg: { box: 184, stroke: 14, num: "text-[3.75rem]", unit: "text-sm", cap: "text-[0.8125rem]" },
  md: { box: 140, stroke: 12, num: "text-[2.35rem]", unit: "text-xs", cap: "text-[0.75rem]" },
  card: { box: 104, stroke: 10, num: "text-[2rem]", unit: "text-[0.625rem]", cap: "text-[0.625rem]" },
  sm: { box: 76, stroke: 8, num: "text-[1.5rem]", unit: "text-[0.625rem]", cap: "text-[0.5625rem]" },
} as const;

export type RingTone = "accent" | "blue" | "violet" | "bad";
const TONES: Record<RingTone, { from: string; to: string; glow: string }> = {
  accent: { from: "#1fa77a", to: "#6ff0c2", glow: "rgb(61 227 166 / 0.55)" },
  blue: { from: "#2440b8", to: "#5d86ff", glow: "rgb(61 99 240 / 0.6)" },
  violet: { from: "#4a2fa8", to: "#8f72ff", glow: "rgb(105 71 206 / 0.6)" },
  bad: { from: "#b3262b", to: "#ff6b6b", glow: "rgb(255 77 77 / 0.55)" },
};

export function ScoreRing({
  score,
  unit = "/100",
  size = "xl",
  tone,
  caption,
  label,
  className = "",
}: {
  score: number;
  unit?: string;
  size?: keyof typeof SIZES;
  /** Default: red under 40, teal from 40. */
  tone?: RingTone;
  /** Small italic word under the number (« Avant », « Après »). */
  caption?: string;
  /** Accessible text, e.g. "Ton score : 42 sur 100". */
  label?: string;
  className?: string;
}) {
  const value = Math.max(0, Math.min(100, Math.round(score)));
  const s = SIZES[size];
  const r = (s.box - s.stroke) / 2 - 7;
  const c = s.box / 2;
  const t = TONES[tone ?? (value < 40 ? "bad" : "accent")];
  const gid = `ml-ring-${tone ?? (value < 40 ? "bad" : "accent")}`;
  // White needle across the end of the arc (the SVG is turned -90°, so 0 is at 3 o'clock here).
  const a = (value / 100) * 2 * Math.PI;
  const at = (d: number) => [c + (r + d) * Math.cos(a), c + (r + d) * Math.sin(a)];
  const [x1, y1] = at(-s.stroke / 2 - 4);
  const [x2, y2] = at(s.stroke / 2 + 4);

  return (
    <div
      className={`relative shrink-0 ${className}`}
      style={{ width: s.box, height: s.box }}
      role="img"
      aria-label={label ?? `${value}${unit}`}
    >
      <svg viewBox={`0 0 ${s.box} ${s.box}`} className="size-full -rotate-90 overflow-visible" aria-hidden>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={t.from} />
            <stop offset="1" stopColor={t.to} />
          </linearGradient>
        </defs>
        {/* Bezel: a dark rim outside the track and a dark dish inside. */}
        <circle cx={c} cy={c} r={c - 2} fill="#0b0b0d" stroke="rgb(255 255 255 / 0.08)" strokeWidth="1" />
        <circle cx={c} cy={c} r={r - s.stroke / 2 - 1} fill="#141416" stroke="rgb(255 255 255 / 0.05)" />
        <circle cx={c} cy={c} r={r} fill="none" stroke="#232326" strokeWidth={s.stroke} />
        <circle
          cx={c}
          cy={c}
          r={r}
          pathLength={100}
          fill="none"
          stroke={`url(#${gid})`}
          strokeWidth={s.stroke}
          strokeLinecap="butt"
          strokeDasharray="100 100"
          strokeDashoffset={100 - value}
          className="animate-fill"
          style={{ filter: `drop-shadow(0 0 7px ${t.glow})` }}
        />
        {value > 0 && value < 100 ? (
          <line
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#fff"
            strokeWidth={size === "sm" ? 2 : 3}
            strokeLinecap="round"
            className="animate-[ml-seg-in_0.3s_0.75s_both]"
          />
        ) : null}
      </svg>
      <div aria-hidden className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="flex items-baseline">
          <span className={`ml-num ml-count ${s.num}`} style={{ "--to": value } as CSSProperties} />
          <span className={`ml-0.5 font-semibold text-muted ${s.unit}`}>{unit}</span>
        </span>
        {caption ? <span className={`mt-0.5 font-medium text-muted italic ${s.cap}`}>{caption}</span> : null}
      </div>
    </div>
  );
}

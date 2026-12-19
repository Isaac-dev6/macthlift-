import type { CSSProperties } from "react";

/**
 * Score ring, 0 to 100: thick ring on a surface-2 track, red under 40 and lime above,
 * score in the middle with a small "/100". Fills and counts up in 800 ms (pure CSS,
 * so it also runs in the static preview).
 */
const SIZES = {
  xl: { box: 232, stroke: 10, num: "text-[6rem]", unit: "text-base" },
  lg: { box: 184, stroke: 11, num: "text-[4.25rem]", unit: "text-sm" },
  card: { box: 96, stroke: 8, num: "text-[2rem]", unit: "text-[0.625rem]" },
  md: { box: 120, stroke: 9, num: "text-[2.6rem]", unit: "text-xs" },
  sm: { box: 76, stroke: 7, num: "text-[1.6rem]", unit: "text-[0.6875rem]" },
} as const;

export function ScoreRing({
  score,
  unit = "/100",
  size = "xl",
  tone,
  label,
  className = "",
}: {
  score: number;
  unit?: string;
  size?: keyof typeof SIZES;
  /** Force a colour (e.g. lime for a target score). Default: red under 40, lime from 40. */
  tone?: "accent" | "bad";
  /** Accessible text, e.g. "Ton score : 42 sur 100". */
  label?: string;
  className?: string;
}) {
  const value = Math.max(0, Math.min(100, Math.round(score)));
  const s = SIZES[size];
  const r = (s.box - s.stroke) / 2;
  const bad = (tone ?? (value < 40 ? "bad" : "accent")) === "bad";
  const color = bad ? "var(--color-bad)" : "var(--color-accent)";
  const glow = bad ? "rgb(255 77 77 / 0.55)" : "rgb(198 255 62 / 0.55)";
  const c = s.box / 2;
  // White tick across the end of the arc (the SVG is turned -90°, so 0 is at 3 o'clock here).
  const a = (value / 100) * 2 * Math.PI;
  const tick = (d: number) => [
    c + (r + d) * Math.cos(a),
    c + (r + d) * Math.sin(a),
  ];
  const [x1, y1] = tick(-s.stroke / 2 - 3);
  const [x2, y2] = tick(s.stroke / 2 + 3);

  return (
    <div
      className={`relative shrink-0 ${className}`}
      style={{ width: s.box, height: s.box }}
      role="img"
      aria-label={label ?? `${value}${unit}`}
    >
      <svg
        viewBox={`0 0 ${s.box} ${s.box}`}
        className="size-full -rotate-90 overflow-visible"
        aria-hidden
      >
        {/* Bezel: a dark dish inside the track, lit from the top. */}
        <circle
          cx={c}
          cy={c}
          r={r - s.stroke / 2 - 1}
          fill="#101114"
          stroke="rgb(255 255 255 / 0.05)"
        />
        <circle
          cx={c}
          cy={c}
          r={r}
          fill="none"
          stroke="var(--color-surface-2)"
          strokeWidth={s.stroke}
        />
        <circle
          cx={c}
          cy={c}
          r={r}
          pathLength={100}
          fill="none"
          stroke={color}
          strokeWidth={s.stroke}
          strokeLinecap="round"
          strokeDasharray="100 100"
          strokeDashoffset={100 - value}
          className="animate-fill"
          style={{ filter: `drop-shadow(0 0 6px ${glow})` }}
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
      <div
        aria-hidden
        className="absolute inset-0 flex items-baseline justify-center pt-[0.04em]"
        style={{ alignItems: "center" }}
      >
        <span
          className={`ml-num ml-count ${s.num}`}
          style={{ "--to": value } as CSSProperties}
        />
        <span
          className={`ml-1 self-center pt-[0.6em] font-semibold text-muted ${s.unit}`}
        >
          {unit}
        </span>
      </div>
    </div>
  );
}

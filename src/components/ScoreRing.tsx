import type { CSSProperties } from "react";

/**
 * Score ring, 0 to 100: thick ring on a surface-2 track, red under 40 and lime above,
 * score in the middle with a small "/100". Fills and counts up in 800 ms (pure CSS,
 * so it also runs in the static preview).
 */
const SIZES = {
  xl: { box: 232, stroke: 10, num: "text-[6rem]", unit: "text-base" },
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
  const color = (tone ?? (value < 40 ? "bad" : "accent")) === "bad" ? "var(--color-bad)" : "var(--color-accent)";

  return (
    <div className={`relative shrink-0 ${className}`} style={{ width: s.box, height: s.box }} role="img" aria-label={label ?? `${value}${unit}`}>
      <svg viewBox={`0 0 ${s.box} ${s.box}`} className="size-full -rotate-90" aria-hidden>
        <circle cx={s.box / 2} cy={s.box / 2} r={r} fill="none" stroke="var(--color-surface-2)" strokeWidth={s.stroke} />
        <circle
          cx={s.box / 2}
          cy={s.box / 2}
          r={r}
          pathLength={100}
          fill="none"
          stroke={color}
          strokeWidth={s.stroke}
          strokeLinecap="round"
          strokeDasharray="100 100"
          strokeDashoffset={100 - value}
          className="animate-fill"
        />
      </svg>
      <div aria-hidden className="absolute inset-0 flex items-baseline justify-center pt-[0.04em]" style={{ alignItems: "center" }}>
        <span className={`ml-num ml-count ${s.num}`} style={{ "--to": value } as CSSProperties} />
        <span className={`ml-1 self-center pt-[0.6em] font-semibold text-muted ${s.unit}`}>{unit}</span>
      </div>
    </div>
  );
}

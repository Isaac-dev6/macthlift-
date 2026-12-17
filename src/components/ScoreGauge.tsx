/**
 * Score gauge, 0 to 100: a 240° lime arc with ticks and a marker at the target score.
 * Pure SVG + CSS animation, so it also works in the static preview.
 */
const START = 150; // degrees, SVG coordinates (0° = right, clockwise)
const SWEEP = 240;
const C = 120;
const R = 96;

function point(angle: number, radius: number) {
  const rad = (angle * Math.PI) / 180;
  return [C + radius * Math.cos(rad), C + radius * Math.sin(rad)] as const;
}

const [sx, sy] = point(START, R);
const [ex, ey] = point(START + SWEEP, R);
const ARC = `M ${sx.toFixed(2)} ${sy.toFixed(2)} A ${R} ${R} 0 1 1 ${ex.toFixed(2)} ${ey.toFixed(2)}`;

const SIZES = {
  lg: { box: "w-[19rem]", num: "text-[6rem]", unit: "text-xl" },
  md: { box: "w-60", num: "text-7xl", unit: "text-lg" },
  sm: { box: "w-36", num: "text-5xl", unit: "text-sm" },
};

export function ScoreGauge({
  score,
  unit,
  target = 80,
  size = "lg",
}: {
  score: number;
  /** e.g. "/100". */
  unit: string;
  target?: number;
  size?: keyof typeof SIZES;
}) {
  const value = Math.max(0, Math.min(100, score));
  const s = SIZES[size];
  const ticks = Array.from({ length: 41 }, (_, i) => i);
  const [t1x, t1y] = point(START + (SWEEP * target) / 100, R + 10);
  const [t2x, t2y] = point(START + (SWEEP * target) / 100, R + 22);

  return (
    <div className={`relative mx-auto ${s.box}`}>
      {/* Soft lime glow behind the gauge. */}
      <div aria-hidden className="absolute inset-[18%] rounded-full bg-accent/15 blur-3xl" />
      <svg viewBox="0 0 240 184" className="relative w-full overflow-visible" aria-hidden>
        {ticks.map((i) => {
          const a = START + (SWEEP * i) / 40;
          const major = i % 10 === 0;
          const [x1, y1] = point(a, R - 16);
          const [x2, y2] = point(a, R - (major ? 26 : 21));
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={i / 40 <= value / 100 ? "var(--color-accent)" : "var(--color-line)"}
              strokeOpacity={i / 40 <= value / 100 ? 0.55 : 1}
              strokeWidth={major ? 2.5 : 1.5}
              strokeLinecap="round"
            />
          );
        })}
        <path d={ARC} fill="none" stroke="rgb(255 255 255 / 0.09)" strokeWidth="14" strokeLinecap="round" />
        <path
          d={ARC}
          pathLength={100}
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray="100 200"
          strokeDashoffset={100 - value}
          className="animate-gauge drop-shadow-[0_0_10px_rgb(200_255_46/0.55)]"
        />
        {/* Target marker. */}
        <line x1={t1x} y1={t1y} x2={t2x} y2={t2y} stroke="var(--color-fg)" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <div className="absolute inset-x-0 top-[30%] flex flex-col items-center">
        <span className={`${s.num} leading-none font-extrabold tracking-[-0.07em] tabular-nums`}>{value}</span>
        <span className={`${s.unit} mt-1 font-bold text-muted`}>{unit}</span>
      </div>
    </div>
  );
}

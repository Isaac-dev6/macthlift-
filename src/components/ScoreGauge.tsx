/**
 * Score display, 0 to 100: a huge condensed lime figure (« 54/100 »)
 * and an optional bar with a marker at the target score.
 * Pure HTML + CSS, so it also works in the static preview.
 */
const SIZES = {
  lg: { num: "text-[9.5rem]", unit: "text-[3.4rem]" },
  md: { num: "text-[7rem]", unit: "text-[2.6rem]" },
  sm: { num: "text-[4.5rem]", unit: "text-[1.8rem]" },
};

export function ScoreGauge({
  score,
  unit,
  target = 80,
  size = "lg",
  align = "left",
  bar = true,
}: {
  score: number;
  /** e.g. "/100". */
  unit: string;
  target?: number;
  size?: keyof typeof SIZES;
  align?: "left" | "center";
  bar?: boolean;
}) {
  const value = Math.max(0, Math.min(100, score));
  const s = SIZES[size];

  return (
    <div className={align === "center" ? "text-center" : ""}>
      <p className={`ml-num flex items-baseline text-accent ${align === "center" ? "justify-center" : ""}`}>
        <span className={`${s.num} animate-fade-up`}>{value}</span>
        <span className={`${s.unit} ml-0.5`}>{unit}</span>
      </p>
      {bar ? (
        <div className="relative mt-5 h-2.5 rounded-full bg-white/[0.09]" aria-hidden>
          <div className="animate-gauge-bar h-full rounded-full bg-accent" style={{ width: `${value}%` }} />
          {/* Target marker. */}
          <span className="absolute -top-1.5 h-[1.375rem] w-[3px] rounded-full bg-fg" style={{ left: `calc(${target}% - 1.5px)` }} />
        </div>
      ) : null}
    </div>
  );
}

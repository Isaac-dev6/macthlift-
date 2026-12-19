import { ScoreRing } from "./ScoreRing";

/** Deterministic pixel mosaic (no Math.random, so server and client agree). */
const COLS = 18;
const ROWS = 9;
const CELLS = Array.from({ length: COLS * ROWS }, (_, i) => {
  const x = i % COLS;
  const y = Math.floor(i / COLS);
  const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  const v = n - Math.floor(n);
  return { x, y, o: v < 0.35 ? 0 : 0.03 + v * 0.09 };
}).filter((c) => c.o > 0);

/**
 * Re-scan hero: a chrome label and gain over a dark pixel mosaic, a bracket that splits into the
 * two rings (before in blue, after in teal) with italic captions, then a line of text and,
 * optionally, a pill button passed as children.
 */
export function BeforeAfter({
  before,
  after,
  beforeLabel,
  afterLabel,
  title,
  text,
  children,
}: {
  before: number;
  after: number;
  beforeLabel: string;
  afterLabel: string;
  title: string;
  text?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="relative isolate overflow-hidden rounded-[32px] bg-[linear-gradient(180deg,#000_0%,#0b0b0d_55%,#121214_100%)] px-4 pt-2 pb-5">
      <svg
        aria-hidden
        viewBox={`0 0 ${COLS * 20} ${ROWS * 20}`}
        className="absolute inset-x-0 top-0 -z-10 h-[11rem] w-full [mask-image:radial-gradient(ellipse_at_50%_30%,#000_35%,transparent_75%)]"
        preserveAspectRatio="xMidYMin slice"
      >
        {CELLS.map((c) => (
          <rect
            key={`${c.x}-${c.y}`}
            x={c.x * 20 + 1}
            y={c.y * 20 + 1}
            width={18}
            height={18}
            fill="#8b8fb8"
            opacity={c.o}
          />
        ))}
      </svg>

      <div className="flex flex-col items-center pt-6 text-center">
        <span className="ml-chrome text-[2rem] uppercase">{title}</span>
        <span className="ml-chrome mt-1 text-[3.5rem]">+{after - before}</span>
      </div>

      {/* Bracket: one stem from the title that splits to the centre of each ring. */}
      <svg
        aria-hidden
        viewBox="0 0 300 40"
        className="mx-auto -mb-1 block h-10 w-[66%]"
        fill="none"
      >
        <path
          d="M150 0 V8 Q150 16 142 16 H14 Q6 16 6 24 V40 M150 8 Q150 16 158 16 H286 Q294 16 294 24 V40"
          stroke="#3a3a3e"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex items-start justify-between">
        <ScoreRing
          score={before}
          size="md"
          tone="blue"
          caption={beforeLabel}
          label={`${beforeLabel} : ${before}/100`}
        />
        <ScoreRing
          score={after}
          size="md"
          tone="accent"
          caption={afterLabel}
          label={`${afterLabel} : ${after}/100`}
        />
      </div>

      {text ? (
        <p className="mt-6 px-1 text-[0.9375rem] leading-snug text-fg/90">
          {text}
        </p>
      ) : null}
      {children ? <div className="mt-4">{children}</div> : null}
    </div>
  );
}

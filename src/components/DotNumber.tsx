import type { CSSProperties } from "react";

/**
 * A number drawn as a dot matrix (5×7 dots per digit), like an LED display, with a soft glow.
 * Lit dots fade in one column after the other. Pure SVG + CSS, so it also runs in the static preview.
 */
const GLYPHS: Record<string, string[]> = {
  "0": ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
  "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  "2": ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
  "3": ["11111", "00010", "00100", "00010", "00001", "10001", "01110"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  "5": ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  "6": ["00110", "01000", "10000", "11110", "10001", "10001", "01110"],
  "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  "9": ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
};

export function DotNumber({
  value,
  dot = 11,
  color = "#fff",
  glow = true,
  label,
  className = "",
}: {
  value: number | string;
  /** Distance between dot centres, in px. */
  dot?: number;
  color?: string;
  glow?: boolean;
  /** Accessible text; without it the number is hidden from screen readers (decorative). */
  label?: string;
  className?: string;
}) {
  const chars = String(value).split("").filter((c) => GLYPHS[c]);
  const cols = chars.length * 5 + (chars.length - 1) * 2;
  const w = cols * dot;
  const h = 7 * dot;
  const r = dot * 0.36;
  const style: CSSProperties = glow ? { filter: `drop-shadow(0 0 ${dot * 0.5}px ${color === "#fff" ? "rgb(255 255 255 / 0.55)" : color})` } : {};
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      className={className}
      style={style}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {chars.map((c, ci) =>
        GLYPHS[c].flatMap((row, y) =>
          row.split("").map((on, x) => {
            if (on !== "1") return null;
            const col = ci * 7 + x;
            return (
              <circle
                key={`${ci}-${x}-${y}`}
                cx={col * dot + dot / 2}
                cy={y * dot + dot / 2}
                r={r}
                fill={color}
                className="animate-[ml-seg-in_0.3s_both]"
                style={{ animationDelay: `${col * 22}ms` }}
              />
            );
          }),
        ),
      )}
    </svg>
  );
}

import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { Photo, type PhotoScene } from "./Photo";
import { Icon, type IconName } from "./Icon";

/*
 * MatchLift design system: every screen is built from these pieces
 * (and the .ml-* classes in src/app/globals.css). Create once, reuse everywhere.
 */

/**
 * Screen wrapper: fade + slight slide in (200 ms) on every screen.
 * fill: at least one screen tall, so a short screen still has its button at the very bottom.
 */
export function Screen({
  children,
  className = "",
  fill = false,
}: {
  children: ReactNode;
  className?: string;
  fill?: boolean;
}) {
  return (
    <div
      className={`animate-screen ${fill ? "flex min-h-[calc(100dvh-6.5rem)] flex-col" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

/** 11px capital label: « TON SCORE », « AUJOURD'HUI ». */
export function Label({
  children,
  tone = "default",
  className = "",
  as: As = "p",
}: {
  children: ReactNode;
  tone?: "default" | "accent" | "bad";
  className?: string;
  as?: "p" | "span" | "h2";
}) {
  const color =
    tone === "accent" ? "!text-accent" : tone === "bad" ? "!text-bad" : "";
  return <As className={`ml-label ${color} ${className}`}>{children}</As>;
}

/** Screen header: optional label, H1 (34px, two short lines max), optional grey text. */
export function ScreenHead({
  label,
  title,
  lead,
  className = "",
}: {
  label?: string;
  title: ReactNode;
  lead?: string;
  className?: string;
}) {
  return (
    <header className={className}>
      {label ? <Label className="mb-3">{label}</Label> : null}
      <h1 className="ml-h1">{title}</h1>
      {lead ? <p className="ml-body mt-3">{lead}</p> : null}
    </header>
  );
}

/** Section title inside a screen (card-title size). */
export function SectionTitle({
  label,
  title,
  className = "",
}: {
  label?: string;
  title: string;
  className?: string;
}) {
  return (
    <div className={`mb-3 ${className}`}>
      {label ? <Label className="mb-1.5">{label}</Label> : null}
      <h2 className="ml-h2">{title}</h2>
    </div>
  );
}

export function Card({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={`ml-card p-4 ${className}`} style={style}>
      {children}
    </div>
  );
}

/* ---------- Buttons ---------- */

export function ctaClass() {
  return "ml-cta";
}

/** Main button as a link: lime pill, label + arrow. */
export function CtaLink({
  icon = "arrowRight",
  className = "",
  children,
  ...props
}: ComponentProps<typeof Link> & { icon?: IconName | null }) {
  return (
    <Link {...props} className={`ml-cta ${className}`}>
      <span data-label>{children}</span>
      {icon ? <Icon name={icon} className="size-5" strokeWidth={2.25} /> : null}
    </Link>
  );
}

/** Secondary button: surface-2 pill, white text. Always below the main one, never beside it. */
export function SecondaryLink({
  icon,
  className = "",
  children,
  ...props
}: ComponentProps<typeof Link> & { icon?: IconName }) {
  return (
    <Link {...props} className={`ml-btn-2 ${className}`}>
      {icon ? <Icon name={icon} className="size-4" /> : null}
      {children}
    </Link>
  );
}

/** Floating bar fixed at the bottom of the screen, holding the one main button. */
export function BottomAction({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`ml-bottom-bar mt-auto ${className}`}>{children}</div>;
}

/* ---------- Data ---------- */

type PillTone = "keep" | "remove" | "first" | "neutral" | "accent" | "done";

/** Status pill: « À GARDER » (lime text), « À SUPPRIMER » (red text), « N°1 » (lime fill). */
export function StatusPill({
  tone = "neutral",
  children,
  className = "",
}: {
  tone?: PillTone;
  children: ReactNode;
  className?: string;
}) {
  const styles: Record<PillTone, string> = {
    keep: "text-accent",
    remove: "text-bad",
    first: "!bg-accent text-ink",
    neutral: "text-fg",
    accent: "text-accent",
    done: "text-good",
  };
  return (
    <span className={`ml-pill ${styles[tone]} ${className}`}>{children}</span>
  );
}

/** Progress bar: 6px, lime fill, animated. thick: 10px with a lime glow (the week of missions). */
export function ProgressBar({
  value,
  max = 100,
  label,
  thick = false,
  className = "",
}: {
  value: number;
  max?: number;
  label?: string;
  thick?: boolean;
  className?: string;
}) {
  const pct = Math.max(0, Math.min(1, value / max));
  return (
    <div
      className={`ml-bar ${thick ? "ml-bar--thick" : ""} ${className}`}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-label={label}
    >
      <span className="animate-bar" style={{ width: `${pct * 100}%` }} />
    </div>
  );
}

/** Photo thumbnail for list rows: 48px round by default, or a 56px rounded square. */
export function Thumb({
  scene,
  src,
  square = false,
  className = "",
}: {
  /** Example photo (demo). */
  scene?: PhotoScene;
  /** The user's own photo, through a short-lived signed URL. */
  src?: string;
  square?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`block shrink-0 overflow-hidden ring-1 ring-white/10 ${square ? "size-14 rounded-2xl" : "size-12 rounded-full"} ${className}`}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element -- signed URL valid a few minutes: nothing to optimise or cache
        <img
          src={src}
          alt=""
          referrerPolicy="no-referrer"
          className="size-full object-cover"
        />
      ) : scene ? (
        <Photo scene={scene} className="size-full" />
      ) : null}
    </span>
  );
}

/** Icon tile the size of a thumbnail (for rows without a photo). */
export function IconTile({
  icon,
  className = "",
}: {
  icon: IconName;
  className?: string;
}) {
  return (
    <span
      className={`flex size-12 shrink-0 items-center justify-center rounded-full bg-surface-2 text-fg ${className}`}
    >
      <Icon name={icon} className="size-5" strokeWidth={1.75} />
    </span>
  );
}

/** List row: thumbnail left, white title, one grey line, control right. ~60px tall, rows packed tight. */
export function ListRow({
  lead,
  top,
  title,
  sub,
  right,
  className = "",
}: {
  lead?: ReactNode;
  /** Small line above the title (status pill, position). */
  top?: ReactNode;
  title: ReactNode;
  sub?: ReactNode;
  right?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex min-h-[3.75rem] items-center gap-3 ${className}`}>
      {lead}
      <div className="min-w-0 flex-1">
        {top ? (
          <div className="mb-0.5 flex items-center gap-2">{top}</div>
        ) : null}
        <p className="text-[0.9375rem] leading-snug font-semibold">{title}</p>
        {sub ? (
          <p className="mt-px line-clamp-2 text-[0.75rem] leading-snug text-muted">
            {sub}
          </p>
        ) : null}
      </div>
      {right}
    </div>
  );
}

/** Stat card: label top-left, one big white number, a sparkline or ring on the right. One card, one number. */
export function StatCard({
  label,
  value,
  unit,
  chart,
  tone = "fg",
  className = "",
}: {
  label: string;
  value: ReactNode;
  unit?: string;
  chart?: ReactNode;
  tone?: "fg" | "accent";
  className?: string;
}) {
  return (
    <div
      className={`ml-card flex items-end justify-between gap-3 p-4 ${className}`}
    >
      <div className="min-w-0">
        <Label>{label}</Label>
        <p
          className={`ml-num mt-2 text-[1.75rem] ${tone === "accent" ? "text-accent" : ""}`}
        >
          {value}
          {unit ? (
            <span className="ml-1 text-sm font-semibold text-muted">
              {unit}
            </span>
          ) : null}
        </p>
      </div>
      {chart}
    </div>
  );
}

/** Short grey note with an icon (privacy, demo, guarantees). */
export function Note({
  children,
  icon = "shield",
  className = "",
}: {
  children: ReactNode;
  icon?: IconName;
  className?: string;
}) {
  return (
    <div
      className={`flex gap-3 text-[0.8125rem] leading-snug text-muted ${className}`}
    >
      <Icon
        name={icon}
        className="mt-px size-4 text-muted"
        strokeWidth={1.75}
      />
      <div>{children}</div>
    </div>
  );
}

/** Round check mark used in "what you get" lists. */
export function CheckDot({ tone = "accent" }: { tone?: "accent" | "good" }) {
  return (
    <span
      aria-hidden
      className={`flex size-6 shrink-0 items-center justify-center rounded-full text-ink ${tone === "good" ? "bg-good" : "bg-accent"}`}
    >
      <Icon name="check" className="size-3.5" strokeWidth={3} />
    </span>
  );
}

/** Segmented score bar: 24 small vertical segments, lime (or red) up to the score. */
export function SegmentedBar({
  value,
  tone = "accent",
  label,
  segments = 24,
  className = "",
}: {
  value: number;
  tone?: "accent" | "bad";
  label?: string;
  segments?: number;
  className?: string;
}) {
  const on = Math.round((Math.max(0, Math.min(100, value)) / 100) * segments);
  return (
    <div
      className={`ml-seg ${tone === "bad" ? "text-bad" : "text-accent"} ${className}`}
      role="meter"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      aria-label={label}
    >
      {Array.from({ length: segments }, (_, i) => (
        <span
          key={i}
          data-on={i < on ? "" : undefined}
          style={i < on ? { animationDelay: `${i * 25}ms` } : undefined}
        />
      ))}
    </div>
  );
}

type DotTone =
  | "keep"
  | "first"
  | "remove"
  | "add"
  | "done"
  | "today"
  | "locked";

/** Round status mark on the right of a row: lime check, lime « 1 », red cross, dashed plus, lock. */
export function StatusDot({ tone, label }: { tone: DotTone; label: string }) {
  const base = "flex size-6 shrink-0 items-center justify-center rounded-full";
  const body: Record<DotTone, ReactNode> = {
    keep: <Icon name="check" className="size-3.5" strokeWidth={3.25} />,
    done: <Icon name="check" className="size-3.5" strokeWidth={3.25} />,
    first: <span className="text-[0.75rem] font-extrabold">1</span>,
    remove: <Icon name="x" className="size-3.5" strokeWidth={3.25} />,
    add: <Icon name="plus" className="size-3.5" strokeWidth={2.75} />,
    today: null,
    locked: <Icon name="lock" className="size-3" strokeWidth={2.25} />,
  };
  const look: Record<DotTone, string> = {
    keep: "bg-accent text-ink",
    done: "bg-accent text-ink",
    first: "bg-accent text-ink",
    remove: "bg-bad text-ink",
    add: "border-[1.5px] border-dashed border-accent text-accent",
    today: "border-2 border-accent shadow-[0_0_8px_rgb(61_227_166/0.5)]",
    locked: "bg-surface-2 text-label",
  };
  return (
    <span className={`${base} ${look[tone]}`} role="img" aria-label={label}>
      {body[tone]}
    </span>
  );
}

/** A sentence whose keyword sits in a pill: « Tes [photos] sont à revoir ». {k} marks the keyword. */
export function KeywordPhrase({
  phrase,
  keyword,
  className = "",
}: {
  phrase: string;
  keyword: string;
  className?: string;
}) {
  const [before, after = ""] = phrase.split("{k}");
  return (
    <p className={`text-[0.9375rem] leading-relaxed ${className}`}>
      {before}
      <span className="mx-0.5 rounded-full border border-white/10 bg-surface-2 px-2.5 py-0.5 font-semibold whitespace-nowrap text-fg">
        {keyword}
      </span>
      {after}
    </p>
  );
}

/** Text where **words** are bold (coach messages). */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
        part.startsWith("**") ? (
          <strong key={i} className="font-bold text-fg">
            {part.slice(2, -2)}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** MatchLift's coach mark: a small glowing blue-violet orb with a double chevron pointing up ("lift"). */
export function CoachMark({
  big = false,
  className = "",
}: {
  big?: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#b9c2ff,#6d6cf0_45%,#3b2f9e)] text-white ${
        big
          ? "size-14 shadow-[0_0_28px_rgb(105_71_206/0.6),inset_0_-3px_6px_rgb(0_0_0/0.3)]"
          : "size-7 shadow-[0_0_12px_rgb(105_71_206/0.55)]"
      } ${className}`}
    >
      <Icon
        name="chevrons"
        className={`-rotate-90 ${big ? "size-6" : "size-3.5"}`}
        strokeWidth={2.75}
      />
    </span>
  );
}

/** Change pill: « ↗ +40 » in lime (up) or red (down). */
export function DeltaPill({
  value,
  className = "",
}: {
  value: number;
  className?: string;
}) {
  const up = value >= 0;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.75rem] font-bold tabular-nums ${
        up ? "bg-accent/15 text-accent" : "bg-bad/15 text-bad"
      } ${className}`}
    >
      <Icon
        name="arrowUpRight"
        className={`size-3 ${up ? "" : "rotate-90"}`}
        strokeWidth={2.75}
      />
      {up ? "+" : ""}
      {value}
    </span>
  );
}

/** Meter: label on the left, value on the right, a dashed gauge underneath. */
export function Meter({
  label,
  valueText,
  value,
  tone = "accent",
  className = "",
}: {
  label: ReactNode;
  valueText: ReactNode;
  value: number;
  tone?: "accent" | "bad";
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="mb-1.5 flex items-baseline justify-between gap-3 text-[0.75rem]">
        <span className="font-semibold text-muted">{label}</span>
        <span className="font-bold text-fg tabular-nums">{valueText}</span>
      </div>
      <SegmentedBar
        value={value}
        tone={tone}
        segments={30}
        label={typeof label === "string" ? label : undefined}
        className="ml-seg--dash"
      />
    </div>
  );
}

/**
 * Segmented control: a dark pill track, the chosen option a light pill. Radios in labels, so it
 * works without JS. Show the matching content with `group-has-[.<inputClass>:checked]/<group>:block`.
 */
export function SegmentedControl({
  name,
  label,
  options,
  defaultIndex = 0,
  className = "",
}: {
  name: string;
  label: string;
  options: { label: ReactNode; inputClass: string }[];
  defaultIndex?: number;
  className?: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={`ml-segctl ${className}`}
    >
      {options.map((o, i) => (
        <label key={o.inputClass}>
          <input
            type="radio"
            name={name}
            defaultChecked={i === defaultIndex}
            className={`sr-only ${o.inputClass}`}
          />
          {o.label}
        </label>
      ))}
    </div>
  );
}

/** Metadata chip (Linear-like): small bordered pill with an icon, read-only. */
export function MetaChip({
  icon,
  children,
  tone = "fg",
}: {
  icon: IconName;
  children: ReactNode;
  tone?: "fg" | "accent" | "bad";
}) {
  const color =
    tone === "accent"
      ? "text-accent"
      : tone === "bad"
        ? "text-bad"
        : "text-muted";
  return (
    <span className="ml-chip">
      <Icon name={icon} className={`size-3.5 ${color}`} strokeWidth={2.25} />
      {children}
    </span>
  );
}

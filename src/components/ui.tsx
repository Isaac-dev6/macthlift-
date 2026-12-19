import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { FakePhoto, type PhotoScene } from "./FakePhoto";
import { Icon, type IconName } from "./Icon";

/*
 * MatchLift design system: every screen is built from these pieces
 * (and the .ml-* classes in src/app/globals.css). Create once, reuse everywhere.
 */

/**
 * Screen wrapper: fade + slight slide in (200 ms) on every screen.
 * fill: at least one screen tall, so a short screen still has its button at the very bottom.
 */
export function Screen({ children, className = "", fill = false }: { children: ReactNode; className?: string; fill?: boolean }) {
  return (
    <div className={`animate-screen ${fill ? "flex min-h-[calc(100dvh-6.5rem)] flex-col" : ""} ${className}`}>{children}</div>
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
  const color = tone === "accent" ? "!text-accent" : tone === "bad" ? "!text-bad" : "";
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
export function SectionTitle({ label, title, className = "" }: { label?: string; title: string; className?: string }) {
  return (
    <div className={`mb-3 ${className}`}>
      {label ? <Label className="mb-1.5">{label}</Label> : null}
      <h2 className="ml-h2">{title}</h2>
    </div>
  );
}

export function Card({ children, className = "", style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={`ml-card p-5 ${className}`} style={style}>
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
export function BottomAction({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`ml-bottom-bar mt-auto ${className}`}>{children}</div>;
}

/* ---------- Data ---------- */

type PillTone = "keep" | "remove" | "first" | "neutral" | "accent" | "done";

/** Status pill: « À GARDER » (lime text), « À SUPPRIMER » (red text), « N°1 » (lime fill). */
export function StatusPill({ tone = "neutral", children, className = "" }: { tone?: PillTone; children: ReactNode; className?: string }) {
  const styles: Record<PillTone, string> = {
    keep: "text-accent",
    remove: "text-bad",
    first: "!bg-accent text-ink",
    neutral: "text-fg",
    accent: "text-accent",
    done: "text-good",
  };
  return <span className={`ml-pill ${styles[tone]} ${className}`}>{children}</span>;
}

/** Thin progress bar: 6px, lime fill, animated. */
export function ProgressBar({ value, max = 100, label, className = "" }: { value: number; max?: number; label?: string; className?: string }) {
  const pct = Math.max(0, Math.min(1, value / max));
  return (
    <div
      className={`ml-bar ${className}`}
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

/** 56×56 photo thumbnail, radius 16. */
export function Thumb({ scene, className = "" }: { scene: PhotoScene; className?: string }) {
  return (
    <span className={`block size-14 shrink-0 overflow-hidden rounded-2xl ${className}`}>
      <FakePhoto scene={scene} className="size-full" />
    </span>
  );
}

/** Icon tile the size of a thumbnail (for rows without a photo). */
export function IconTile({ icon, className = "" }: { icon: IconName; className?: string }) {
  return (
    <span className={`flex size-14 shrink-0 items-center justify-center rounded-2xl bg-surface-2 text-fg ${className}`}>
      <Icon name={icon} className="size-6" strokeWidth={1.5} />
    </span>
  );
}

/** List row: thumbnail left, white title, grey sub-text, control right. ~72px tall. */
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
    <div className={`flex min-h-[4.5rem] items-center gap-3.5 ${className}`}>
      {lead}
      <div className="min-w-0 flex-1">
        {top ? <div className="mb-1 flex items-center gap-2">{top}</div> : null}
        <p className="text-[0.9375rem] leading-snug font-semibold">{title}</p>
        {sub ? <p className="mt-0.5 line-clamp-2 text-[0.8125rem] leading-snug text-muted">{sub}</p> : null}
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
    <div className={`ml-card flex items-end justify-between gap-3 p-4 ${className}`}>
      <div className="min-w-0">
        <Label>{label}</Label>
        <p className={`ml-num mt-2 text-[2rem] ${tone === "accent" ? "text-accent" : ""}`}>
          {value}
          {unit ? <span className="ml-1 text-sm font-semibold text-muted">{unit}</span> : null}
        </p>
      </div>
      {chart}
    </div>
  );
}

/** Short grey note with an icon (privacy, demo, guarantees). */
export function Note({ children, icon = "shield", className = "" }: { children: ReactNode; icon?: IconName; className?: string }) {
  return (
    <div className={`flex gap-3 text-[0.8125rem] leading-snug text-muted ${className}`}>
      <Icon name={icon} className="mt-px size-4 text-muted" strokeWidth={1.75} />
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

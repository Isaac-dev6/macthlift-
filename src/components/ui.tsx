import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { Icon, type IconName } from "./Icon";

const base =
  "flex w-full items-center justify-center gap-2 rounded-2xl px-4 text-center font-bold tracking-tight transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-35 disabled:shadow-none";

export const buttonStyles = {
  /** The one big action of the screen. */
  primary: `${base} min-h-16 bg-accent text-lg text-ink shadow-[0_12px_40px_-12px_rgb(200_255_46/0.65)] hover:bg-accent-strong`,
  secondary: `${base} min-h-14 border border-line bg-surface text-lg text-fg hover:bg-surface-2`,
  ghost: `${base} min-h-12 text-base font-semibold text-muted hover:text-fg`,
};

type Variant = keyof typeof buttonStyles;

export function ButtonLink({
  variant = "primary",
  className = "",
  arrow = false,
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; arrow?: boolean }) {
  return (
    <Link {...props} className={`${buttonStyles[variant]} ${className}`}>
      {children}
      {arrow ? <Icon name="arrowRight" className="size-5" strokeWidth={2.5} /> : null}
    </Link>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-3xl border border-white/[0.07] bg-surface p-5 shadow-[0_20px_50px_-30px_rgb(0_0_0/0.9)] ${className}`}
    >
      {children}
    </div>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-sm font-bold tracking-[0.14em] text-accent uppercase ${className}`}>{children}</p>
  );
}

export function PageTitle({
  title,
  subtitle,
  eyebrow,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
}) {
  return (
    <header className="mb-8">
      {eyebrow ? <Eyebrow className="mb-3">{eyebrow}</Eyebrow> : null}
      <h1 className="text-[2.35rem] leading-[1.02] font-black tracking-[-0.035em] text-balance">{title}</h1>
      {subtitle ? <p className="mt-4 text-lg leading-snug text-muted">{subtitle}</p> : null}
    </header>
  );
}

/** Section heading with an optional "01"-style index. */
export function SectionTitle({
  children,
  index,
  hint,
}: {
  children: ReactNode;
  index?: number;
  hint?: string;
}) {
  return (
    <div className="mb-5">
      <h2 className="flex items-baseline gap-3 text-2xl leading-tight font-black tracking-[-0.025em]">
        {index ? (
          <span className="text-base font-bold text-accent tabular-nums">{String(index).padStart(2, "0")}</span>
        ) : null}
        <span>{children}</span>
      </h2>
      {hint ? <p className="mt-2 text-base text-muted">{hint}</p> : null}
    </div>
  );
}

export function Note({ children, icon = "shield" }: { children: ReactNode; icon?: IconName }) {
  return (
    <div className="flex gap-3 rounded-2xl border border-white/[0.07] bg-surface px-4 py-3.5 text-base leading-snug text-muted">
      <Icon name={icon} className="mt-0.5 size-5 text-accent" />
      <div>{children}</div>
    </div>
  );
}

export function Badge({ tone, children }: { tone: "keep" | "remove" | "neutral"; children: ReactNode }) {
  const styles = {
    keep: "bg-accent text-ink",
    remove: "bg-bad text-white",
    neutral: "bg-white/10 text-fg",
  }[tone];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-sm leading-none font-extrabold ${styles}`}
    >
      {tone === "keep" ? <Icon name="check" className="size-3.5" strokeWidth={3.5} /> : null}
      {tone === "remove" ? <Icon name="x" className="size-3.5" strokeWidth={3.5} /> : null}
      {children}
    </span>
  );
}

/** Sticky bottom bar for the main action: always reachable with the thumb. */
export function BottomAction({ children }: { children: ReactNode }) {
  return (
    <div className="sticky bottom-0 z-20 -mx-5 mt-10 bg-gradient-to-t from-ink via-ink/95 to-transparent px-5 pt-8 pb-[max(1rem,env(safe-area-inset-bottom))]">
      {children}
    </div>
  );
}

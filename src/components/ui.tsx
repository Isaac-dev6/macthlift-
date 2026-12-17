import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";

const base =
  "flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl px-6 text-center text-lg font-semibold transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40";

export const buttonStyles = {
  primary: `${base} bg-accent text-ink hover:bg-accent-strong`,
  secondary: `${base} border border-line bg-surface text-fg hover:bg-surface-2`,
  ghost: `${base} text-muted hover:text-fg`,
};

type Variant = keyof typeof buttonStyles;

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link {...props} className={`${buttonStyles[variant]} ${className}`} />;
}

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-3xl border border-line bg-surface p-5 ${className}`}>
      {children}
    </div>
  );
}

export function PageTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <header className="mb-6">
      <h1 className="text-3xl font-bold leading-tight tracking-tight">{title}</h1>
      {subtitle ? <p className="mt-3 text-lg text-muted">{subtitle}</p> : null}
    </header>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="mb-4 text-xl font-bold tracking-tight">{children}</h2>;
}

export function Note({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-2xl border border-accent/30 bg-accent/10 px-4 py-3 text-base text-accent">
      {children}
    </p>
  );
}

/** Sticky bottom bar for the main action: always reachable with the thumb. */
export function BottomAction({ children }: { children: ReactNode }) {
  return (
    <div className="sticky bottom-0 -mx-5 mt-8 border-t border-line bg-ink/95 px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur">
      {children}
    </div>
  );
}

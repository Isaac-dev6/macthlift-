import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { Icon, type IconName } from "./Icon";

/*
 * Shared building blocks, modelled on the WIT site's components
 * (see the .ml-* classes in src/app/globals.css).
 */

type CtaVariant = "lime" | "dark" | "light";

export function ctaClass(variant: CtaVariant = "lime") {
  return variant === "lime" ? "ml-cta" : `ml-cta ml-cta--${variant}`;
}

/** Background + spinning ring of a pill CTA. Put it first inside the button or link. */
export function CtaLayers() {
  return (
    <>
      <span aria-hidden className="ml-cta__bg" />
      <span aria-hidden className="ml-cta__ring" />
    </>
  );
}

/** Big pill link, WIT style: label + ↗ arrow. */
export function CtaLink({
  variant = "lime",
  icon = "arrowUpRight",
  className = "",
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: CtaVariant; icon?: IconName | null }) {
  return (
    <Link {...props} className={`${ctaClass(variant)} ${className}`}>
      <CtaLayers />
      <span data-label>{children}</span>
      {icon ? <Icon name={icon} className="size-4" strokeWidth={2.5} /> : null}
    </Link>
  );
}

/** Recessed section label (WIT "Annonces", "Services", "FAQ"). */
export function Tag({
  children,
  tone = "default",
  className = "",
}: {
  children: ReactNode;
  tone?: "default" | "accent" | "bad";
  className?: string;
}) {
  const toneClass = tone === "default" ? "" : `ml-tag--${tone}`;
  return (
    <span className={`ml-tag ${toneClass} ${className}`}>
      <span>{children}</span>
    </span>
  );
}

/** Two-tone title: first line white, second line grey. */
export function Title({
  first,
  second,
  as: As = "h2",
  className = "",
}: {
  first: string;
  second?: string;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <As className={`ml-title ${className}`}>
      <span>{first}</span>
      {second ? <span>{second}</span> : null}
    </As>
  );
}

/** Section header: tag, two-tone title, optional lead. */
export function SectionHead({
  tag,
  first,
  second,
  lead,
  as = "h2",
  tone,
  className = "",
}: {
  tag?: string;
  first: string;
  second?: string;
  lead?: string;
  as?: "h1" | "h2";
  tone?: "default" | "accent" | "bad";
  className?: string;
}) {
  return (
    <header className={`mb-7 ${className}`}>
      {tag ? (
        <Tag tone={tone} className="mb-5">
          {tag}
        </Tag>
      ) : null}
      <Title first={first} second={second} as={as} />
      {lead ? <p className="ml-lead mt-4">{lead}</p> : null}
    </header>
  );
}

export function Mono({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`ml-mono ${className}`}>{children}</p>;
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`ml-card p-5 ${className}`}>{children}</div>;
}

export function Panel({
  children,
  tone = "accent",
  className = "",
}: {
  children: ReactNode;
  tone?: "accent" | "bad";
  className?: string;
}) {
  return <div className={`ml-panel ${tone === "bad" ? "ml-panel--bad" : ""} ${className}`}>{children}</div>;
}

export function Note({ children, icon = "shield" }: { children: ReactNode; icon?: IconName }) {
  return (
    <div className="ml-card flex gap-3 rounded-3xl px-4 py-4 text-base leading-snug text-muted">
      <Icon name={icon} className="mt-0.5 size-5 text-accent" />
      <div>{children}</div>
    </div>
  );
}

/** Keep / remove badge, sits on photos like WIT's "À vendre". */
export function Badge({ tone, children }: { tone: "keep" | "remove" | "neutral"; children: ReactNode }) {
  const styles = {
    keep: "bg-accent text-ink",
    remove: "bg-bad text-white",
    neutral: "bg-ink/75 text-fg backdrop-blur",
  }[tone];
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm leading-none font-bold ${styles}`}>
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

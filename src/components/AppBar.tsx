import { useTranslations } from "next-intl";
import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import { BackLink } from "./BackLink";
import { Icon, type IconName } from "./Icon";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Photo } from "./Photo";

/**
 * Top bar of the app screens (result, report, journey): a round button on the left
 * (back, or Alex's photo ringed in lime), the screen's name in a centred pill, the language on the right.
 * It replaces the site header (logo) on these screens: see `body:has([data-appbar])` in globals.css.
 */
export function AppBar({
  title,
  icon,
  back,
  className = "",
}: {
  title: string;
  icon: IconName;
  back?: ComponentProps<typeof Link>["href"];
  className?: string;
}) {
  const t = useTranslations("nav");
  return (
    <div
      data-appbar
      className={`flex items-center justify-between gap-3 ${className}`}
    >
      {back ? (
        <BackLink href={back} />
      ) : (
        <Link
          href="/report"
          aria-label={t("profileAria")}
          className="block size-11 shrink-0 overflow-hidden rounded-full p-[2px] ring-2 ring-accent/70"
        >
          <Photo scene="portrait" className="size-full rounded-full" />
        </Link>
      )}
      <p className="flex h-9 min-w-0 items-center gap-2 rounded-full border border-white/[0.07] bg-surface-2/80 px-3.5 text-[0.8125rem] font-semibold">
        <Icon name={icon} className="size-4 text-muted" strokeWidth={1.75} />
        <span className="truncate">{title}</span>
      </p>
      <LanguageSwitcher />
    </div>
  );
}

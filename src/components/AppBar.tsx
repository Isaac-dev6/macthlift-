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
      className={`-mx-5 flex items-center justify-between gap-3 border-b border-white/[0.07] px-5 pb-3 ${className}`}
    >
      {back ? (
        <BackLink href={back} />
      ) : (
        <Link
          href="/report"
          aria-label={t("profileAria")}
          className="block size-11 shrink-0 overflow-hidden rounded-full p-[2.5px] [background:conic-gradient(var(--color-blue)_0_70%,rgb(255_255_255/0.12)_70%_100%)]"
        >
          <Photo scene="portrait" className="size-full rounded-full ring-2 ring-black" />
        </Link>
      )}
      <p className="flex min-w-0 items-center gap-2 text-[1rem] font-semibold">
        <Icon name={icon} className="size-[1.125rem] text-fg/80" strokeWidth={1.75} />
        <span className="truncate">{title}</span>
      </p>
      <LanguageSwitcher />
    </div>
  );
}

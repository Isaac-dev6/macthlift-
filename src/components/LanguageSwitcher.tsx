"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

export function LanguageSwitcher() {
  const t = useTranslations("common");
  const locale = useLocale();
  const pathname = usePathname();
  const other = locale === "fr" ? "en" : "fr";

  return (
    <Link
      href={pathname}
      locale={other}
      aria-label={t("switchLanguageLabel")}
      className="flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 text-base font-bold text-muted uppercase hover:text-fg"
    >
      {other}
    </Link>
  );
}

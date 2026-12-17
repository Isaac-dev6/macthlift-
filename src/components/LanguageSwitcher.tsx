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
      className="flex min-h-11 items-center rounded-full border border-line px-4 text-base font-medium text-muted hover:text-fg"
    >
      {t("switchLanguage")}
    </Link>
  );
}

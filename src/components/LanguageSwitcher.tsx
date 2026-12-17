"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

/** Round button, like the WIT header buttons. */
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
      className="ml-round ml-mono text-fg hover:border-accent/60"
    >
      {other}
    </Link>
  );
}

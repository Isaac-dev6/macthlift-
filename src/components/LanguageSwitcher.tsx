"use client";

import { useLocale, useTranslations } from "next-intl";
import { Suspense } from "react";
import { Link, usePathname } from "@/i18n/navigation";

const CLASS = "ml-round text-[0.75rem] font-semibold uppercase";

/**
 * Round button showing the other language, keeping the current page (secret links included).
 * The current path is only known at request time on pages like /r/<secret>, so the link sits
 * behind a Suspense boundary; meanwhile the same button is shown, not yet clickable.
 */
export function LanguageSwitcher() {
  const locale = useLocale();
  const other = locale === "fr" ? "en" : "fr";
  return (
    <Suspense fallback={<span className={CLASS}>{other}</span>}>
      <SwitchLink other={other} />
    </Suspense>
  );
}

function SwitchLink({ other }: { other: "fr" | "en" }) {
  const t = useTranslations("common");
  const pathname = usePathname();
  return (
    <Link
      href={pathname}
      locale={other}
      aria-label={t("switchLanguageLabel")}
      className={CLASS}
    >
      {other}
    </Link>
  );
}

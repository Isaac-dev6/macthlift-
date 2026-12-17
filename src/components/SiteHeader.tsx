import { useTranslations } from "next-intl";
import { productConfig } from "@/config/product";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function SiteHeader() {
  const t = useTranslations("common");
  return (
    <>
      {productConfig.demoMode ? (
        <div className="bg-accent px-4 py-2 text-center text-sm font-semibold text-ink">
          {t("demoBanner")}
        </div>
      ) : null}
      <div className="mx-auto flex w-full max-w-md items-center justify-between px-5 pt-4 pb-2">
        <Link
          href="/"
          aria-label={t("home")}
          className="flex min-h-11 items-center text-xl font-extrabold tracking-tight"
        >
          Match<span className="text-accent">Lift</span>
        </Link>
        <LanguageSwitcher />
      </div>
    </>
  );
}

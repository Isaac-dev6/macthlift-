import { useTranslations } from "next-intl";
import { productConfig } from "@/config/product";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";

/** Plain top bar (no blur: the bottom button bar is the only "glass" element). */
export function SiteHeader() {
  const t = useTranslations("common");
  return (
    <>
      {productConfig.demoMode ? (
        <div className="flex items-center justify-center gap-2 border-b border-line bg-surface px-4 py-1.5 text-[0.75rem] font-semibold text-muted">
          <span aria-hidden className="size-1.5 rounded-full bg-accent" />
          {t("demoBanner")}
        </div>
      ) : null}
      <div className="ml-site-bar mx-auto flex w-full max-w-md items-center justify-between px-5 py-3">
        <Link
          href="/"
          aria-label={t("home")}
          className="flex min-h-12 items-center"
        >
          <Logo />
        </Link>
        <LanguageSwitcher />
      </div>
    </>
  );
}

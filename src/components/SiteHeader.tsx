import { useTranslations } from "next-intl";
import { productConfig } from "@/config/product";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";

export function SiteHeader() {
  const t = useTranslations("common");
  return (
    <>
      {productConfig.demoMode ? (
        <div className="flex items-center justify-center gap-2 border-b border-white/[0.06] bg-surface px-4 py-2 text-sm font-semibold text-muted">
          <span aria-hidden className="size-2 rounded-full bg-accent" />
          {t("demoBanner")}
        </div>
      ) : null}
      <div className="mx-auto flex w-full max-w-md items-center justify-between px-5 pt-4 pb-2">
        <Link href="/" aria-label={t("home")} className="flex min-h-11 items-center">
          <Logo />
        </Link>
        <LanguageSwitcher />
      </div>
    </>
  );
}

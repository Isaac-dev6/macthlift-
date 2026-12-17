import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Logo } from "./Logo";

/** Footer as one big rounded card, WIT style. */
export function SiteFooter() {
  const t = useTranslations("common");
  return (
    <footer className="mx-auto mt-16 w-full max-w-md px-2 pb-4">
      <div className="ml-card rounded-[30px] px-6 pt-7 pb-6">
        <Logo />
        <p className="mt-4 text-base font-semibold">{t("footerTagline")}</p>
        <p className="ml-mono mt-7 text-muted">{t("footerInfo")}</p>
        <nav className="mt-2 flex flex-col">
          <Link href="/privacy" className="flex min-h-11 items-center text-base hover:text-accent">
            {t("privacy")}
          </Link>
          <Link href="/terms" className="flex min-h-11 items-center text-base hover:text-accent">
            {t("terms")}
          </Link>
        </nav>
        <p className="mt-5 border-t border-white/[0.07] pt-5 text-sm text-muted">{t("footerCopy")}</p>
      </div>
    </footer>
  );
}

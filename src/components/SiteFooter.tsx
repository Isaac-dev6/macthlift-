import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Logo } from "./Logo";

/** Quiet footer: logo, tagline, legal links. */
export function SiteFooter() {
  const t = useTranslations("common");
  return (
    <footer className="mx-auto mt-12 w-full max-w-md border-t border-line px-5 pt-6 pb-8">
      <Logo />
      <p className="ml-body mt-2">{t("footerTagline")}</p>
      <nav className="mt-3 flex flex-wrap gap-x-5">
        <Link href="/privacy" className="flex min-h-12 items-center text-[0.875rem] font-semibold hover:text-accent">
          {t("privacy")}
        </Link>
        <Link href="/terms" className="flex min-h-12 items-center text-[0.875rem] font-semibold hover:text-accent">
          {t("terms")}
        </Link>
      </nav>
      <p className="mt-2 text-[0.75rem] text-label">{t("footerCopy")}</p>
    </footer>
  );
}

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function SiteFooter() {
  const t = useTranslations("common");
  return (
    <footer className="mx-auto mt-12 flex w-full max-w-md flex-wrap gap-x-6 gap-y-1 border-t border-white/[0.06] px-5 pt-5 pb-8 text-base text-muted">
      <Link href="/privacy" className="flex min-h-11 items-center hover:text-fg">
        {t("privacy")}
      </Link>
      <Link href="/terms" className="flex min-h-11 items-center hover:text-fg">
        {t("terms")}
      </Link>
    </footer>
  );
}

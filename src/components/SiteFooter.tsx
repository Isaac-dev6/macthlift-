import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function SiteFooter() {
  const t = useTranslations("common");
  return (
    <footer className="mx-auto mt-10 flex w-full max-w-md flex-wrap gap-x-6 gap-y-2 border-t border-line px-5 py-6 text-base text-muted">
      <Link href="/privacy" className="min-h-11 py-2 hover:text-fg">
        {t("privacy")}
      </Link>
      <Link href="/terms" className="min-h-11 py-2 hover:text-fg">
        {t("terms")}
      </Link>
    </footer>
  );
}

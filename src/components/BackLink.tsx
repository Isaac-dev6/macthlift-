import { useTranslations } from "next-intl";
import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";

export function BackLink({ href }: { href: ComponentProps<typeof Link>["href"] }) {
  const t = useTranslations("common");
  return (
    <Link
      href={href}
      className="mb-4 inline-flex min-h-11 items-center gap-2 text-base font-medium text-muted hover:text-fg"
    >
      <span aria-hidden>←</span> {t("back")}
    </Link>
  );
}

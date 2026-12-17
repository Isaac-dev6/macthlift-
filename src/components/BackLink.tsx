import { useTranslations } from "next-intl";
import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import { Icon } from "./Icon";

/** Discreet back link, top-left. */
export function BackLink({ href }: { href: ComponentProps<typeof Link>["href"] }) {
  const t = useTranslations("common");
  return (
    <Link
      href={href}
      className="-ml-2 mb-4 inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-base font-semibold text-muted hover:text-fg"
    >
      <Icon name="arrowLeft" className="size-5" /> {t("back")}
    </Link>
  );
}

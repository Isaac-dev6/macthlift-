import { useTranslations } from "next-intl";
import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import { Icon } from "./Icon";

/** Discreet back link: round button + label. */
export function BackLink({ href }: { href: ComponentProps<typeof Link>["href"] }) {
  const t = useTranslations("common");
  return (
    <Link href={href} className="mb-6 inline-flex items-center gap-3 text-base font-semibold text-muted hover:text-fg">
      <span className="ml-round size-10">
        <Icon name="arrowLeft" className="size-4" />
      </span>
      {t("back")}
    </Link>
  );
}

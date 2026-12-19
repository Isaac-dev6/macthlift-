import { useTranslations } from "next-intl";
import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import { Icon } from "./Icon";

/** Discreet back button, top left (round, no label: the tunnel only shows the main button). */
export function BackLink({ href, className = "" }: { href: ComponentProps<typeof Link>["href"]; className?: string }) {
  const t = useTranslations("common");
  return (
    <Link href={href} aria-label={t("back")} className={`ml-round ${className}`}>
      <Icon name="arrowLeft" className="size-5" strokeWidth={1.75} />
    </Link>
  );
}

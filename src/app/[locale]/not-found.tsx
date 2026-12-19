import { useTranslations } from "next-intl";
import { CtaLink, Screen, ScreenHead } from "@/components/ui";

export default function NotFound() {
  const t = useTranslations("errors");
  return (
    <Screen className="space-y-6 pt-10 pb-6">
      <ScreenHead label="404" title={t("notFoundTitle")} lead={t("notFoundText")} />
      <CtaLink href="/">{t("home")}</CtaLink>
    </Screen>
  );
}

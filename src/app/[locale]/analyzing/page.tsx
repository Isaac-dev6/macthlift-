import { getTranslations } from "next-intl/server";
import { Screen, ScreenHead } from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";
import { AnalyzingSteps } from "./AnalyzingSteps";

export default async function AnalyzingPage({ params }: PageProps<"/[locale]/analyzing">) {
  await resolveLocale(params);
  const t = await getTranslations("analyzing");
  return (
    <Screen className="pt-4 pb-8">
      <ScreenHead label={t("eyebrow")} title={t("title")} lead={t("subtitle")} />
      <AnalyzingSteps />
    </Screen>
  );
}

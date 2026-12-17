import { getTranslations } from "next-intl/server";
import { PageTitle } from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";
import { AnalyzingSteps } from "./AnalyzingSteps";

export default async function AnalyzingPage({ params }: PageProps<"/[locale]/analyzing">) {
  await resolveLocale(params);
  const t = await getTranslations("analyzing");
  return (
    <div className="pt-6 pb-6">
      <PageTitle title={t("title")} subtitle={t("subtitle")} />
      <AnalyzingSteps />
    </div>
  );
}

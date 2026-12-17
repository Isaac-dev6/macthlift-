import { getTranslations } from "next-intl/server";
import { Eyebrow } from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";
import { AnalyzingSteps } from "./AnalyzingSteps";

export default async function AnalyzingPage({ params }: PageProps<"/[locale]/analyzing">) {
  await resolveLocale(params);
  const t = await getTranslations("analyzing");
  return (
    <div className="pt-6 pb-6 text-center">
      <Eyebrow>{t("eyebrow")}</Eyebrow>
      <h1 className="mt-3 text-[2.1rem] leading-[1.05] font-black tracking-[-0.035em] text-balance">{t("title")}</h1>
      <p className="mt-3 text-lg text-muted">{t("subtitle")}</p>
      <div className="text-left">
        <AnalyzingSteps />
      </div>
    </div>
  );
}

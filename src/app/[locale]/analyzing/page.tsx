import { getTranslations } from "next-intl/server";
import { Tag } from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";
import { AnalyzingSteps } from "./AnalyzingSteps";

export default async function AnalyzingPage({ params }: PageProps<"/[locale]/analyzing">) {
  await resolveLocale(params);
  const t = await getTranslations("analyzing");
  return (
    <div className="relative isolate pt-6 pb-6 text-center">
      <div aria-hidden className="ml-hero-bg" />
      <Tag tone="accent">{t("eyebrow")}</Tag>
      <h1 className="ml-title mt-5">
        <span>{t("title")}</span>
      </h1>
      <p className="ml-lead mt-3">{t("subtitle")}</p>
      <div className="text-left">
        <AnalyzingSteps />
      </div>
    </div>
  );
}

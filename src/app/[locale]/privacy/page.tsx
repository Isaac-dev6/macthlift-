import { getTranslations } from "next-intl/server";
import { LegalPage } from "@/components/LegalPage";
import { productConfig } from "@/config/product";
import { resolveLocale } from "@/i18n/locale-param";

export default async function PrivacyPage({ params }: PageProps<"/[locale]/privacy">) {
  await resolveLocale(params);
  const t = await getTranslations("privacy");
  const { imagesDays, resultsDays } = productConfig.retention;

  return (
    <LegalPage
      tag={t("title")}
      heading={t("heading")}
      heading2={t("heading2")}
      draft={t("draft")}
      sections={[
        { title: t("whatTitle"), body: t("whatText") },
        { title: t("whyTitle"), body: t("whyText") },
        { title: t("keepTitle"), body: t("keepText", { imagesDays, resultsDays }) },
        { title: t("deleteTitle"), body: t("deleteText") },
        { title: t("whereTitle"), body: t("whereText") },
      ]}
    />
  );
}

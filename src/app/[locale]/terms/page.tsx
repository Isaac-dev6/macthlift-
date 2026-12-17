import { getTranslations } from "next-intl/server";
import { LegalPage } from "@/components/LegalPage";
import { resolveLocale } from "@/i18n/locale-param";

export default async function TermsPage({ params }: PageProps<"/[locale]/terms">) {
  await resolveLocale(params);
  const t = await getTranslations("terms");

  return (
    <LegalPage
      title={t("title")}
      draft={t("draft")}
      sections={[
        { title: t("publisherTitle"), body: t("publisherText") },
        { title: t("serviceTitle"), body: t("serviceText") },
        { title: t("priceTitle"), body: t("priceText") },
        { title: t("withdrawalTitle"), body: t("withdrawalText") },
        { title: t("ageTitle"), body: t("ageText") },
      ]}
    />
  );
}

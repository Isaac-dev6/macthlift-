import { getTranslations } from "next-intl/server";
import { BackLink } from "@/components/BackLink";
import { PageTitle } from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";
import { UploadForm } from "./UploadForm";

export default async function UploadPage({ params }: PageProps<"/[locale]/upload">) {
  await resolveLocale(params);
  const t = await getTranslations("upload");
  return (
    <div>
      <BackLink href="/questions" />
      <PageTitle title={t("title")} subtitle={t("subtitle")} />
      <UploadForm />
    </div>
  );
}

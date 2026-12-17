import { getTranslations } from "next-intl/server";
import { BackLink } from "@/components/BackLink";
import { SectionHead, Tag } from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";
import { UploadForm } from "./UploadForm";

export default async function UploadPage({ params }: PageProps<"/[locale]/upload">) {
  await resolveLocale(params);
  const t = await getTranslations("upload");
  return (
    <div className="pt-2">
      <div className="mb-6 flex items-center justify-between gap-3">
        <BackLink href="/questions" />
        <Tag className="mb-6">{t("tag")}</Tag>
      </div>
      <SectionHead first={t("title")} second={t("title2")} lead={t("subtitle")} as="h1" />
      <UploadForm />
    </div>
  );
}

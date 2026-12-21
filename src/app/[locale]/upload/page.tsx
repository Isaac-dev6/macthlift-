import { getTranslations } from "next-intl/server";
import { BackLink } from "@/components/BackLink";
import { Screen, ScreenHead } from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";
import { isStorageConfigured } from "@/lib/storage/client";
import { UploadForm } from "./UploadForm";

export default async function UploadPage({ params }: PageProps<"/[locale]/upload">) {
  await resolveLocale(params);
  const t = await getTranslations("upload");
  return (
    <Screen fill className="pt-1">
      <BackLink href="/questions" className="mb-6" />
      <ScreenHead label={t("tag")} title={t("title")} lead={t("subtitle")} />
      <UploadForm stored={isStorageConfigured()} />
    </Screen>
  );
}

import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { Screen, ScreenHead } from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";
import { AnalyzingSteps } from "../../../analyzing/AnalyzingSteps";

/** Progress screen right after the upload, then the result at /r/<secret>. */
export default function SecretAnalyzingPage({
  params,
}: PageProps<"/[locale]/r/[secret]/analyzing">) {
  return (
    <Suspense fallback={<div className="min-h-[70dvh]" />}>
      <SecretAnalyzing params={params} />
    </Suspense>
  );
}

async function SecretAnalyzing({
  params,
}: {
  params: PageProps<"/[locale]/r/[secret]/analyzing">["params"];
}) {
  const { secret } = await params;
  await resolveLocale(params);
  const t = await getTranslations("analyzing");
  return (
    <Screen className="pt-4 pb-8">
      <ScreenHead
        label={t("eyebrow")}
        title={t("title")}
        lead={t("subtitle")}
      />
      <AnalyzingSteps to={`/r/${secret}`} />
    </Screen>
  );
}

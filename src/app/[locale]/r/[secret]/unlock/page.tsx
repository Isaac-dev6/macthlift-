import { notFound } from "next/navigation";
import { Suspense } from "react";
import { resolveLocale } from "@/i18n/locale-param";
import { analysisExists } from "@/lib/storage/analyses";
import { isStorageConfigured } from "@/lib/storage/client";
import { trackEvent } from "@/lib/storage/events";
import { UnlockScreen } from "../../../unlock/UnlockScreen";

/** Unlock screen for a stored result. Reaching it counts one « unlock clicked » for today. */
export default function SecretUnlockPage({
  params,
}: PageProps<"/[locale]/r/[secret]/unlock">) {
  return (
    <Suspense fallback={<div className="min-h-[70dvh]" />}>
      <SecretUnlock params={params} />
    </Suspense>
  );
}

async function SecretUnlock({
  params,
}: {
  params: PageProps<"/[locale]/r/[secret]/unlock">["params"];
}) {
  const { secret } = await params;
  const locale = await resolveLocale(params);
  if (!isStorageConfigured() || !(await analysisExists(secret))) notFound();
  await trackEvent("unlock_clicked", locale);
  return <UnlockScreen locale={locale} backHref={`/r/${secret}`} />;
}

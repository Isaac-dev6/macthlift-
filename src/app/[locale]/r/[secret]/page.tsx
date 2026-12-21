import { notFound } from "next/navigation";
import { Suspense } from "react";
import { resolveLocale } from "@/i18n/locale-param";
import { getFreeResult } from "@/lib/storage/analyses";
import { isStorageConfigured } from "@/lib/storage/client";
import { trackEvent } from "@/lib/storage/events";
import { ResultScreen } from "../../result/ResultScreen";

/**
 * The real free result, reached with the secret link /<locale>/r/<secret>. Works in both
 * languages (the result is stored in both). Only free content is read: score, verdict,
 * pillars and the 2 main errors. The paid diagnosis stays on the server.
 */
export default function SecretResultPage({
  params,
}: PageProps<"/[locale]/r/[secret]">) {
  // The secret is only known at request time: the page streams behind this boundary.
  return (
    <Suspense fallback={<div className="min-h-[70dvh]" />}>
      <SecretResult params={params} />
    </Suspense>
  );
}

async function SecretResult({
  params,
}: {
  params: PageProps<"/[locale]/r/[secret]">["params"];
}) {
  const { secret } = await params;
  const locale = await resolveLocale(params);
  if (!isStorageConfigured()) notFound();

  const view = await getFreeResult(secret, locale);
  if (!view) notFound();
  await trackEvent("free_result_viewed", locale);

  const byPosition = new Map(view.photos.map((p) => [p.position, p.url]));
  const errors = view.free.errors.map((e) => ({
    ...e,
    photoUrl: e.photo ? byPosition.get(e.photo) : undefined,
  }));

  return (
    <ResultScreen
      result={view.free}
      errors={errors}
      photoCount={view.photos.length}
      unlockHref={`/r/${secret}/unlock`}
      secret={secret}
    />
  );
}

import { getTranslations } from "next-intl/server";
import { ScoreRing } from "@/components/ScoreRing";
import { ButtonLink, Card } from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  await resolveLocale(params);
  const t = await getTranslations("home");
  const tr = await getTranslations("result");

  return (
    <div className="space-y-8 pb-6">
      <section className="pt-4">
        {/* Placeholder copy: replace the "home" keys in messages/fr.json and messages/en.json. */}
        <span className="inline-block rounded-full border border-line px-3 py-1 text-sm font-medium text-muted">
          {t("eyebrow")}
        </span>
        <h1 className="mt-4 text-4xl leading-[1.1] font-extrabold tracking-tight">{t("title")}</h1>
        <p className="mt-4 text-lg text-muted">{t("subtitle")}</p>
        <ButtonLink href="/questions" className="mt-8">
          {t("cta")}
        </ButtonLink>
      </section>

      <ul className="space-y-3 text-lg">
        {(["bullet1", "bullet2", "bullet3"] as const).map((key) => (
          <li key={key} className="flex gap-3">
            <span aria-hidden className="mt-0.5 text-accent">✓</span>
            <span>{t(key)}</span>
          </li>
        ))}
      </ul>

      <Card>
        <p className="mb-4 text-base font-semibold text-muted">{t("sampleLabel")}</p>
        <ScoreRing score={54} label={tr("outOf")} />
        <p className="mt-5 rounded-2xl bg-bad/10 px-4 py-3 text-lg font-semibold text-bad">
          {t("sampleError")}
        </p>
      </Card>

      <ButtonLink href="/questions">{t("cta")}</ButtonLink>
    </div>
  );
}

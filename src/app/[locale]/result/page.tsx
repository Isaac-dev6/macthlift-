import { getTranslations } from "next-intl/server";
import { DeleteDataButtons } from "@/components/DeleteDataButtons";
import { ScoreRing } from "@/components/ScoreRing";
import { BottomAction, ButtonLink, Card, SectionTitle } from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";
import { getMockAnalysis } from "@/mock/analysis";

const LOCKED = ["locked1", "locked2", "locked3", "locked4", "locked5", "locked6"] as const;

export default async function ResultPage({ params }: PageProps<"/[locale]/result">) {
  const locale = await resolveLocale(params);
  const t = await getTranslations("result");
  const analysis = getMockAnalysis(locale);

  return (
    <div className="space-y-8">
      <section className="text-center">
        <h1 className="mb-6 text-3xl font-bold tracking-tight">{t("title")}</h1>
        <p className="mb-3 text-base font-semibold text-muted">{t("scoreLabel")}</p>
        <ScoreRing score={analysis.score} label={t("outOf")} />
        <p className="mt-4 text-2xl font-bold">{analysis.scoreLabel}</p>
        <p className="mt-2 text-base text-muted">{t("scoreHint")}</p>
      </section>

      <section>
        <SectionTitle>{t("errorsTitle")}</SectionTitle>
        <div className="space-y-4">
          {analysis.freeErrors.map((error, i) => (
            <Card key={error.title}>
              <p className="text-sm font-bold tracking-wide text-bad uppercase">
                {t("errorNumber", { n: i + 1 })}
              </p>
              <h3 className="mt-2 text-xl leading-snug font-bold">{error.title}</h3>
              <p className="mt-3 text-lg text-muted">{error.why}</p>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle>{t("lockedTitle")}</SectionTitle>
        <Card className="relative overflow-hidden">
          {/*
            Blurred preview built from placeholder shapes only.
            Never render real paid content here: blur can be removed in the browser.
          */}
          <div aria-hidden className="pointer-events-none space-y-3 blur-[6px] select-none">
            <div className="grid grid-cols-3 gap-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="aspect-[3/4] rounded-2xl bg-muted/25" />
              ))}
            </div>
            <div className="h-4 w-3/4 rounded bg-muted/30" />
            <div className="h-4 w-full rounded bg-muted/30" />
            <div className="h-4 w-2/3 rounded bg-muted/30" />
            <div className="h-4 w-5/6 rounded bg-muted/30" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-surface/10 via-surface/70 to-surface" aria-hidden />
          <ul className="absolute inset-x-5 bottom-5 space-y-2">
            {LOCKED.map((key) => (
              <li key={key} className="flex items-center gap-3 text-lg font-semibold">
                <span aria-hidden>🔒</span>
                <span>{t(key)}</span>
              </li>
            ))}
          </ul>
          <div className="h-56" aria-hidden />
        </Card>
      </section>

      <DeleteDataButtons />

      <BottomAction>
        <ButtonLink href="/unlock">{t("unlockCta")}</ButtonLink>
      </BottomAction>
    </div>
  );
}

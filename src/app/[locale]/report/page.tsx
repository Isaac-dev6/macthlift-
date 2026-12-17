import { getTranslations } from "next-intl/server";
import { CopyButton } from "@/components/CopyButton";
import { DeleteDataButtons } from "@/components/DeleteDataButtons";
import { ScoreRing } from "@/components/ScoreRing";
import { Card, Note, PageTitle, SectionTitle } from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";
import { getMockAnalysis } from "@/mock/analysis";

export default async function ReportPage({ params }: PageProps<"/[locale]/report">) {
  const locale = await resolveLocale(params);
  const t = await getTranslations("report");
  const tr = await getTranslations("result");
  const analysis = getMockAnalysis(locale);
  const photos = [...analysis.photos].sort((a, b) => a.rank - b.rank);

  return (
    <div className="space-y-10 pb-8">
      <div>
        <PageTitle title={t("title")} />
        <Card className="text-center">
          <ScoreRing score={analysis.score} label={tr("outOf")} />
          <p className="mt-4 text-2xl font-bold">{analysis.scoreLabel}</p>
        </Card>
      </div>

      <section>
        <SectionTitle>{t("subscoresTitle")}</SectionTitle>
        <Card className="space-y-4">
          {analysis.subscores.map((s) => (
            <div key={s.label}>
              <div className="mb-1 flex justify-between text-lg">
                <span>{s.label}</span>
                <span className="font-bold tabular-nums">{s.value}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-surface-2" aria-hidden>
                <div className="h-full rounded-full bg-accent" style={{ width: `${s.value}%` }} />
              </div>
            </div>
          ))}
        </Card>
      </section>

      <section>
        <SectionTitle>{t("photosTitle")}</SectionTitle>
        <p className="mb-4 text-base text-muted">{t("photosHint")}</p>
        <ul className="space-y-3">
          {photos.map((photo) => {
            const keep = photo.verdict === "keep";
            return (
              <li key={photo.id}>
                <Card className="flex gap-4">
                  <div
                    aria-hidden
                    className="flex aspect-[3/4] w-20 shrink-0 items-center justify-center rounded-2xl bg-surface-2 text-2xl font-extrabold text-muted"
                  >
                    {photo.rank}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-base font-bold text-muted">{t("rank", { rank: photo.rank })}</span>
                      <span
                        className={`rounded-full px-3 py-0.5 text-sm font-bold ${
                          keep ? "bg-good/15 text-good" : "bg-bad/15 text-bad"
                        }`}
                      >
                        {keep ? t("keep") : t("remove")}
                      </span>
                    </div>
                    <p className="mt-1 text-lg font-semibold">{photo.label}</p>
                    <p className="mt-1 text-base text-muted">{photo.reason}</p>
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>
      </section>

      <section>
        <SectionTitle>{t("orderTitle")}</SectionTitle>
        <Card>
          <ol className="space-y-3 text-lg">
            {analysis.recommendedOrder.map((item, i) => (
              <li key={item} className="flex gap-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent font-bold text-ink">
                  {i + 1}
                </span>
                <span className="pt-0.5">{item}</span>
              </li>
            ))}
          </ol>
        </Card>
      </section>

      <section>
        <SectionTitle>{t("biosTitle")}</SectionTitle>
        <div className="space-y-4">
          {analysis.bios.map((bio) => (
            <Card key={bio.style}>
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="rounded-full border border-accent/40 px-3 py-1 text-base font-bold text-accent">
                  {bio.style}
                </span>
                <CopyButton text={bio.text} />
              </div>
              <p className="text-lg">{bio.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle>{t("openersTitle")}</SectionTitle>
        <ol className="space-y-3">
          {analysis.openers.map((opener, i) => (
            <li key={opener}>
              <Card className="flex items-start gap-3">
                <span className="w-6 shrink-0 pt-0.5 text-lg font-bold text-muted">{i + 1}.</span>
                <p className="flex-1 text-lg">{opener}</p>
                <CopyButton text={opener} />
              </Card>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <SectionTitle>{t("planTitle")}</SectionTitle>
        <div className="space-y-4">
          {analysis.actionPlan.map((block) => (
            <Card key={block.when}>
              <h3 className="mb-3 text-lg font-bold text-accent">{block.when}</h3>
              <ul className="space-y-3">
                {block.tasks.map((task) => (
                  <li key={task}>
                    <label className="flex cursor-pointer items-start gap-3 text-lg">
                      <input type="checkbox" className="mt-1 size-6 shrink-0 accent-[var(--color-accent)]" />
                      <span>{task}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <Note>
          <strong className="block">{t("saveTitle")}</strong>
          {t("saveText")}
        </Note>
        <DeleteDataButtons />
      </section>
    </div>
  );
}

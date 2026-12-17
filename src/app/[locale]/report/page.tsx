import { getTranslations } from "next-intl/server";
import { CopyButton } from "@/components/CopyButton";
import { DeleteDataButtons } from "@/components/DeleteDataButtons";
import { FakePhoto } from "@/components/FakePhoto";
import { Icon } from "@/components/Icon";
import { ScoreGauge } from "@/components/ScoreGauge";
import { Badge, Card, Eyebrow, Note, SectionTitle } from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";
import { getMockAnalysis } from "@/mock/analysis";

export default async function ReportPage({ params }: PageProps<"/[locale]/report">) {
  const locale = await resolveLocale(params);
  const t = await getTranslations("report");
  const tr = await getTranslations("result");
  const analysis = getMockAnalysis(locale);
  const photos = [...analysis.photos].sort((a, b) => a.rank - b.rank);

  return (
    <div className="space-y-16 pb-8">
      {/* Header + score summary */}
      <section>
        <Eyebrow>{t("scoreTitle")}</Eyebrow>
        <h1 className="mt-3 text-[2.35rem] leading-[1.02] font-black tracking-[-0.035em] text-balance">{t("title")}</h1>
        <Card className="mt-6">
          <div className="flex items-center gap-4">
            <div className="w-32 shrink-0">
              <ScoreGauge score={analysis.score} unit={tr("outOf")} size="sm" />
            </div>
            <div className="min-w-0">
              <p className="text-xl leading-tight font-black text-bad">{analysis.scoreLabel}</p>
              <p className="mt-1.5 text-base leading-snug text-muted">{analysis.verdict}</p>
            </div>
          </div>
          <div className="mt-5 space-y-3.5 border-t border-white/[0.07] pt-5">
            {analysis.subscores.map((s) => (
              <div key={s.label}>
                <div className="mb-1.5 flex justify-between text-base">
                  <span className="font-semibold">{s.label}</span>
                  <span className="font-black tabular-nums">{s.value}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-surface-2" aria-hidden>
                  <div
                    className={`h-full rounded-full ${s.value < 50 ? "bg-bad" : "bg-accent"}`}
                    style={{ width: `${s.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* 01 Photos, ranked */}
      <section>
        <SectionTitle index={1} hint={t("photosHint")}>
          {t("photosTitle")}
        </SectionTitle>
        <ul className="space-y-3">
          {photos.map((photo) => {
            const keep = photo.verdict === "keep";
            return (
              <li
                key={photo.id}
                className={`flex gap-4 rounded-3xl border bg-surface p-3 ${keep ? "border-white/[0.07]" : "border-bad/20"}`}
              >
                <div className="relative w-24 shrink-0 overflow-hidden rounded-2xl">
                  <FakePhoto scene={photo.scene} className={`aspect-[3/4] w-full ${keep ? "" : "opacity-60 saturate-50"}`} />
                  <span className="absolute top-1.5 left-1.5 flex size-7 items-center justify-center rounded-full bg-ink/85 text-sm font-black tabular-nums">
                    {photo.rank}
                  </span>
                </div>
                <div className="min-w-0 py-1 pr-1">
                  <Badge tone={keep ? "keep" : "remove"}>{keep ? t("keep") : t("remove")}</Badge>
                  <p className="mt-2 text-lg leading-tight font-extrabold">{photo.label}</p>
                  <p className="mt-1 text-base leading-snug text-muted">{photo.reason}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 02 Recommended order, visual */}
      <section>
        <SectionTitle index={2} hint={t("orderHint")}>
          {t("orderTitle")}
        </SectionTitle>
        <ol className="grid grid-cols-5 gap-2">
          {analysis.recommendedOrder.map((item, i) => {
            const toAdd = !item.photoId;
            return (
              <li key={item.label} className="min-w-0">
                <div
                  className={`relative overflow-hidden rounded-xl ${
                    toAdd ? "border-2 border-dashed border-accent/50" : "border border-white/10"
                  }`}
                >
                  <FakePhoto scene={item.scene} className={`aspect-[3/4] w-full ${toAdd ? "opacity-30" : ""}`} />
                  <span
                    className={`absolute top-1 left-1 flex size-6 items-center justify-center rounded-full text-sm font-black ${
                      i === 0 ? "bg-accent text-ink" : "bg-ink/85 text-fg"
                    }`}
                  >
                    {i + 1}
                  </span>
                  {toAdd ? (
                    <span className="absolute inset-0 flex items-center justify-center text-accent">
                      <Icon name="plus" className="size-6" strokeWidth={3} />
                    </span>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
        <ol className="mt-4 space-y-2">
          {analysis.recommendedOrder.map((item, i) => (
            <li key={item.label} className="flex items-center gap-3 text-base">
              <span className="w-5 text-right font-black text-muted tabular-nums">{i + 1}</span>
              <span className="font-semibold">{item.label}</span>
              {!item.photoId ? (
                <span className="rounded-full border border-accent/40 px-2 py-0.5 text-sm font-bold text-accent">
                  {t("toAdd")}
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </section>

      {/* 03 Bios */}
      <section>
        <SectionTitle index={3}>{t("biosTitle")}</SectionTitle>
        <div className="space-y-3">
          {analysis.bios.map((bio) => (
            <Card key={bio.style}>
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="text-sm font-bold tracking-[0.14em] text-accent uppercase">{bio.style}</span>
                <CopyButton text={bio.text} />
              </div>
              <p className="text-lg leading-snug">{bio.text}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* 04 Openers */}
      <section>
        <SectionTitle index={4}>{t("openersTitle")}</SectionTitle>
        <ol className="space-y-2.5">
          {analysis.openers.map((opener, i) => (
            <li key={opener} className="rounded-3xl border border-white/[0.07] bg-surface p-4">
              <div className="flex items-start gap-3">
                <span className="w-6 shrink-0 pt-0.5 text-base font-black text-accent tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="flex-1 text-lg leading-snug">{opener}</p>
              </div>
              <div className="mt-2 flex justify-end">
                <CopyButton text={opener} />
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 05 Action plan */}
      <section>
        <SectionTitle index={5}>{t("planTitle")}</SectionTitle>
        <div className="space-y-3">
          {analysis.actionPlan.map((block) => (
            <Card key={block.when}>
              <h3 className="mb-4 text-sm font-bold tracking-[0.14em] text-accent uppercase">{block.when}</h3>
              <ul className="space-y-1">
                {block.tasks.map((task) => (
                  <li key={task}>
                    <label className="flex min-h-11 cursor-pointer items-start gap-3.5 py-1.5 text-lg leading-snug has-[:checked]:text-muted has-[:checked]:line-through">
                      <input type="checkbox" className="mt-0.5 size-6 shrink-0 accent-[var(--color-accent)]" />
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
        <Note icon="link">
          <strong className="block text-fg">{t("saveTitle")}</strong>
          {t("saveText")}
        </Note>
        <DeleteDataButtons />
      </section>
    </div>
  );
}

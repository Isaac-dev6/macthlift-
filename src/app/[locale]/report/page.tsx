import { getTranslations } from "next-intl/server";
import { CopyButton } from "@/components/CopyButton";
import { DeleteDataButtons } from "@/components/DeleteDataButtons";
import { FakePhoto } from "@/components/FakePhoto";
import { Icon } from "@/components/Icon";
import { ScoreGauge } from "@/components/ScoreGauge";
import { Badge, Card, Mono, Note, Panel, SectionHead } from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";
import { getMockAnalysis } from "@/mock/analysis";

const pad = (n: number) => String(n).padStart(2, "0");

export default async function ReportPage({ params }: PageProps<"/[locale]/report">) {
  const locale = await resolveLocale(params);
  const t = await getTranslations("report");
  const tr = await getTranslations("result");
  const tc = await getTranslations("common");
  const analysis = getMockAnalysis(locale);
  const photos = [...analysis.photos].sort((a, b) => a.rank - b.rank);
  const keepCount = photos.filter((p) => p.verdict === "keep").length;

  return (
    <div className="space-y-20 pb-8">
      {/* Header + score summary */}
      <section className="relative isolate pt-6">
        <div aria-hidden className="ml-hero-bg" />
        <SectionHead tag={t("tag")} tone="accent" first={t("title")} second={t("title2")} as="h1" />
        <Panel>
          <div className="flex items-center gap-3 p-5">
            <div className="w-32 shrink-0">
              <ScoreGauge score={analysis.score} unit={tr("outOf")} size="sm" />
            </div>
            <div className="min-w-0">
              <p className="text-xl leading-tight font-bold tracking-[-0.03em] text-bad">{analysis.scoreLabel}</p>
              <p className="mt-1.5 text-base leading-snug text-muted">{analysis.verdict}</p>
            </div>
          </div>
          <Mono className="border-t border-white/[0.07] px-5 pt-5 text-muted">{t("subscoresTitle")}</Mono>
          <div className="space-y-4 px-5 pt-4 pb-6">
            {analysis.subscores.map((s) => (
              <div key={s.label}>
                <div className="mb-1.5 flex justify-between text-base">
                  <span className="font-medium">{s.label}</span>
                  <span className={`font-bold tabular-nums ${s.value < 50 ? "text-bad" : "text-accent"}`}>{s.value}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]" aria-hidden>
                  <div className={`h-full rounded-full ${s.value < 50 ? "bg-bad" : "bg-accent"}`} style={{ width: `${s.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </section>

      {/* Photos, ranked: WIT listing cards in a rail */}
      <section>
        <SectionHead tag={t("photosTag")} first={t("photosTitle")} second={t("photosTitle2")} lead={t("photosHint")} />
        <p className="ml-mono mb-4">
          <span className="text-accent">{t("photosKeep", { n: keepCount })}</span>
          <span className="text-muted"> · </span>
          <span className="text-bad">{t("photosRemove", { n: photos.length - keepCount })}</span>
        </p>
        <ul className="ml-rail">
          {photos.map((photo) => {
            const keep = photo.verdict === "keep";
            return (
              <li
                key={photo.id}
                className={`ml-card p-2 ${keep ? "" : "shadow-[0_0_0_1px_rgb(255_77_77/0.25)]"}`}
              >
                <div className="relative overflow-hidden rounded-[20px]">
                  <FakePhoto scene={photo.scene} className={`aspect-[4/3] w-full ${keep ? "" : "saturate-50"}`} />
                  <span className="absolute top-3 left-3">
                    <Badge tone={keep ? "keep" : "remove"}>{keep ? t("keep") : t("remove")}</Badge>
                  </span>
                </div>
                <div className="px-2.5 pt-4 pb-3">
                  <span className="ml-pill ml-mono text-muted">N° {pad(photo.rank)}</span>
                  <p className="mt-3 text-lg leading-tight font-bold tracking-[-0.03em]">{photo.label}</p>
                  <p className="mt-1.5 text-base leading-snug text-muted">{photo.reason}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="ml-mono flex items-center gap-2 text-muted">
          <Icon name="swipe" className="size-4" /> {tc("swipe")}
        </p>
      </section>

      {/* Recommended order, visual */}
      <section>
        <SectionHead tag={t("orderTag")} first={t("orderTitle")} second={t("orderTitle2")} lead={t("orderHint")} />
        <Card className="p-3">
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
                      className={`absolute top-1 left-1 flex size-6 items-center justify-center rounded-full text-sm font-extrabold ${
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
          <ol className="mt-3">
            {analysis.recommendedOrder.map((item, i) => (
              <li key={item.label} className="flex min-h-12 items-center gap-3 border-t border-white/[0.06] px-2 text-base">
                <span className="ml-mono w-6 text-accent">{pad(i + 1)}</span>
                <span className="flex-1 font-semibold">{item.label}</span>
                {!item.photoId ? <span className="ml-mono text-accent">{t("toAdd")}</span> : null}
              </li>
            ))}
          </ol>
        </Card>
      </section>

      {/* Bios */}
      <section>
        <SectionHead tag={t("biosTag")} first={t("biosTitle")} second={t("biosTitle2")} />
        <div className="space-y-3">
          {analysis.bios.map((bio, i) => (
            <Card key={bio.style}>
              <div className="mb-4 flex items-center justify-between gap-3">
                <Mono className="text-accent">
                  {pad(i + 1)} · {bio.style}
                </Mono>
                <CopyButton text={bio.text} />
              </div>
              <p className="text-[1.05rem] leading-relaxed">{bio.text}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Openers: one card, WIT FAQ-style rows */}
      <section>
        <SectionHead tag={t("openersTag")} first={t("openersTitle")} second={t("openersTitle2")} />
        <ol className="ml-card rounded-[30px] px-2">
          {analysis.openers.map((opener, i) => (
            <li key={opener} className={`px-3 py-4 ${i > 0 ? "border-t border-white/[0.06]" : ""}`}>
              <div className="flex items-start gap-3">
                <span className="ml-mono w-6 shrink-0 pt-1 text-accent">{pad(i + 1)}</span>
                <p className="flex-1 text-[1.05rem] leading-snug">{opener}</p>
              </div>
              <div className="mt-2 flex justify-end">
                <CopyButton text={opener} />
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Action plan */}
      <section>
        <SectionHead tag={t("planTag")} first={t("planTitle")} second={t("planTitle2")} />
        <div className="space-y-3">
          {analysis.actionPlan.map((block) => (
            <Card key={block.when} className="px-3 pt-5 pb-2">
              <Mono className="mb-2 px-2 text-accent">{block.when}</Mono>
              <ul>
                {block.tasks.map((task, i) => (
                  <li key={task} className={i > 0 ? "border-t border-white/[0.06]" : ""}>
                    <label className="flex min-h-14 cursor-pointer items-start gap-3.5 px-2 py-3.5 text-base leading-snug has-[:checked]:text-muted has-[:checked]:line-through">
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

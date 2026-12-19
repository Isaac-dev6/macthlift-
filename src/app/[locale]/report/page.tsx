import { getTranslations } from "next-intl/server";
import { CopyButton } from "@/components/CopyButton";
import { DeleteDataButtons } from "@/components/DeleteDataButtons";
import { ScoreRing } from "@/components/ScoreRing";
import { BottomAction, Card, CtaLink, Label, ListRow, Note, ProgressBar, Screen, SectionTitle, StatusPill, Thumb } from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";
import { getMockAnalysis, type MockPhoto } from "@/mock/analysis";

export default async function ReportPage({ params }: PageProps<"/[locale]/report">) {
  const locale = await resolveLocale(params);
  const t = await getTranslations("report");
  const a = getMockAnalysis(locale);

  const pill = (p: MockPhoto) =>
    p.verdict === "remove" ? (
      <StatusPill tone="remove">{t("remove")}</StatusPill>
    ) : p.verdict === "add" ? (
      <StatusPill tone="accent">{t("add")}</StatusPill>
    ) : p.position === 1 ? (
      <StatusPill tone="first">{t("first")}</StatusPill>
    ) : (
      <StatusPill tone="keep">{t("keep")}</StatusPill>
    );

  return (
    <Screen className="pt-2">
      {/* Target score: what these fixes can reach. */}
      <section className="flex flex-col items-center text-center">
        <Label>{t("label")}</Label>
        <ScoreRing score={a.targetScore} size="xl" tone="accent" label={t("ringAria", { score: a.targetScore })} className="mt-4" />
        <p className="mt-3 text-[0.9375rem] font-semibold text-accent">{t("reachable")}</p>
        <p className="ml-body">{t("today", { score: a.score })}</p>
        <h1 className="ml-h1 mt-5">{t("title")}</h1>
      </section>

      <Card className="mt-6">
        <Label className="mb-4">{t("subscoresTitle")}</Label>
        <ul className="space-y-3.5">
          {a.subscores.map((s) => (
            <li key={s.label}>
              <div className="mb-1.5 flex justify-between text-[0.875rem]">
                <span>{s.label}</span>
                <span className="font-bold tabular-nums">{s.value}</span>
              </div>
              <ProgressBar value={s.value} label={s.label} />
            </li>
          ))}
        </ul>
      </Card>

      {/* Every photo as a row, in the recommended order. */}
      <section className="mt-8">
        <SectionTitle title={t("photosTitle")} />
        <ul className="ml-card px-4">
          {a.photos.map((p, i) => (
            <li key={p.id} className={i > 0 ? "border-t border-line" : ""}>
              <ListRow
                className="py-3"
                lead={<Thumb scene={p.scene} className={p.verdict === "add" ? "opacity-40" : ""} />}
                top={
                  <>
                    {pill(p)}
                    {p.position && p.position > 1 ? <span className="ml-label">{t("position", { n: p.position })}</span> : null}
                  </>
                }
                title={p.label}
                sub={p.reason}
              />
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <SectionTitle title={t("biosTitle")} />
        <div className="space-y-3">
          {a.bios.map((bio) => (
            <Card key={bio.style}>
              <div className="mb-3 flex items-center justify-between gap-3">
                <Label>{bio.style}</Label>
                <CopyButton text={bio.text} />
              </div>
              <p className="text-[0.9375rem] leading-relaxed">{bio.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <SectionTitle title={t("openersTitle")} />
        <ul className="space-y-3">
          {a.openers.map((opener) => (
            <li key={opener} className="ml-card flex items-center gap-3 p-4">
              <p className="flex-1 text-[0.9375rem] leading-snug">{opener}</p>
              <CopyButton text={opener} />
            </li>
          ))}
        </ul>
      </section>

      {/* Correction plan: one block per day, with a 7-day progress bar. */}
      <section className="mt-8">
        <SectionTitle title={t("planTitle")} />
        <div className="space-y-3">
          {a.plan.map((block) => (
            <Card key={block.day}>
              <div className="flex items-center justify-between gap-3">
                <h3 className="ml-h2 !text-[1.0625rem]">{block.title}</h3>
                <Label>{t("dayOf", { day: block.day })}</Label>
              </div>
              <ProgressBar value={block.day} max={7} label={t("dayOf", { day: block.day })} className="mt-3" />
              <ul className="mt-2">
                {block.tasks.map((task) => (
                  <li key={task}>
                    <label className="flex min-h-12 cursor-pointer items-start gap-3 py-2.5 text-[0.9375rem] leading-snug has-[:checked]:text-muted has-[:checked]:line-through">
                      <input type="checkbox" className="ml-check" />
                      <span>{task}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-8 space-y-4">
        <Note icon="link">
          <strong className="block font-semibold text-fg">{t("saveTitle")}</strong>
          {t("saveText")}
        </Note>
        <DeleteDataButtons />
      </section>

      <BottomAction className="!mt-6">
        <CtaLink href="/parcours">{t("cta")}</CtaLink>
      </BottomAction>
    </Screen>
  );
}

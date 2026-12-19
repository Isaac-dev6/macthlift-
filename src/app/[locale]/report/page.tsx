import { getTranslations } from "next-intl/server";
import { CopyButton } from "@/components/CopyButton";
import { DeleteDataButtons } from "@/components/DeleteDataButtons";
import { ScoreRing } from "@/components/ScoreRing";
import {
  BottomAction,
  Card,
  CtaLink,
  KeywordPhrase,
  Label,
  ListRow,
  Note,
  ProgressBar,
  Screen,
  SecondaryLink,
  SectionTitle,
  SegmentedBar,
  StatusDot,
  Thumb,
} from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";
import { getMockAnalysis, type MockPhoto } from "@/mock/analysis";

export default async function ReportPage({ params }: PageProps<"/[locale]/report">) {
  const locale = await resolveLocale(params);
  const t = await getTranslations("report");
  const a = getMockAnalysis(locale);

  const status = (p: MockPhoto) =>
    p.verdict === "remove"
      ? t("remove")
      : p.verdict === "add"
        ? `${t("add")} · ${t("position", { n: p.position ?? 0 })}`
        : p.position === 1
          ? t("first")
          : `${t("keep")} · ${t("position", { n: p.position ?? 0 })}`;
  const dot = (p: MockPhoto) => (p.verdict === "remove" ? "remove" : p.verdict === "add" ? "add" : p.position === 1 ? "first" : "keep");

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

      {/* One card per category: thick ring, big score, a sentence with the keyword in a pill. */}
      <section className="mt-8">
        <Label className="mb-3">{t("categoriesLabel")}</Label>
        <ul className="space-y-3">
          {a.categories.map((c) => (
            <li key={c.key} className="ml-card flex flex-col items-center px-5 pt-6 pb-5 text-center">
              <ScoreRing score={c.value} size="md" label={`${c.key} : ${c.value}/100`} />
              <KeywordPhrase phrase={c.phrase} keyword={c.key} className="mt-4" />
            </li>
          ))}
        </ul>
      </section>

      {/* Every photo, in the recommended order: thumbnail, problem, status mark, then its score as a segmented bar. */}
      <section className="mt-8">
        <SectionTitle title={t("photosTitle")} />
        <ul className="ml-card px-4">
          {a.photos.map((p, i) => {
            const bad = p.verdict === "remove";
            return (
              <li key={p.id} className={`py-4 ${i > 0 ? "border-t border-line" : ""}`}>
                <ListRow
                  className="!min-h-0"
                  lead={<Thumb scene={p.scene} className={p.verdict === "add" ? "opacity-50" : ""} />}
                  title={p.label}
                  sub={p.reason}
                  right={<StatusDot tone={dot(p)} label={status(p)} />}
                />
                <div className="mt-3 flex items-end justify-between gap-3">
                  <span className={`ml-label ${bad ? "!text-bad" : "!text-accent"}`}>{status(p)}</span>
                  {p.score !== undefined ? (
                    <span className="ml-num text-[1.75rem] leading-none">
                      {p.score}
                      <span className="ml-0.5 text-[0.8125rem] font-semibold text-label">/100</span>
                    </span>
                  ) : (
                    <span className="text-[0.8125rem] font-semibold text-muted">{t("toTake")}</span>
                  )}
                </div>
                <SegmentedBar
                  value={p.score ?? 0}
                  tone={bad ? "bad" : "accent"}
                  label={`${t("photoScore")} : ${p.score ?? 0}/100`}
                  className="mt-2"
                />
              </li>
            );
          })}
        </ul>
        <SecondaryLink href="/photos" icon="image" className="mt-3 w-full">
          {t("orderLink")}
        </SecondaryLink>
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

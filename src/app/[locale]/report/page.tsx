import { getTranslations } from "next-intl/server";
import { AppBar } from "@/components/AppBar";
import { CopyButton } from "@/components/CopyButton";
import { DeleteDataButtons } from "@/components/DeleteDataButtons";
import { ScoreRing } from "@/components/ScoreRing";
import {
  BottomAction,
  Card,
  CtaLink,
  DeltaPill,
  KeywordPhrase,
  Label,
  ListRow,
  Meter,
  Note,
  ProgressBar,
  Screen,
  SecondaryLink,
  SectionTitle,
  SegmentedControl,
  StatusDot,
  Thumb,
} from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";
import { getMockAnalysis, type MockPhoto } from "@/mock/analysis";

export default async function ReportPage({
  params,
}: PageProps<"/[locale]/report">) {
  const locale = await resolveLocale(params);
  const t = await getTranslations("report");
  const tb = await getTranslations("appbar");
  const a = getMockAnalysis(locale);

  const status = (p: MockPhoto) =>
    p.verdict === "remove"
      ? t("remove")
      : p.verdict === "add"
        ? `${t("add")} · ${t("position", { n: p.position ?? 0 })}`
        : p.position === 1
          ? t("first")
          : `${t("keep")} · ${t("position", { n: p.position ?? 0 })}`;
  const dot = (p: MockPhoto) =>
    p.verdict === "remove"
      ? "remove"
      : p.verdict === "add"
        ? "add"
        : p.position === 1
          ? "first"
          : "keep";

  return (
    <Screen className="pt-1">
      <AppBar title={tb("report")} icon="list" />

      {/* Target score, with a segmented control to see today's score instead (no JS). */}
      <section className="group/ba ml-tex-mosaic -mx-2 mt-3 flex flex-col items-center rounded-[28px] px-2 pt-5 text-center">
        <Label>{t("label")}</Label>
        <SegmentedControl
          name="ml-ba"
          label={t("beforeAfterAria")}
          defaultIndex={1}
          className="mt-3 w-full max-w-[17rem]"
          options={[
            { label: t("now"), inputClass: "ba-now" },
            { label: t("after"), inputClass: "ba-after" },
          ]}
        />
        <div className="mt-4 hidden flex-col items-center group-has-[.ba-after:checked]/ba:flex">
          <ScoreRing
            score={a.targetScore}
            size="lg"
            tone="accent"
            label={t("ringAria", { score: a.targetScore })}
          />
          <p className="mt-3 text-[0.875rem] font-semibold text-accent">
            {t("reachable")}
          </p>
          <p className="ml-body">{t("today", { score: a.score })}</p>
        </div>
        <div className="mt-4 hidden flex-col items-center group-has-[.ba-now:checked]/ba:flex">
          <ScoreRing
            score={a.score}
            size="lg"
            label={t("today", { score: a.score })}
          />
          <p className="mt-3 text-[0.875rem] font-semibold text-bad">
            {t("todayShort")}
          </p>
          <p className="ml-body">{t("ringAria", { score: a.targetScore })}</p>
        </div>
        <h1 className="ml-h1 mt-4">{t("title")}</h1>
      </section>

      {/* One card per category: ring between its faded neighbouring values, a sentence with the keyword
          in a pill, and a glow from the bottom in the score's colour. */}
      <section className="mt-6">
        <Label className="mb-2.5">{t("categoriesLabel")}</Label>
        <ul className="space-y-2.5">
          {a.categories.map((c) => {
            const bad = c.value < 40;
            return (
              <li
                key={c.key}
                className="ml-card relative overflow-hidden px-4 pt-4 pb-3.5 text-center"
              >
                <span
                  aria-hidden
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-2/3 ${
                    bad
                      ? "bg-[radial-gradient(80%_100%_at_50%_100%,rgb(255_77_77/0.22),transparent)]"
                      : "bg-[radial-gradient(80%_100%_at_50%_100%,rgb(198_255_62/0.2),transparent)]"
                  }`}
                />
                <div className="relative flex items-center justify-center gap-4">
                  <Neighbours values={[c.value - 2, c.value - 1]} side="left" />
                  <ScoreRing
                    score={c.value}
                    size="card"
                    label={`${c.key} : ${c.value}/100`}
                  />
                  <Neighbours
                    values={[c.value + 1, c.value + 2]}
                    side="right"
                  />
                </div>
                <KeywordPhrase
                  phrase={c.phrase}
                  keyword={c.key}
                  className="relative mt-3"
                />
                {/* Footer band: what the fixes bring, as a change pill. */}
                <div className="relative mt-3.5 flex items-center justify-between border-t border-white/[0.07] pt-3 text-[0.75rem]">
                  <span className="font-semibold text-muted">
                    {t("after")} :{" "}
                    <span className="text-fg tabular-nums">{c.target}/100</span>
                  </span>
                  <DeltaPill value={c.target - c.value} />
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Every photo, in the recommended order: round thumbnail with its status mark,
          title and reason, then a dashed meter with the score on the right. */}
      <section className="mt-6">
        <SectionTitle title={t("photosTitle")} />
        <ul className="ml-card px-3.5">
          {a.photos.map((p, i) => {
            const bad = p.verdict === "remove";
            return (
              <li
                key={p.id}
                className={`py-2.5 ${i > 0 ? "border-t border-white/[0.06]" : ""}`}
              >
                <ListRow
                  lead={
                    <span className="relative shrink-0">
                      <Thumb
                        scene={p.scene}
                        className={p.verdict === "add" ? "opacity-50" : ""}
                      />
                      <span className="absolute -right-1 -bottom-1 rounded-full ring-[3px] ring-[#16171b]">
                        <StatusDot tone={dot(p)} label={status(p)} />
                      </span>
                    </span>
                  }
                  top={
                    <span
                      className={`text-[0.625rem] font-bold tracking-[0.08em] uppercase ${bad ? "text-bad" : "text-accent"}`}
                    >
                      {status(p)}
                    </span>
                  }
                  title={p.label}
                  sub={p.reason}
                />
                <Meter
                  className="mt-2 pl-[3.75rem]"
                  label={t("photoScore")}
                  valueText={
                    p.score !== undefined ? `${p.score}/100` : t("toTake")
                  }
                  value={p.score ?? 0}
                  tone={bad ? "bad" : "accent"}
                />
              </li>
            );
          })}
        </ul>
        <SecondaryLink href="/photos" icon="image" className="mt-2.5 w-full">
          {t("orderLink")}
        </SecondaryLink>
      </section>

      <section className="mt-6">
        <SectionTitle title={t("biosTitle")} />
        <div className="space-y-3">
          {a.bios.map((bio) => (
            <Card key={bio.style}>
              <div className="mb-3 flex items-center justify-between gap-3">
                <Label>{bio.style}</Label>
                <CopyButton text={bio.text} />
              </div>
              <p className="text-[0.875rem] leading-relaxed">{bio.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <SectionTitle title={t("openersTitle")} />
        <ul className="space-y-3">
          {a.openers.map((opener) => (
            <li key={opener} className="ml-card flex items-center gap-3 p-4">
              <p className="flex-1 text-[0.875rem] leading-snug">{opener}</p>
              <CopyButton text={opener} />
            </li>
          ))}
        </ul>
      </section>

      {/* Correction plan: one block per day, with a 7-day progress bar. */}
      <section className="mt-6">
        <SectionTitle title={t("planTitle")} />
        <div className="space-y-3">
          {a.plan.map((block) => (
            <Card key={block.day}>
              <div className="flex items-center justify-between gap-3">
                <h3 className="ml-h2 !text-[1.0625rem]">{block.title}</h3>
                <Label>{t("dayOf", { day: block.day })}</Label>
              </div>
              <ProgressBar
                value={block.day}
                max={7}
                label={t("dayOf", { day: block.day })}
                className="mt-3"
              />
              <ul className="mt-2">
                {block.tasks.map((task) => (
                  <li key={task}>
                    <label className="flex min-h-11 cursor-pointer items-start gap-3 py-2 text-[0.875rem] leading-snug has-[:checked]:text-muted has-[:checked]:line-through">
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

      <section className="mt-6 space-y-4">
        <Note icon="link">
          <strong className="block font-semibold text-fg">
            {t("saveTitle")}
          </strong>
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

/** Faded neighbouring values beside a category ring, like a dial. */
function Neighbours({
  values,
  side,
}: {
  values: number[];
  side: "left" | "right";
}) {
  // The value nearest the ring is a little brighter.
  const far = side === "left" ? 0 : 1;
  return (
    <span
      aria-hidden
      className="flex gap-2 text-[0.9375rem] font-bold tabular-nums"
    >
      {values.map((v, i) => (
        <span key={i} className={i === far ? "text-white/10" : "text-white/25"}>
          {Math.max(0, Math.min(100, v))}
        </span>
      ))}
    </span>
  );
}

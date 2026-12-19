import { getTranslations } from "next-intl/server";
import { AppBar } from "@/components/AppBar";
import { CopyButton } from "@/components/CopyButton";
import { DeleteDataButtons } from "@/components/DeleteDataButtons";
import { ScoreRing } from "@/components/ScoreRing";
import {
  BottomAction,
  Card,
  CtaLink,
  KeywordPhrase,
  Label,
  Note,
  ProgressBar,
  Screen,
  SecondaryLink,
  SectionTitle,
  SegmentedBar,
  StatusDot,
} from "@/components/ui";
import { DotNumber } from "@/components/DotNumber";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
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

  const subs = a.subscores;
  const glow = [
    "bg-[radial-gradient(90%_100%_at_50%_100%,rgb(105_71_206/0.55),transparent_70%)]",
    "bg-[radial-gradient(90%_100%_at_50%_100%,rgb(61_227_166/0.38),transparent_70%)]",
    "bg-[radial-gradient(90%_100%_at_50%_100%,rgb(61_99_240/0.5),transparent_70%)]",
  ];
  const ringTone = ["violet", "accent", "blue"] as const;

  return (
    <Screen className="pt-1">
      <AppBar title={tb("report")} icon="list" />

      {/* Profile header: Alex's photo in a progress ring, name + score in chrome, a dashed gauge,
          then underline tabs « Aujourd'hui / Après corrections » that switch the score (no JS). */}
      <section className="group/ba relative -mx-5 mt-0 flex flex-col items-center overflow-hidden px-5 pt-6 text-center">
        <span aria-hidden className="pointer-events-none absolute inset-x-0 -top-10 h-64 bg-[radial-gradient(45%_60%_at_50%_0%,rgb(255_220_150/0.16),transparent)]" />
        <span className="relative block size-[8.5rem] rounded-full p-[4px] [background:conic-gradient(var(--color-blue)_0_78%,rgb(255_255_255/0.1)_78%_100%)] shadow-[0_0_30px_-6px_rgb(61_99_240/0.6)]">
          <Photo scene="portrait" className="size-full rounded-full ring-4 ring-black" />
        </span>
        <p className="relative mt-4 flex items-baseline gap-2">
          <span className="text-[2.25rem] font-extrabold tracking-[-0.03em]">{a.name}</span>
          <span className="ml-chrome text-[2.25rem] group-has-[.ba-now:checked]/ba:hidden">{a.targetScore}</span>
          <span className="ml-chrome hidden text-[2.25rem] group-has-[.ba-now:checked]/ba:inline">{a.score}</span>
        </p>
        <div className="relative mt-2 flex items-center gap-3 text-[0.75rem] font-semibold tracking-[0.12em] text-muted uppercase">
          {t("label")}
          <SegmentedBar value={a.targetScore} segments={10} className="!h-1.5 w-28 !gap-1.5 !text-blue group-has-[.ba-now:checked]/ba:hidden" label={t("ringAria", { score: a.targetScore })} />
          <SegmentedBar value={a.score} segments={10} className="hidden !h-1.5 w-28 !gap-1.5 !text-blue group-has-[.ba-now:checked]/ba:flex" label={t("today", { score: a.score })} />
        </div>
        <p className="relative mt-2 text-[0.875rem] text-fg/70">
          <span className="group-has-[.ba-now:checked]/ba:hidden">{t("reachable")} · {t("today", { score: a.score })}</span>
          <span className="hidden group-has-[.ba-now:checked]/ba:inline">{t("todayShort")} · {t("ringAria", { score: a.targetScore })}</span>
        </p>
        <div role="radiogroup" aria-label={t("beforeAfterAria")} className="relative mt-5 flex w-full gap-6 border-b border-white/[0.08]">
          {[
            { label: t("after"), cls: "ba-after", on: true },
            { label: t("now"), cls: "ba-now", on: false },
          ].map((o) => (
            <label
              key={o.cls}
              className="-mb-px cursor-pointer border-b-2 border-transparent pb-2.5 text-[1.125rem] font-semibold text-fg/40 has-[:checked]:border-fg has-[:checked]:text-fg has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent"
            >
              <input type="radio" name="ml-ba" defaultChecked={o.on} className={`sr-only ${o.cls}`} />
              {o.label}
            </label>
          ))}
        </div>
      </section>
      <h1 className="sr-only">{t("title")}</h1>

      {/* One card per category: ring between dot-matrix neighbouring values, a sentence with the
          keyword in a glass pill, and a coloured glow rising from the bottom. */}
      <section className="mt-6">
        <Label className="mb-2.5">{t("categoriesLabel")}</Label>
        <ul className="space-y-3">
          {a.categories.map((c, i) => (
            <li key={c.key} className="ml-card relative overflow-hidden px-4 pt-5 pb-4 text-center">
              <span aria-hidden className={`pointer-events-none absolute inset-x-0 bottom-0 h-3/4 ${glow[i % 3]}`} />
              <div className="relative flex items-center justify-center gap-3">
                <span className="flex gap-2 opacity-25">
                  <DotNumber value={Math.max(0, c.value - 2)} dot={3} glow={false} />
                  <DotNumber value={Math.max(0, c.value - 1)} dot={3} glow={false} className="opacity-70" />
                </span>
                <ScoreRing score={c.value} size="card" unit="%" tone={ringTone[i % 3]} label={`${c.key} : ${c.value}/100`} />
                <span className="flex gap-2 opacity-25">
                  <DotNumber value={Math.min(100, c.value + 1)} dot={3} glow={false} className="opacity-70" />
                  <DotNumber value={Math.min(100, c.value + 2)} dot={3} glow={false} />
                </span>
              </div>
              <KeywordPhrase phrase={c.phrase} keyword={c.key} className="relative mt-3 [&>span]:border-white/25 [&>span]:bg-white/10" />
            </li>
          ))}
        </ul>
      </section>

      {/* Score detail, like heart-rate zones: one row per criterion, a thin track, the value. */}
      <section className="ml-card mt-3 p-4">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-[1rem] font-medium text-fg/85">
            <Icon name="chart" className="size-5" strokeWidth={1.75} />
            {t("detailTitle")}
          </span>
          <span className="ml-num text-[1.375rem]">{a.score}<span className="text-[0.75rem] font-semibold text-muted">/100</span></span>
        </div>
        <ul className="mt-3 space-y-2.5">
          {subs.map((sc) => (
            <li key={sc.label} className="flex items-center gap-3 text-[0.75rem]">
              <span className="w-[6.5rem] shrink-0 truncate font-semibold text-muted">{sc.label}</span>
              <span className="relative h-1.5 flex-1 rounded-full bg-white/[0.07]">
                <span
                  className={`animate-bar absolute inset-y-0 left-0 rounded-full ${sc.value < 40 ? "bg-bad shadow-[0_0_8px_rgb(255_77_77/0.6)]" : "bg-blue shadow-[0_0_8px_rgb(61_99_240/0.7)]"}`}
                  style={{ width: `${sc.value}%`, transformOrigin: "left" }}
                />
              </span>
              <span className="w-7 text-right font-bold tabular-nums">{sc.value}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Every photo, like a performance card: the picture on the left, its name and an optional tag,
          a big score with its unit, then a glowing line. */}
      <section className="mt-6">
        <SectionTitle title={t("photosTitle")} />
        <ul className="space-y-2.5">
          {a.photos.map((p) => {
            const bad = p.verdict === "remove";
            return (
              <li key={p.id} className="ml-card flex items-center gap-3.5 !rounded-[22px] p-2.5 pr-4">
                <span className="relative block size-[5.5rem] shrink-0 overflow-hidden rounded-[16px] bg-surface-2">
                  <Photo scene={p.scene} className={`size-full ${p.verdict === "add" ? "opacity-50" : ""}`} />
                  <span className="absolute top-1.5 left-1.5">
                    <StatusDot tone={dot(p)} label={status(p)} />
                  </span>
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="truncate text-[0.875rem] font-medium text-fg/85">{p.label}</span>
                    {bad || p.verdict === "add" || p.position === 1 ? (
                      <span className={`rounded-full px-2 py-0.5 text-[0.625rem] font-bold whitespace-nowrap ${bad ? "bg-bad/15 text-bad" : "bg-white/90 text-ink"}`}>
                        {status(p)}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 flex items-baseline gap-1">
                    {p.score !== undefined ? (
                      <>
                        <span className="ml-num text-[2rem]">{p.score}</span>
                        <span className="text-[0.875rem] font-medium text-muted">/100</span>
                      </>
                    ) : (
                      <span className="text-[1.25rem] font-bold text-muted">{t("toTake")}</span>
                    )}
                  </p>
                  <span className="mt-2 block h-[3px] rounded-full bg-white/[0.08]">
                    <span
                      className={`animate-bar block h-full rounded-full ${bad ? "bg-bad shadow-[0_0_8px_rgb(255_77_77/0.7)]" : "bg-fg shadow-[0_0_8px_rgb(255_255_255/0.6)]"}`}
                      style={{ width: `${p.score ?? 0}%`, transformOrigin: "left" }}
                    />
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
        <SecondaryLink href="/photos" icon="image" className="mt-3 w-full">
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

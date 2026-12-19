import { getTranslations } from "next-intl/server";
import { AppBar } from "@/components/AppBar";
import { DeleteDataButtons } from "@/components/DeleteDataButtons";
import { Icon } from "@/components/Icon";
import { ActivityRings, RING_SHADE, Wave } from "@/components/Charts";
import { ScoreRing } from "@/components/ScoreRing";
import { ScrollButton } from "@/components/ScrollButton";
import {
  BottomAction,
  CtaLink,
  IconTile,
  Label,
  ListRow,
  Screen,
  StatusPill,
  Thumb,
} from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";
import { getMockAnalysis } from "@/mock/analysis";

export default async function ResultPage({
  params,
}: PageProps<"/[locale]/result">) {
  const locale = await resolveLocale(params);
  const t = await getTranslations("result");
  const tb = await getTranslations("appbar");
  const a = getMockAnalysis(locale);
  const locked = [
    t("lockedMore", { n: a.moreErrors }),
    t("lockedBio"),
    t("lockedOrder"),
  ];

  return (
    <Screen className="pt-1">
      <AppBar title={tb("result")} icon="target" />

      {/* The score on a soft pixel mosaic: ring, label under it, a thin wave. */}
      <section className="ml-tex-mosaic -mx-2 mt-3 flex flex-col items-center rounded-[28px] pt-5 text-center">
        <ScoreRing
          score={a.score}
          size="lg"
          label={t("scoreAria", { score: a.score })}
        />
        <Label className="mt-3">{t("title")}</Label>
        <Wave className="mt-2 h-9 w-[85%]" />
      </section>

      <div className="ml-card ml-tex-dots mt-3 p-4">
        <h1 className="text-[1.25rem] leading-tight font-extrabold tracking-[-0.02em]">
          {a.verdict}
        </h1>
        <p className="ml-body mt-1.5">{t("scoreHint")}</p>
        <ScrollButton
          target="[data-errors]"
          className="ml-btn-2 mt-4 !min-h-11 w-full border border-white/[0.06]"
        >
          <span className="flex size-6 items-center justify-center rounded-full bg-bad text-ink">
            <Icon name="bang" className="size-3.5" strokeWidth={2.75} />
          </span>
          {t("verdictCta")}
        </ScrollButton>
      </div>

      {/* The score's three pillars: concentric activity rings, one small tile each. */}
      <div className="ml-card mt-3 p-4">
        <Label>{t("pillarsLabel")}</Label>
        <div className="mt-3 flex items-center gap-4">
          <ActivityRings
            values={a.categories.map((c) => c.value)}
            size={116}
            className="shrink-0"
          />
          <ul className="min-w-0 flex-1 space-y-1.5">
            {a.categories.map((c, i) => (
              <li
                key={c.key}
                className="flex items-center gap-2.5 rounded-xl bg-surface-2 px-3 py-2"
              >
                <span
                  aria-hidden
                  className="size-2.5 shrink-0 rounded-full"
                  style={{ background: RING_SHADE[i] }}
                />
                <span className="min-w-0 flex-1 truncate text-[0.8125rem] font-semibold capitalize">
                  {c.key}
                </span>
                <span
                  className={`ml-num text-[0.9375rem] ${c.value < 40 ? "text-bad" : ""}`}
                >
                  {c.value}
                  <span className="text-[0.625rem] font-semibold text-label">
                    /100
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Exactly two errors, packed in one list card. */}
      <section className="mt-6 scroll-mt-6" data-errors>
        <Label className="mb-2.5">{t("errorsLabel")}</Label>
        <ul className="ml-card px-3.5">
          {a.freeErrors.map((error, i) => (
            <li
              key={error.title}
              className={`py-2.5 ${i > 0 ? "border-t border-white/[0.06]" : ""}`}
            >
              <ListRow
                lead={
                  error.scene ? (
                    <Thumb scene={error.scene} />
                  ) : (
                    <IconTile icon="text" />
                  )
                }
                top={<StatusPill tone="remove">{error.pill}</StatusPill>}
                title={error.title}
                sub={error.short}
              />
            </li>
          ))}
        </ul>
      </section>

      {/* Locked, blurred preview of what comes next. Placeholder shapes only: never real paid content. */}
      <section className="ml-card relative mt-3 overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none space-y-3 p-4 blur-[6px] select-none"
        >
          {["portrait", "cooking", "sport"].map((s) => (
            <div key={s} className="flex items-center gap-3">
              <span className="size-12 rounded-full bg-[#3a3328]" />
              <span className="flex-1 space-y-2">
                <span className="block h-3 w-3/4 rounded-full bg-white/25" />
                <span className="block h-3 w-1/2 rounded-full bg-white/15" />
              </span>
              <span className="h-5 w-16 rounded-full bg-accent/50" />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-surface/70" aria-hidden />
        <div className="absolute inset-0 flex flex-col justify-center px-5">
          <div className="flex items-center gap-2">
            <Icon name="lock" className="size-4 text-accent" strokeWidth={2} />
            <Label tone="accent">{t("lockedLabel")}</Label>
          </div>
          <ul className="mt-3 space-y-2">
            {locked.map((line) => (
              <li key={line} className="text-[0.9375rem] font-bold">
                {line}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mt-6">
        <DeleteDataButtons />
      </div>

      <BottomAction className="!mt-6">
        <CtaLink href="/unlock" icon={null}>
          {t("unlockCta")}
        </CtaLink>
      </BottomAction>
    </Screen>
  );
}

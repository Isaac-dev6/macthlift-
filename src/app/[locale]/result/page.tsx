import { getTranslations } from "next-intl/server";
import { DeleteDataButtons } from "@/components/DeleteDataButtons";
import { Icon } from "@/components/Icon";
import { Wave } from "@/components/Charts";
import { ScoreRing } from "@/components/ScoreRing";
import { ScrollButton } from "@/components/ScrollButton";
import { BottomAction, CtaLink, IconTile, Label, ListRow, Screen, StatusPill, Thumb } from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";
import { getMockAnalysis } from "@/mock/analysis";

export default async function ResultPage({ params }: PageProps<"/[locale]/result">) {
  const locale = await resolveLocale(params);
  const t = await getTranslations("result");
  const a = getMockAnalysis(locale);
  const locked = [t("lockedMore", { n: a.moreErrors }), t("lockedBio"), t("lockedOrder")];

  return (
    <Screen className="pt-2">
      {/* One giant element: the score. Label under it, a thin wave, then the verdict card. */}
      <section className="flex flex-col items-center text-center">
        <ScoreRing score={a.score} size="xl" label={t("scoreAria", { score: a.score })} className="mt-2" />
        <Label className="mt-4">{t("title")}</Label>
        <Wave className="mt-3 h-10 w-[85%]" />
      </section>

      <div className="ml-card mt-4 p-5">
        <h1 className="ml-h1 !text-[1.75rem]">{a.verdict}</h1>
        <p className="ml-body mt-2">{t("scoreHint")}</p>
        <ScrollButton target="[data-errors]" className="ml-btn-2 mt-5 w-full justify-between !pr-2 !pl-5">
          {t("verdictCta")}
          <span className="flex size-9 items-center justify-center rounded-full bg-ink text-fg">
            <Icon name="arrowRight" className="size-4 rotate-90" strokeWidth={2.25} />
          </span>
        </ScrollButton>
      </div>

      {/* Two mini cards, one big number each. */}
      <div className="mt-3 grid grid-cols-2 gap-3">
        {[
          { label: t("statPhotos"), value: a.subscores[0].value },
          { label: t("statBio"), value: a.subscores[2].value },
        ].map((stat) => (
          <div key={stat.label} className="ml-card p-4">
            <Label>{stat.label}</Label>
            <p className="ml-num mt-2 text-[2.5rem] leading-none">
              {stat.value}
              <span className="ml-1 text-base font-semibold text-label">/100</span>
            </p>
          </div>
        ))}
      </div>

      {/* Exactly two errors, as list rows. */}
      <section className="mt-8 scroll-mt-6" data-errors>
        <Label className="mb-3">{t("errorsLabel")}</Label>
        <ul className="space-y-3">
          {a.freeErrors.map((error) => (
            <li key={error.title} className="ml-card px-4 py-3">
              <ListRow
                lead={error.scene ? <Thumb scene={error.scene} /> : <IconTile icon="text" />}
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
        <div aria-hidden className="pointer-events-none space-y-3 p-4 blur-[6px] select-none">
          {["portrait", "cooking", "sport"].map((s) => (
            <div key={s} className="flex items-center gap-3.5">
              <span className="size-14 rounded-2xl bg-[#3a3328]" />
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
              <li key={line} className="text-[1.0625rem] font-bold">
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

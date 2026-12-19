import { getTranslations } from "next-intl/server";
import { AppBar } from "@/components/AppBar";
import { BottomNav } from "@/components/BottomNav";
import { Sparkline } from "@/components/Charts";
import { Icon } from "@/components/Icon";
import { ScoreRing } from "@/components/ScoreRing";
import {
  BottomAction,
  Card,
  CtaLink,
  Label,
  Screen,
  ScreenHead,
  SegmentedControl,
  StatusPill,
} from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";
import { getMockAnalysis } from "@/mock/analysis";
import { getMockJourney } from "@/mock/journey";

/** Level 2 concept (made-up data): the journey after the profile is fixed. */
export default async function JourneyPage({
  params,
}: PageProps<"/[locale]/parcours">) {
  const locale = await resolveLocale(params);
  const t = await getTranslations("journey");
  const tb = await getTranslations("appbar");
  const a = getMockAnalysis(locale);
  const j = getMockJourney(locale);

  return (
    <>
      <Screen className="pt-1">
        <AppBar title={tb("journey")} icon="route" className="mb-4" />
        <ScreenHead label={t("label")} title={t("title")} />

        {/* Lift Score: small ring + sparkline. */}
        <div className="ml-card ml-tex-dots mt-5 flex items-center gap-4 p-4">
          <ScoreRing
            score={j.liftScore}
            size="sm"
            tone="accent"
            label={`${t("liftLabel")} : ${j.liftScore}/100`}
          />
          <div className="min-w-0 flex-1">
            <Label>{t("liftLabel")}</Label>
            <p className="mt-1 text-[0.8125rem] leading-snug text-muted">
              {t("liftHint")}
            </p>
          </div>
          <Sparkline values={j.liftHistory} />
        </div>

        {/* Tabs: all levels, the current one, the next ones (radios, no JS). */}
        <div className="group/lv mt-3">
          <SegmentedControl
            name="ml-levels"
            label={t("tabsAria")}
            options={[
              { label: t("tabAll"), inputClass: "lv-all" },
              { label: t("tabNow"), inputClass: "lv-now" },
              { label: t("tabNext"), inputClass: "lv-next" },
            ]}
          />
          <ol className="mt-3 space-y-3">
            {/* Level 1: done. */}
            <li className="group-has-[.lv-now:checked]/lv:hidden group-has-[.lv-next:checked]/lv:hidden">
              <Card className="relative flex items-center gap-4 overflow-hidden">
                <span
                  aria-hidden
                  className="ml-ghost pointer-events-none absolute -top-2 right-2 !text-[4.5rem]"
                >
                  01
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="flex size-7 items-center justify-center rounded-full border border-accent/40 text-[0.6875rem] font-bold text-accent tabular-nums">
                      01
                    </span>
                    <Label>{t("level", { n: 1 })}</Label>
                  </div>
                  <h2 className="ml-h2 mt-1">{t("level1Title")}</h2>
                  <StatusPill tone="done" className="mt-2.5">
                    <Icon name="check" className="size-3" strokeWidth={3} />
                    {t("done")}
                  </StatusPill>
                </div>
                <p className="ml-num text-[1.75rem]">
                  {a.targetScore}
                  <span className="ml-0.5 text-sm font-semibold text-muted">
                    /100
                  </span>
                </p>
              </Card>
            </li>

            {/* Level 2: in progress, one focus at a time. */}
            <li className="group-has-[.lv-next:checked]/lv:hidden">
              <Card className="relative overflow-hidden !border-accent/50 shadow-[0_0_24px_-8px_rgb(198_255_62/0.35)]">
                <span
                  aria-hidden
                  className="ml-ghost pointer-events-none absolute -bottom-4 right-2 !text-[4.5rem]"
                >
                  02
                </span>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="flex size-7 items-center justify-center rounded-full border border-accent/40 text-[0.6875rem] font-bold text-accent tabular-nums">
                        02
                      </span>
                      <Label>{t("level", { n: 2 })}</Label>
                    </div>
                    <h2 className="ml-h2 mt-1">{t("level2Title")}</h2>
                  </div>
                  <StatusPill tone="first">{t("inProgress")}</StatusPill>
                </div>
                <div className="ml-card-2 mt-4 px-4 py-3.5">
                  <Label tone="accent">{t("trackLabel")}</Label>
                  <p className="mt-1 text-[0.9375rem] font-semibold">
                    {t("track1")}
                  </p>
                </div>
                <Label className="mt-4 mb-1">{t("nextLabel")}</Label>
                <ul>
                  {(["track2", "track3"] as const).map((k) => (
                    <li
                      key={k}
                      className="flex min-h-10 items-center justify-between text-[0.875rem] text-label"
                    >
                      {t(k)}
                      <Icon name="lock" className="size-4" strokeWidth={1.5} />
                    </li>
                  ))}
                </ul>
              </Card>
            </li>

            {/* Level 3: locked. */}
            <li className="group-has-[.lv-now:checked]/lv:hidden">
              <Card className="relative flex items-center gap-4 overflow-hidden">
                <span
                  aria-hidden
                  className="ml-ghost pointer-events-none absolute -top-2 right-2 !text-[4.5rem]"
                >
                  03
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="flex size-7 items-center justify-center rounded-full border border-accent/40 text-[0.6875rem] font-bold text-accent tabular-nums">
                      03
                    </span>
                    <Label>{t("level", { n: 3 })}</Label>
                  </div>
                  <h2 className="ml-h2 mt-1 text-muted">{t("level3Title")}</h2>
                  <p className="ml-body mt-1">{t("level3Text")}</p>
                </div>
                <span className="ml-round" aria-label={t("locked")}>
                  <Icon
                    name="lock"
                    className="size-5 text-muted"
                    strokeWidth={1.5}
                  />
                </span>
              </Card>
            </li>
          </ol>
        </div>

        <BottomAction className="!mt-6">
          <CtaLink href="/mission">{t("cta")}</CtaLink>
        </BottomAction>
      </Screen>
      {/* Outside the animated screen: a transformed parent would break position: fixed. */}
      <BottomNav active="journey" />
    </>
  );
}

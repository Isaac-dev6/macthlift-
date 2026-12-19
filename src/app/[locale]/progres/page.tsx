import { getTranslations } from "next-intl/server";
import { AppBar } from "@/components/AppBar";
import { BeforeAfter } from "@/components/BeforeAfter";
import { BottomNav } from "@/components/BottomNav";
import { AreaChart } from "@/components/Charts";
import {
  BottomAction,
  Card,
  CtaLink,
  Label,
  ListRow,
  Screen,
  ScreenHead,
  SectionTitle,
} from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";
import { getMockAnalysis } from "@/mock/analysis";
import { getMockJourney } from "@/mock/journey";

/** Level 2 concept (made-up data): re-scan before/after, Lift Score chart, scan history. */
export default async function ProgressPage({
  params,
}: PageProps<"/[locale]/progres">) {
  const locale = await resolveLocale(params);
  const t = await getTranslations("progress");
  const tb = await getTranslations("appbar");
  const a = getMockAnalysis(locale);
  const j = getMockJourney(locale);

  return (
    <>
      <Screen className="pt-1">
        <AppBar title={tb("progress")} icon="chart" className="mb-4" />
        <ScreenHead label={t("label")} title={t("title")} />

        <div className="mt-5">
          <BeforeAfter
            before={a.score}
            after={a.targetScore}
            beforeLabel={t("before")}
            afterLabel={t("after")}
            title={t("rescanTitle")}
          />
        </div>

        <Card className="mt-3">
          <div className="mb-3 flex items-end justify-between gap-3">
            <Label>{t("chartLabel")}</Label>
            <p className="ml-num text-[1.75rem] text-accent">{j.liftScore}</p>
          </div>
          <AreaChart values={j.liftHistory} labels={j.dayLabels} />
        </Card>

        <section className="mt-6">
          <SectionTitle title={t("historyTitle")} />
          <ul className="ml-card px-3.5">
            {j.scans.map((s, i) => (
              <li
                key={s.label}
                className={`py-1.5 ${i > 0 ? "border-t border-white/[0.06]" : ""}`}
              >
                <ListRow
                  lead={
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-surface-2 ring-1 ring-white/10">
                      <span
                        className={`ml-num text-[1.0625rem] ${s.score >= a.targetScore ? "text-accent" : ""}`}
                      >
                        {s.score}
                      </span>
                    </span>
                  }
                  title={`${s.label} · ${s.score}/100`}
                  sub={s.when}
                />
              </li>
            ))}
          </ul>
        </section>

        <BottomAction className="!mt-6">
          <CtaLink href="/upload" icon="refresh">
            {t("cta")}
          </CtaLink>
        </BottomAction>
      </Screen>
      {/* Outside the animated screen: a transformed parent would break position: fixed. */}
      <BottomNav active="progress" />
    </>
  );
}

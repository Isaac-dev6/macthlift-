import { getTranslations } from "next-intl/server";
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
  const a = getMockAnalysis(locale);
  const j = getMockJourney(locale);

  return (
    <>
      <Screen className="pt-2">
        <ScreenHead label={t("label")} title={t("title")} />

        <div className="mt-6">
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
            <p className="ml-num text-[2rem] text-accent">{j.liftScore}</p>
          </div>
          <AreaChart values={j.liftHistory} labels={j.dayLabels} />
        </Card>

        <section className="mt-8">
          <SectionTitle title={t("historyTitle")} />
          <ul className="space-y-3">
            {j.scans.map((s) => (
              <li key={s.label} className="ml-card px-4 py-1">
                <ListRow
                  lead={
                    <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-surface-2">
                      <span
                        className={`ml-num text-[1.25rem] ${s.score >= a.targetScore ? "text-accent" : ""}`}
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

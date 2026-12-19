import { getTranslations } from "next-intl/server";
import { BottomNav } from "@/components/BottomNav";
import { Icon } from "@/components/Icon";
import { Card, Label, ProgressBar, Screen, ScreenHead } from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";
import { getMockJourney } from "@/mock/journey";
import { MissionCard } from "./MissionCard";

/** Level 2 concept (made-up data): coach message, one mission, streak, week. */
export default async function MissionPage({ params }: PageProps<"/[locale]/mission">) {
  const locale = await resolveLocale(params);
  const t = await getTranslations("mission");
  const j = getMockJourney(locale);

  return (
    <Screen className="pt-2 pb-6">
      <ScreenHead label={t("label")} title={t("title")} />

      {/* Coach of the day. */}
      <div className="ml-card-2 mt-6 flex gap-3 p-4">
        <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-[0.8125rem] font-extrabold text-ink">
          ML
        </span>
        <div>
          <Label>{t("coach")}</Label>
          <p className="mt-1 text-[0.9375rem] leading-snug">{j.coach}</p>
        </div>
      </div>

      <div className="mt-3">
        <MissionCard
          label={t("missionLabel")}
          title={j.mission.title}
          minutes={t("minutes", { n: j.mission.minutes })}
          text={j.mission.text}
          swipe={t("swipe")}
          swipeDone={t("swipeDone")}
          done={t("done")}
        />
      </div>

      {/* Streak: one number + this week's days. */}
      <Card className="mt-3">
        <div className="flex items-end justify-between gap-3">
          <div>
            <Label>{t("streakLabel")}</Label>
            <p className="ml-num mt-2 text-[2.25rem]">
              {j.streak} <span className="text-base font-semibold text-muted">{t("streakUnit")}</span>
            </p>
          </div>
          <Icon name="flame" className="size-7 text-accent" strokeWidth={1.5} />
        </div>
        <ol className="mt-4 grid grid-cols-7 gap-1.5">
          {j.dayLabels.map((d, i) => (
            <li key={`${d}-${i}`} className="flex flex-col items-center gap-1.5">
              <span
                className={`flex size-9 items-center justify-center rounded-full ${j.weekDone[i] ? "bg-accent text-ink" : "bg-surface-2 text-label"}`}
              >
                {j.weekDone[i] ? <Icon name="check" className="size-4" strokeWidth={3} /> : null}
              </span>
              <span className="text-[0.6875rem] font-semibold text-label">{d}</span>
            </li>
          ))}
        </ol>
      </Card>

      {/* Tomorrow, visible but blurred. */}
      <div className="ml-card relative mt-3 overflow-hidden p-4">
        <Label>{t("tomorrowLabel")}</Label>
        <p aria-hidden className="mt-1.5 text-[0.9375rem] blur-[5px] select-none">
          {j.tomorrow}
        </p>
        <Icon name="lock" className="absolute top-4 right-4 size-4 text-muted" strokeWidth={1.5} />
      </div>

      <Card className="mt-3">
        <div className="flex items-center justify-between gap-3">
          <Label>{t("weekLabel")}</Label>
          <span className="ml-num text-base" aria-hidden>
            {j.weekMissions.done}/{j.weekMissions.total}
          </span>
        </div>
        <ProgressBar value={j.weekMissions.done} max={j.weekMissions.total} label={t("weekValue", j.weekMissions)} className="mt-3" />
      </Card>

      <BottomNav active="mission" />
    </Screen>
  );
}

import { getTranslations } from "next-intl/server";
import { BottomNav } from "@/components/BottomNav";
import { Icon, type IconName } from "@/components/Icon";
import { ScrollButton } from "@/components/ScrollButton";
import {
  Card,
  Label,
  ListRow,
  ProgressBar,
  RichText,
  Screen,
  StatusDot,
  Thumb,
} from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { resolveLocale } from "@/i18n/locale-param";
import { getMockAnalysis } from "@/mock/analysis";
import { getMockJourney } from "@/mock/journey";
import { MissionCard } from "./MissionCard";

const WEEK_ICONS: IconName[] = ["trash", "text", "message", "target", "camera"];

/** Level 2 concept (made-up data): coach conversation, the mission, this week's list, streak. */
export default async function MissionPage({
  params,
}: PageProps<"/[locale]/mission">) {
  const locale = await resolveLocale(params);
  const t = await getTranslations("mission");
  const j = getMockJourney(locale);
  const { name } = getMockAnalysis(locale);
  const week = j.weekMissions;

  return (
    <>
      <Screen className="pt-2 pb-6">
        {/* Top row: streak flame + counter on the left, this week's badge ring on the right. */}
        <div className="flex items-center justify-between">
          <span
            className="ml-pill gap-1.5 !px-3 !py-1.5 text-fg"
            role="img"
            aria-label={t("streakAria", { n: j.streak })}
          >
            <Icon name="flame" className="size-4 text-accent" strokeWidth={2} />
            <span className="text-[0.9375rem] font-extrabold normal-case">
              {j.streak}
            </span>
          </span>
          <WeekBadge
            done={week.done}
            total={week.total}
            label={t("weekValue", week)}
          />
        </div>

        <Label className="mt-5">{t("label")}</Label>
        <h1 className="ml-h1 mt-2">{t("title", { name })}</h1>

        {/* The conversation: Alex's question as a pill, the coach's answer as a card with two actions. */}
        <p className="mt-6 ml-auto w-fit max-w-[85%] rounded-[22px] rounded-br-md bg-surface-2 px-4 py-3 text-[0.9375rem]">
          <span className="sr-only">{t("question")} : </span>
          {j.question}
        </p>
        {/* Long / short version: a checkbox inside the toggle swaps the text, no JS needed. */}
        <div className="group/coach ml-card mt-3 p-5">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden
              className="flex size-8 items-center justify-center rounded-full bg-accent text-[0.6875rem] font-extrabold text-ink"
            >
              ML
            </span>
            <Label>{t("coach")}</Label>
          </div>
          <p className="mt-3 text-[1rem] leading-relaxed text-muted group-has-[:checked]/coach:hidden">
            <RichText text={j.coach} />
          </p>
          <p className="mt-3 hidden text-[1rem] leading-relaxed text-muted group-has-[:checked]/coach:block">
            <RichText text={j.coachShort} />
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <ScrollButton
              target="[data-mission]"
              className="ml-btn-2 !bg-fg !px-3 text-[0.875rem] whitespace-nowrap !text-ink"
            >
              <Icon name="bolt" className="size-4" strokeWidth={2} />
              {t("letsGo")}
            </ScrollButton>
            <label className="ml-btn-2 !px-3 text-[0.875rem] whitespace-nowrap has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent">
              <input type="checkbox" className="sr-only" />
              <Icon name="clock" className="size-4" strokeWidth={2} />
              <span className="group-has-[:checked]/coach:hidden">
                {t("short")}
              </span>
              <span className="hidden group-has-[:checked]/coach:inline">
                {t("long")}
              </span>
            </label>
          </div>
        </div>

        <div className="mt-3 scroll-mt-6">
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

        {/* This week: one row per mission, a lime check when done, then a thick glowing bar. */}
        <Card className="mt-3 !px-4">
          <div className="flex items-center justify-between gap-3 px-1">
            <Label>{t("weekLabel")}</Label>
            <span className="ml-num text-base" aria-hidden>
              {week.done}/{week.total}
            </span>
          </div>
          <ul className="mt-2">
            {j.week.map((m, i) => (
              <li key={m.title} className={i > 0 ? "border-t border-line" : ""}>
                <ListRow
                  className="py-2"
                  lead={
                    <span
                      className={`flex size-12 shrink-0 items-center justify-center rounded-2xl ${m.state === "today" ? "bg-accent text-ink" : "bg-surface-2 text-fg"}`}
                    >
                      <Icon
                        name={WEEK_ICONS[i]}
                        className="size-5"
                        strokeWidth={1.75}
                      />
                    </span>
                  }
                  title={
                    <span
                      className={
                        m.state === "locked" ? "blur-[4px] select-none" : ""
                      }
                    >
                      {m.title}
                    </span>
                  }
                  sub={m.sub}
                  right={
                    <StatusDot
                      tone={m.state}
                      label={
                        m.state === "done"
                          ? t("stateDone")
                          : m.state === "today"
                            ? t("stateToday")
                            : t("stateLocked")
                      }
                    />
                  }
                />
              </li>
            ))}
          </ul>
          <ProgressBar
            value={week.done}
            max={week.total}
            thick
            label={t("weekValue", week)}
            className="mt-3"
          />
        </Card>

        {/* Streak: the days of this week. */}
        <Card className="mt-3">
          <div className="flex items-end justify-between gap-3">
            <div>
              <Label>{t("streakLabel")}</Label>
              <p className="ml-num mt-2 text-[2.25rem]">
                {j.streak}{" "}
                <span className="text-base font-semibold text-muted">
                  {t("streakUnit")}
                </span>
              </p>
            </div>
            <Icon
              name="flame"
              className="size-7 text-accent"
              strokeWidth={1.5}
            />
          </div>
          <ol className="mt-4 grid grid-cols-7 gap-1.5">
            {j.dayLabels.map((d, i) => (
              <li
                key={`${d}-${i}`}
                className="flex flex-col items-center gap-1.5"
              >
                <span
                  className={`flex size-9 items-center justify-center rounded-full ${j.weekDone[i] ? "bg-accent text-ink" : "bg-surface-2 text-label"}`}
                >
                  {j.weekDone[i] ? (
                    <Icon name="check" className="size-4" strokeWidth={3} />
                  ) : null}
                </span>
                <span className="text-[0.6875rem] font-semibold text-label">
                  {d}
                </span>
              </li>
            ))}
          </ol>
        </Card>

        {/* Quick actions: thumbnail, title, round play button. */}
        <section className="mt-8">
          <Label className="mb-3">{t("quickTitle")}</Label>
          <ul className="space-y-3">
            {j.quick.map((q, i) => (
              <li key={q.title}>
                <Link
                  href={q.href}
                  className="ml-card flex items-center gap-3.5 p-3 pr-4"
                >
                  <Thumb scene={i === 0 ? "portrait" : "cooking"} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.9375rem] font-semibold">
                      {q.title}
                    </span>
                    <span className="mt-0.5 block text-[0.8125rem] text-muted">
                      {q.sub}
                    </span>
                  </span>
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-fg text-ink">
                    <Icon
                      name="play"
                      className="size-4 translate-x-px"
                      strokeWidth={1.5}
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Screen>
      {/* Outside the animated screen: a transformed parent would break position: fixed. */}
      <BottomNav active="mission" />
    </>
  );
}

/** Small glowing ring with « 3/5 » inside: this week's missions. */
function WeekBadge({
  done,
  total,
  label,
}: {
  done: number;
  total: number;
  label: string;
}) {
  const pct = (done / total) * 100;
  return (
    <span
      className="relative flex size-12 items-center justify-center"
      role="img"
      aria-label={label}
    >
      <svg
        viewBox="0 0 48 48"
        className="absolute inset-0 -rotate-90 drop-shadow-[0_0_6px_rgb(198_255_62/0.5)]"
        aria-hidden
      >
        <circle
          cx="24"
          cy="24"
          r="20"
          fill="none"
          stroke="var(--color-surface-2)"
          strokeWidth="4"
        />
        <circle
          cx="24"
          cy="24"
          r="20"
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="4"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray="100 100"
          strokeDashoffset={100 - pct}
        />
      </svg>
      <span className="text-[0.8125rem] font-extrabold">
        {done}/{total}
      </span>
    </span>
  );
}

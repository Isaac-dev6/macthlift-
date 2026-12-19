import { getTranslations } from "next-intl/server";
import { AppBar } from "@/components/AppBar";
import { BottomNav } from "@/components/BottomNav";
import { Icon, type IconName } from "@/components/Icon";
import { ScrollButton } from "@/components/ScrollButton";
import {
  Card,
  CoachMark,
  Label,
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
/** Made-up week shown in the strip (Monday's date) and today's index in it. */
const FIRST_DATE = 14;
const TODAY = 3;

/** Level 2 concept (made-up data): coach conversation, the mission, this week's list, streak. */
export default async function MissionPage({
  params,
}: PageProps<"/[locale]/mission">) {
  const locale = await resolveLocale(params);
  const t = await getTranslations("mission");
  const tb = await getTranslations("appbar");
  const j = getMockJourney(locale);
  const { name } = getMockAnalysis(locale);
  const week = j.weekMissions;

  return (
    <>
      <Screen className="pt-1 pb-6">
        <AppBar title={tb("mission")} icon="calendar" />

        {/* Week strip: day letter over its date; today in a raised tile, done days underlined. */}
        <div className="-mx-1 mt-3 flex items-center justify-between">
          <ol
            className="flex flex-1 justify-between"
            aria-label={t("weekValue", week)}
          >
            {j.dayLabels.map((d, i) => {
              const isToday = i === TODAY;
              return (
                <li
                  key={`${d}-${i}`}
                  aria-current={isToday ? "date" : undefined}
                  className={`relative flex w-10 flex-col items-center rounded-[14px] py-1.5 ${isToday ? "bg-surface-3 shadow-[inset_0_1px_0_rgb(255_255_255/0.08)]" : ""}`}
                >
                  {isToday ? (
                    <span
                      aria-hidden
                      className="absolute top-1 left-1.5 size-1.5 rounded-full bg-bad"
                    />
                  ) : null}
                  <span
                    className={`text-[0.75rem] font-semibold ${isToday ? "text-fg" : "text-fg/60"}`}
                  >
                    {d}
                  </span>
                  <span
                    className={`text-[1rem] font-semibold tabular-nums ${isToday ? "text-fg" : "text-fg/60"}`}
                  >
                    {FIRST_DATE + i}
                  </span>
                  <span
                    aria-hidden
                    className={`mt-0.5 h-0.5 w-3 rounded-full ${j.weekDone[i] ? "bg-accent" : "bg-transparent"}`}
                  />
                </li>
              );
            })}
          </ol>
          <WeekBadge
            done={week.done}
            total={week.total}
            label={t("weekValue", week)}
          />
        </div>

        <h1 className="sr-only">{t("title", { name })}</h1>

        {/* The conversation: Alex's question in a light bubble, the coach's answer in a dark card. */}
        <p className="mt-6 ml-auto w-fit max-w-[85%] rounded-[24px] bg-[#ececee] px-4 py-2.5 text-[0.9375rem] leading-snug font-medium text-ink">
          <span className="sr-only">{t("question")} : </span>
          {j.question}
        </p>
        {/* Long / short version: a checkbox inside the toggle swaps the text, no JS needed. */}
        <div className="group/coach mt-3 mr-4 rounded-[26px] bg-[#161618] p-5 shadow-[inset_0_1px_0_rgb(255_255_255/0.05)]">
          <p className="text-[0.9375rem] leading-relaxed group-has-[:checked]/coach:hidden">
            <RichText text={j.coach} />
          </p>
          <p className="hidden text-[0.9375rem] leading-relaxed group-has-[:checked]/coach:block">
            <RichText text={j.coachShort} />
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <ScrollButton
              target="[data-mission]"
              className="ml-tile !bg-surface-3"
            >
              <Icon name="bolt" className="size-5" strokeWidth={1.75} />
              {t("letsGo")}
            </ScrollButton>
            <label className="ml-tile !bg-surface-3 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent">
              <input type="checkbox" className="sr-only" />
              <Icon name="clock" className="size-5" strokeWidth={1.75} />
              <span className="group-has-[:checked]/coach:hidden">
                {t("short")}
              </span>
              <span className="hidden group-has-[:checked]/coach:inline">
                {t("long")}
              </span>
            </label>
          </div>
        </div>
        <div className="mt-2 flex items-center justify-end gap-2 pr-1">
          <span className="text-[0.75rem] font-semibold text-muted">
            {t("coach")}
          </span>
          <CoachMark />
        </div>

        <div className="mt-6 scroll-mt-6">
          <MissionCard
            label={t("missionLabel")}
            progressLabel={t("weekValue", week)}
            chips={[
              { icon: "clock", text: t("minutes", { n: j.mission.minutes }) },
              { icon: "calendar", text: t("stateToday") },
              { icon: "camera", text: t("chipPhoto") },
            ]}
            title={j.mission.title}
            text={j.mission.text}
            swipe={t("swipe")}
            swipeDone={t("swipeDone")}
            done={t("done")}
          />
        </div>

        {/* This week, like a session's exercise list: an icon tile, title and grey detail, a status mark. */}
        <section className="mt-8">
          <div className="flex items-center justify-between gap-3">
            <Label>{t("weekLabel")}</Label>
            <span className="ml-num text-[0.8125rem] text-fg/70" aria-hidden>
              {week.done}/{week.total}
            </span>
          </div>
          <ul className="mt-3 space-y-2.5">
            {j.week.map((m, i) => (
              <li key={m.title} className="flex items-center gap-3">
                <span
                  className={`flex size-14 shrink-0 items-center justify-center rounded-[16px] ${m.state === "locked" ? "bg-surface text-label" : m.state === "today" ? "bg-[radial-gradient(circle_at_50%_40%,rgb(105_71_206/0.55),#151517_70%)] text-fg" : "bg-surface-2 text-accent"}`}
                >
                  <Icon
                    name={WEEK_ICONS[i]}
                    className="size-6"
                    strokeWidth={1.75}
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={`block truncate text-[0.9375rem] font-semibold ${m.state === "locked" ? "blur-[4px] select-none" : ""}`}
                  >
                    {m.title}
                  </span>
                  <span className="mt-px block truncate text-[0.8125rem] text-muted">
                    {m.sub}
                  </span>
                </span>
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
              </li>
            ))}
          </ul>
          <ProgressBar
            value={week.done}
            max={week.total}
            label={t("weekValue", week)}
            className="mt-4"
          />
        </section>

        {/* Streak: the days of this week. */}
        <Card className="mt-3">
          <div className="flex items-end justify-between gap-3">
            <div>
              <Label>{t("streakLabel")}</Label>
              <p className="ml-num mt-2 text-[1.875rem]">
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
                  className={`flex size-8 items-center justify-center rounded-full ${j.weekDone[i] ? "bg-accent text-ink" : "bg-surface-2 text-label"}`}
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

        {/* Quick actions: a light card, one row each: thumbnail, title, black round play button. */}
        <section className="mt-6">
          <Label className="mb-2.5">{t("quickTitle")}</Label>
          <ul className="ml-card-light p-1.5">
            {j.quick.map((q, i) => (
              <li key={q.title}>
                <Link
                  href={q.href}
                  className="flex items-center gap-3 rounded-[16px] p-2 pr-2.5 transition-colors hover:bg-black/[0.04]"
                >
                  <Thumb
                    scene={i === 0 ? "portrait" : "cooking"}
                    square
                    className="!size-12 !rounded-xl"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.875rem] font-semibold">
                      {q.title}
                    </span>
                    <span className="mt-px block text-[0.75rem] text-[#5b606b]">
                      {q.sub}
                    </span>
                  </span>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ink text-fg">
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
        className="absolute inset-0 -rotate-90 drop-shadow-[0_0_6px_rgb(61_227_166/0.5)]"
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

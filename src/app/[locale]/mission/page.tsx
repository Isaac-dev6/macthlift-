import { getTranslations } from "next-intl/server";
import { AppBar } from "@/components/AppBar";
import { BottomNav } from "@/components/BottomNav";
import { Icon, type IconName } from "@/components/Icon";
import { ScrollButton } from "@/components/ScrollButton";
import {
  Card,
  CoachMark,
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
  const tb = await getTranslations("appbar");
  const j = getMockJourney(locale);
  const { name } = getMockAnalysis(locale);
  const week = j.weekMissions;

  return (
    <>
      <Screen className="pt-1 pb-6">
        <AppBar title={tb("mission")} icon="calendar" className="mb-4" />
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

        <Label className="mt-4">{t("label")}</Label>
        <h1 className="ml-h1 mt-1.5">{t("title", { name })}</h1>

        {/* The conversation: Alex's question as a small dark bubble, the coach's answer as a light card
            with two action tiles. */}
        <p className="mt-5 ml-auto w-fit max-w-[80%] rounded-[18px] rounded-br-md border border-white/[0.06] bg-surface-2 px-3.5 py-2 text-[0.875rem] font-medium">
          <span className="sr-only">{t("question")} : </span>
          {j.question}
        </p>
        {/* Long / short version: a checkbox inside the toggle swaps the text, no JS needed. */}
        <div className="group/coach ml-card-light mt-2.5 mr-6 p-4">
          <div className="flex items-center gap-2">
            <CoachMark />
            <Label className="!text-[#5b606b]">{t("coach")}</Label>
          </div>
          <p className="mt-2.5 text-[0.875rem] leading-relaxed text-[#30333a] group-has-[:checked]/coach:hidden [&_strong]:!text-ink">
            <RichText text={j.coach} />
          </p>
          <p className="mt-2.5 hidden text-[0.875rem] leading-relaxed text-[#30333a] group-has-[:checked]/coach:block [&_strong]:!text-ink">
            <RichText text={j.coachShort} />
          </p>
          <div className="mt-3.5 grid grid-cols-2 gap-2">
            <ScrollButton target="[data-mission]" className="ml-tile">
              <Icon name="bolt" className="size-5" strokeWidth={1.75} />
              {t("letsGo")}
            </ScrollButton>
            <label className="ml-tile has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent">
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

        {/* The coach mark sits on the edge of the mission card it hands over. */}
        <CoachMark big className="relative z-10 mx-auto mt-5 -mb-7" />
        <div className="scroll-mt-6">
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
                  className="!min-h-[3.25rem] py-1.5"
                  lead={
                    <span
                      className={`flex size-10 shrink-0 items-center justify-center rounded-full ${m.state === "today" ? "bg-accent text-ink shadow-[0_0_12px_rgb(198_255_62/0.4)]" : "bg-surface-2 text-fg"}`}
                    >
                      <Icon
                        name={WEEK_ICONS[i]}
                        className="size-[1.125rem]"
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

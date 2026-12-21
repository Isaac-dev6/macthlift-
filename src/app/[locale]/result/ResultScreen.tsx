import { getTranslations } from "next-intl/server";
import type { PhotoScene } from "@/components/Photo";
import { AppBar } from "@/components/AppBar";
import { DeleteDataButtons } from "@/components/DeleteDataButtons";
import { Icon } from "@/components/Icon";
import { Wave } from "@/components/Charts";
import { DotNumber } from "@/components/DotNumber";
import { ScrollButton } from "@/components/ScrollButton";
import {
  BottomAction,
  CoachMark,
  CtaLink,
  IconTile,
  Label,
  ListRow,
  Note,
  Screen,
  SegmentedBar,
  StatusPill,
  Thumb,
} from "@/components/ui";
import type { FreeResult } from "@/lib/storage/placeholder-result";

/** An error of the free result, with what to show as its thumbnail. */
export type ResultError = FreeResult["errors"][number] & {
  scene?: PhotoScene;
  photoUrl?: string;
};

/**
 * The free result screen. Shared by the demo (/result, made-up data) and the real result
 * (/r/<secret>, stored data). Receives only free content: never the paid diagnosis.
 */
export async function ResultScreen({
  result,
  errors,
  photoCount,
  unlockHref,
  secret,
}: {
  result: Pick<FreeResult, "score" | "verdict" | "categories" | "moreErrors">;
  errors: ResultError[];
  photoCount: number;
  unlockHref: string;
  /** Set on a real result: the delete buttons then delete for real. */
  secret?: string;
}) {
  const t = await getTranslations("result");
  const tb = await getTranslations("appbar");
  const a = { ...result, freeErrors: errors };
  const locked = [
    t("lockedMore", { n: a.moreErrors }),
    t("lockedBio"),
    t("lockedOrder"),
  ];

  const pillars = a.categories;
  const weakest = pillars.reduce(
    (m, c) => (c.value < m.value ? c : m),
    pillars[0],
  );

  return (
    <Screen className="pt-1">
      <AppBar title={tb("result")} icon="calendar" />

      {/* The score as a dot-matrix number, its label, then the signal line. */}
      <section className="mt-7 flex flex-col items-center text-center">
        <DotNumber
          value={a.score}
          dot={10}
          label={t("scoreAria", { score: a.score })}
        />
        <Label className="mt-3 !text-[0.75rem] !tracking-[0.14em] !text-[#a1a1a8]">
          {t("title")}
        </Label>
        <Wave className="mt-6 h-12 w-[calc(100%+2.5rem)]" />
      </section>

      {/* Verdict card with the wide dark pill button. */}
      <div className="ml-card mt-6 p-5">
        <h1 className="text-[1rem] leading-snug font-semibold">{a.verdict}</h1>
        <p className="mt-0.5 text-[1rem] leading-snug">{t("scoreHint")}</p>
        <ScrollButton target="[data-errors]" className="ml-pillbtn mt-5">
          <CoachMark />
          {t("verdictCta")}
        </ScrollButton>
      </div>

      {/* The three pillars, like a sleep card: icon + title, a violet gauge top right,
          a faint line with the weakest point, then one tile per pillar (the weakest in violet). */}
      <div className="ml-card mt-3 overflow-hidden p-4">
        <div className="flex items-start justify-between gap-3">
          <span className="flex items-center gap-2 text-[1rem] font-medium text-fg/85">
            <Icon name="image" className="size-5" strokeWidth={1.75} />
            {t("pillarsLabel")}
          </span>
          <span className="flex flex-col items-end gap-1">
            <SegmentedBar
              value={a.score}
              segments={18}
              className="!h-3.5 w-24 !text-violet"
              label={t("scoreAria", { score: a.score })}
            />
            <span className="text-[0.8125rem] font-bold tabular-nums">
              {a.score} <span className="font-medium text-muted">/ 100</span>
            </span>
          </span>
        </div>
        <div className="relative my-3 h-20">
          <svg
            viewBox="0 0 300 80"
            preserveAspectRatio="none"
            className="absolute inset-0 size-full"
            aria-hidden
          >
            <path
              d="M0 50 C 50 10, 90 10, 140 45 S 230 80, 300 30"
              fill="none"
              stroke="#fff"
              strokeOpacity="0.18"
              strokeWidth="1.5"
            />
          </svg>
          <p className="relative flex h-full items-center justify-center text-center text-[0.875rem] text-fg/80">
            {t("pillarsHint", { k: weakest.key })}
          </p>
        </div>
        <ul className="grid grid-cols-3 gap-2">
          {pillars.map((c) => {
            const low = c.key === weakest.key;
            return (
              <li
                key={c.key}
                className={`flex flex-col items-center rounded-[18px] px-2 py-2.5 text-center ${
                  low
                    ? "bg-violet text-fg shadow-[0_0_20px_-4px_rgb(105_71_206/0.8)]"
                    : "bg-surface-2 text-fg/70"
                }`}
              >
                <span className="text-[0.8125rem] font-semibold capitalize">
                  {c.key}
                </span>
                <span className="text-[0.8125rem] tabular-nums">
                  {c.value}/100
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Two small stat cards, one number each. */}
      <div className="mt-3 grid grid-cols-2 gap-3">
        {[
          { icon: "camera" as const, label: t("statShots"), value: photoCount },
          {
            icon: "alert" as const,
            label: t("statErrors"),
            value: a.freeErrors.length + a.moreErrors,
          },
        ].map((stat) => (
          <div key={stat.label} className="ml-card p-4">
            <span className="flex items-center gap-2 text-[0.9375rem] font-medium text-fg/85">
              <Icon
                name={stat.icon}
                className="size-[1.125rem]"
                strokeWidth={1.75}
              />
              {stat.label}
            </span>
            <p className="ml-num mt-3 text-[2.5rem]">{stat.value}</p>
          </div>
        ))}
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
                  error.photoUrl ? (
                    <Thumb src={error.photoUrl} />
                  ) : error.scene ? (
                    <Thumb scene={error.scene} />
                  ) : (
                    <IconTile icon={error.photo ? "image" : "text"} />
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

      {secret ? (
        <Note icon="shield" className="mt-6">
          {t("linkNote")}
        </Note>
      ) : null}

      <div className="mt-6">
        <DeleteDataButtons secret={secret} />
      </div>

      <BottomAction className="!mt-6">
        <CtaLink href={unlockHref} icon={null}>
          {t("unlockCta")}
        </CtaLink>
      </BottomAction>
    </Screen>
  );
}

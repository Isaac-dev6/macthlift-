import { Fragment } from "react";
import { getTranslations } from "next-intl/server";
import { AppBar } from "@/components/AppBar";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { Label, MetaChip, Screen, StatusPill } from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";
import { getMockAnalysis, type MockPhoto } from "@/mock/analysis";

/**
 * Photo detail and ideal order: the selected photo big, the analysis findings pinned on it,
 * a carousel of the photos in the recommended order, previous / next.
 * Selection is a radio group styled in CSS, so it works without JS (and in the static preview).
 */
export default async function PhotosPage({
  params,
}: PageProps<"/[locale]/photos">) {
  const locale = await resolveLocale(params);
  const t = await getTranslations("photos");
  const tb = await getTranslations("appbar");
  const a = getMockAnalysis(locale);
  const photos = a.photos;
  const rid = (p: MockPhoto) => `ph-${p.id}`;

  const status = (p: MockPhoto) =>
    p.verdict === "remove"
      ? t("remove")
      : p.verdict === "add"
        ? t("add")
        : p.position === 1
          ? t("first")
          : t("position", { n: p.position ?? 0 });
  const title = (p: MockPhoto) =>
    p.position ? t("photoN", { n: p.position }) : t("remove");

  // Selected thumbnail: thick white ring; keyboard focus on the radio shows on its thumbnail too.
  const rules = photos
    .map(
      (p) =>
        `.ml-gallery:has(#${rid(p)}:checked) label[for="${rid(p)}"][data-thumb]{outline:3px solid #fff;outline-offset:2px}` +
        `.ml-gallery:has(#${rid(p)}:focus-visible) label[for="${rid(p)}"][data-thumb]{outline:3px solid var(--color-accent);outline-offset:2px}`,
    )
    .join("");

  return (
    <Screen className="pt-1 pb-6">
      <style>{rules}</style>
      <AppBar title={tb("photos")} icon="image" back="/report" />
      <h1 className="ml-h2 mt-4">{t("title")}</h1>

      <div className="ml-gallery mt-3">
        {photos.map((p, i) => {
          const prev = photos[(i - 1 + photos.length) % photos.length];
          const next = photos[(i + 1) % photos.length];
          const bad = p.verdict === "remove";
          return (
            <Fragment key={p.id}>
              <input
                type="radio"
                name="ml-photo"
                id={rid(p)}
                defaultChecked={i === 0}
                className="sr-only"
                aria-label={`${title(p)} : ${p.label}, ${status(p)}`}
              />
              <div className="hidden [input:checked+&]:block">
                {/* The photo, big, with what the analysis sees pinned on it. */}
                {/* Stage: the photo in the middle, its neighbours peeking at the edges. */}
                <div className="relative -mx-5 px-[10%]">
                  {[
                    { q: prev, side: "left-0 rounded-r-[18px]" },
                    { q: next, side: "right-0 rounded-l-[18px]" },
                  ].map(({ q, side }) => (
                    <span
                      key={side}
                      aria-hidden
                      className={`absolute top-[8%] bottom-[8%] w-[7%] overflow-hidden opacity-40 ${side}`}
                    >
                      <Photo scene={q.scene} large className="size-full" />
                    </span>
                  ))}
                  <figure className="relative aspect-[4/5] overflow-hidden rounded-[24px] shadow-[0_24px_50px_-20px_rgb(0_0_0/0.9)]">
                    <Photo
                      scene={p.scene}
                      large
                      priority={i === 0}
                      className={`size-full ${p.verdict === "add" ? "opacity-70" : ""}`}
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-b from-ink/25 via-transparent to-ink/30"
                    />
                    <svg
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                      className="absolute inset-0 size-full"
                      aria-hidden
                    >
                      {/* Curved lead from the point to its pill: up (or down) first, then across. */}
                      {p.facts.map((f) => (
                        <path
                          key={f.text}
                          d={`M${f.x} ${f.y} Q${f.x} ${f.py} ${f.px} ${f.py}`}
                          fill="none"
                          stroke="#fff"
                          strokeOpacity="0.75"
                          strokeWidth="1.25"
                          vectorEffect="non-scaling-stroke"
                        />
                      ))}
                    </svg>
                    {p.facts.map((f) => (
                      <span
                        key={f.text}
                        aria-hidden
                        className={`ml-pin ${f.tone === "bad" ? "!border-bad" : "!border-accent"}`}
                        style={{ left: `${f.x}%`, top: `${f.y}%` }}
                      />
                    ))}
                    <ul aria-label={t("factsAria")}>
                      {p.facts.map((f) => (
                        <li
                          key={f.text}
                          className="ml-fact -translate-x-1/2 -translate-y-1/2"
                          style={{ left: `${f.px}%`, top: `${f.py}%` }}
                        >
                          <span
                            aria-hidden
                            className={`size-2 shrink-0 rounded-full ${f.tone === "bad" ? "bg-bad" : "bg-accent"}`}
                          />
                          {f.text}
                        </li>
                      ))}
                    </ul>
                    <figcaption className="absolute bottom-4 left-4">
                      {bad ? (
                        <StatusPill tone="remove" className="!bg-ink">
                          {t("remove")}
                        </StatusPill>
                      ) : p.verdict === "add" ? (
                        <StatusPill tone="accent" className="!bg-ink">
                          {t("example")}
                        </StatusPill>
                      ) : (
                        <StatusPill tone="first">
                          {t("photoN", { n: p.position ?? 0 })}
                        </StatusPill>
                      )}
                    </figcaption>
                    {/* Round, see-through arrows over the photo. */}
                    {[
                      {
                        q: prev,
                        icon: "arrowLeft" as const,
                        pos: "left-2.5",
                        aria: t("prev"),
                      },
                      {
                        q: next,
                        icon: "arrowRight" as const,
                        pos: "right-2.5",
                        aria: t("next"),
                      },
                    ].map(({ q, icon, pos, aria }) => (
                      <label
                        key={icon}
                        htmlFor={rid(q)}
                        aria-label={aria}
                        className={`absolute top-1/2 ${pos} flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-ink/45 text-fg backdrop-blur-md`}
                      >
                        <Icon
                          name={icon}
                          className="size-4"
                          strokeWidth={2.25}
                        />
                      </label>
                    ))}
                  </figure>
                </div>

                {/* Floating dock under the photo: previous, the pagination dots and position, next. */}
                <div className="mx-auto mt-3 flex w-fit items-center gap-1 rounded-full border border-white/[0.08] bg-[rgb(28_29_34/0.75)] p-1.5 shadow-[0_12px_36px_-10px_rgb(0_0_0/0.9)] backdrop-blur-xl">
                  <label
                    htmlFor={rid(prev)}
                    aria-label={t("prev")}
                    className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-fg text-ink"
                  >
                    <Icon
                      name="arrowLeft"
                      className="size-4"
                      strokeWidth={2.25}
                    />
                  </label>
                  <span className="flex flex-col items-center gap-1.5 px-3">
                    <span aria-hidden className="flex gap-1">
                      {photos.map((q) => (
                        <label
                          key={q.id}
                          htmlFor={rid(q)}
                          className={`h-1.5 cursor-pointer rounded-full ${q.id === p.id ? "w-4 bg-accent" : "w-1.5 bg-white/25"}`}
                        />
                      ))}
                    </span>
                    <span className="text-[0.6875rem] font-semibold text-muted tabular-nums">
                      {t("count", { n: i + 1, total: photos.length })}
                    </span>
                  </span>
                  <label
                    htmlFor={rid(next)}
                    aria-label={t("next")}
                    className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-fg text-ink"
                  >
                    <Icon
                      name="arrowRight"
                      className="size-4"
                      strokeWidth={2.25}
                    />
                  </label>
                </div>
                <h2 className="ml-h2 mt-3">{p.label}</h2>
                {/* Metadata chips under the title. */}
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <MetaChip
                    icon={bad ? "x" : p.verdict === "add" ? "plus" : "check"}
                    tone={bad ? "bad" : "accent"}
                  >
                    {status(p)}
                  </MetaChip>
                  {p.position ? (
                    <MetaChip icon="order">{title(p)}</MetaChip>
                  ) : null}
                  <MetaChip icon="chart">
                    {p.score !== undefined ? `${p.score}/100` : t("toTake")}
                  </MetaChip>
                </div>

                {/* What the analysis saw: strengths as plain chips, flaws as chips to tick once fixed. */}
                <Label className="mt-4 mb-2">{t("criteria")}</Label>
                <ul className="flex flex-wrap gap-1.5">
                  {p.facts.map((f) =>
                    f.tone === "good" ? (
                      <li key={f.text}>
                        <MetaChip icon="check" tone="accent">
                          {f.text}
                        </MetaChip>
                      </li>
                    ) : (
                      <li key={f.text}>
                        <label className="ml-chip group/chip">
                          <input
                            type="checkbox"
                            className="sr-only"
                            aria-label={`${f.text} : ${t("fixed")}`}
                          />
                          <Icon
                            name="x"
                            className="size-3.5 text-bad group-has-[:checked]/chip:hidden"
                            strokeWidth={2.5}
                          />
                          <Icon
                            name="check"
                            className="hidden size-3.5 group-has-[:checked]/chip:block"
                            strokeWidth={2.75}
                          />
                          {f.text}
                        </label>
                      </li>
                    ),
                  )}
                </ul>
                {p.facts.some((f) => f.tone === "bad") ? (
                  <p className="mt-2 text-[0.75rem] text-label">
                    {t("criteriaHint")}
                  </p>
                ) : null}
              </div>
            </Fragment>
          );
        })}

        {/* Carousel: the photos in the recommended order, then the ones to remove. */}
        <div className="ml-card mt-4 py-3">
          <Label className="mb-1 px-4">{t("pick")}</Label>
          <div className="flex gap-2.5 overflow-x-auto px-4 py-2 pr-6">
            {photos.map((p) => (
              <label
                key={p.id}
                htmlFor={rid(p)}
                data-thumb
                aria-hidden
                className="relative block size-14 shrink-0 cursor-pointer rounded-2xl"
              >
                <Photo
                  scene={p.scene}
                  className={`size-full rounded-2xl ${p.verdict === "add" ? "opacity-50" : ""}`}
                />
                {p.verdict === "remove" ? (
                  <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-bad text-ink">
                    <Icon name="x" className="size-3" strokeWidth={3} />
                  </span>
                ) : (
                  <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-accent text-[0.6875rem] font-extrabold text-ink">
                    {p.position}
                  </span>
                )}
              </label>
            ))}
          </div>
        </div>
      </div>
    </Screen>
  );
}

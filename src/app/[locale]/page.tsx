import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { FakePhoto, type PhotoScene } from "@/components/FakePhoto";
import { Icon } from "@/components/Icon";
import { ScoreGauge } from "@/components/ScoreGauge";
import { Badge, CtaLink, Panel, SectionHead, Tag } from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";
import { getMockAnalysis } from "@/mock/analysis";

/** Dating-style profile card used in the before/after visual. */
function ProfileCard({
  scene,
  name,
  score,
  tags,
  after,
  compact = false,
}: {
  scene: PhotoScene;
  name: string;
  score: number;
  tags: string[];
  after: boolean;
  compact?: boolean;
}) {
  return (
    <div className={`ml-card overflow-hidden ${after ? "!border-accent/60 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.95)]" : ""}`}>
      <div className="relative overflow-hidden">
        <FakePhoto
          scene={scene}
          className={`w-full ${compact ? "aspect-[4/5]" : "aspect-[5/4]"} ${after ? "" : "scale-105 blur-[2px]"}`}
        />
        <div className={`absolute flex flex-wrap gap-1.5 ${compact ? "inset-x-2 bottom-2" : "inset-x-3 bottom-3"}`}>
          {tags.map((tag, i) => (
            <Badge key={tag} tone={after ? (i === 0 ? "keep" : "neutral") : "remove"}>
              {tag}
            </Badge>
          ))}
        </div>
      </div>
      <div className={`flex items-center justify-between gap-2 ${compact ? "px-3 py-2.5" : "px-4 py-3.5"}`}>
        <p className={`${compact ? "text-base" : "text-xl"} font-bold tracking-[-0.03em]`}>{name}</p>
        <span
          className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-base leading-none font-extrabold tabular-nums ${
            after ? "bg-accent text-ink" : "bg-bad/15 text-bad"
          }`}
        >
          {after ? null : (
            <span className="flex size-4 items-center justify-center rounded-full bg-bad text-white">
              <Icon name="bang" className="size-3" strokeWidth={3.5} />
            </span>
          )}
          {score}
        </span>
      </div>
    </div>
  );
}

/** Small illustrations at the top of each "what you'll find out" card. */
function DiscoverVisual({ kind }: { kind: 1 | 2 | 3 | 4 }) {
  if (kind === 1 || kind === 2) {
    const scenes: PhotoScene[] = kind === 1 ? ["portrait", "group", "car"] : ["portrait", "cooking", "hike"];
    return (
      <div className="grid grid-cols-3 gap-1.5">
        {scenes.map((scene, i) => (
          <div key={scene} className="relative overflow-hidden rounded-xl">
            <FakePhoto scene={scene} className="aspect-[3/4] w-full" />
            <span
              className={`absolute top-1.5 left-1.5 flex size-6 items-center justify-center rounded-full text-sm font-extrabold ${
                kind === 1 ? (i === 0 ? "bg-accent text-ink" : "bg-bad text-white") : i === 0 ? "bg-accent text-ink" : "bg-ink/80"
              }`}
            >
              {kind === 1 ? <Icon name={i === 0 ? "check" : "x"} className="size-3.5" strokeWidth={3.5} /> : i + 1}
            </span>
          </div>
        ))}
      </div>
    );
  }
  if (kind === 3) {
    return (
      <div className="space-y-2 rounded-xl bg-surface-2 p-4" aria-hidden>
        <div className="h-3 w-11/12 rounded-full bg-white/25" />
        <div className="h-3 w-full rounded-full bg-white/15" />
        <div className="h-3 w-2/3 rounded-full bg-accent/80" />
        <div className="h-3 w-4/5 rounded-full bg-white/15" />
      </div>
    );
  }
  return (
    <div className="space-y-2 rounded-xl bg-surface-2 p-3" aria-hidden>
      <div className="ml-auto h-8 w-3/4 rounded-2xl rounded-br-md bg-accent/90" />
      <div className="h-8 w-2/3 rounded-2xl rounded-bl-md bg-white/15" />
      <div className="ml-auto h-8 w-1/2 rounded-2xl rounded-br-md bg-accent/90" />
    </div>
  );
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = await resolveLocale(params);
  const t = await getTranslations("home");
  const tr = await getTranslations("result");
  const tc = await getTranslations("common");
  const analysis = getMockAnalysis(locale);

  const proofItems = [
    { icon: "bolt", text: t("proof1") },
    { icon: "clock", text: t("proof2") },
    { icon: "shield", text: t("proof3") },
  ] as const;
  const proof: ReactNode = (
    <ul className="mt-4 grid grid-cols-3 divide-x divide-white/10">
      {proofItems.map((item) => (
        <li key={item.icon} className="flex flex-col items-center gap-1.5 px-1.5 text-center text-sm leading-tight font-medium text-muted">
          <Icon name={item.icon} className="size-5 text-fg" />
          {item.text}
        </li>
      ))}
    </ul>
  );

  const discover = [1, 2, 3, 4] as const;
  // Same title text; only the last word gets the lime underline.
  const title = t("title");
  const cut = title.lastIndexOf(" ");
  const titleHead = title.slice(0, cut);
  const titleLast = title.slice(cut + 1);

  return (
    <div className="pb-4">
      {/* 1–3: hero */}
      <section className="relative isolate pt-6">
        <div aria-hidden className="ml-hero-bg" />
        <h1 className="animate-fade-up text-[clamp(2.75rem,13vw,3.4rem)] leading-[0.98] font-extrabold tracking-[-0.055em]">
          {titleHead} <span className="ml-swoosh">
            {titleLast}
            <svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden>
              <path d="M3 8.5C50 4 120 2.5 197 5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </span>
        </h1>
        <p className="ml-lead mt-5 max-w-sm text-[1.1rem]">{t("subtitle")}</p>
      </section>

      {/* 4: before / after profile cards */}
      <section aria-label={t("visualTag")} className="relative mt-7">
        <div className="relative pb-24">
          <div className="w-[82%]">
            <p className="ml-mono mb-2 text-bad">{t("before")}</p>
            <ProfileCard
              scene="car"
              name={t("profileName")}
              score={analysis.score}
              tags={[t("beforeTag1"), t("beforeTag2")]}
              after={false}
            />
          </div>
          <div className="absolute right-0 bottom-0 w-[46%] rotate-[3deg]">
            <p className="ml-mono mb-2 text-right text-accent">{t("after")}</p>
            <ProfileCard
              scene="portrait"
              name={t("profileName")}
              score={86}
              tags={[t("afterTag1"), t("afterTag2")]}
              after
              compact
            />
          </div>
        </div>
        <p className="mt-3 text-sm text-muted">{t("fictional")}</p>
      </section>

      {/* 5–6: main action + proof */}
      <section className="sticky bottom-0 z-20 -mx-5 mt-6 bg-gradient-to-t from-ink via-ink to-ink/0 px-5 pt-6 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <CtaLink href="/questions">{t("cta")}</CtaLink>
      </section>
      {proof}

      {/* 7: what you'll find out, as a rail of cards */}
      <section className="mt-20">
        <SectionHead tag={t("discoverTag")} first={t("discoverTitle")} second={t("discoverTitle2")} />
        <ul className="ml-rail">
          {discover.map((n) => (
            <li key={n} className="ml-card flex flex-col p-2.5">
              <DiscoverVisual kind={n} />
              <div className="px-2.5 pt-4 pb-2">
                <span className="ml-pill ml-mono text-muted">
                  {String(n).padStart(2, "0")} / {String(discover.length).padStart(2, "0")}
                </span>
                <p className="mt-3 text-xl leading-tight font-bold tracking-[-0.03em]">{t(`discover${n}`)}</p>
                <p className="mt-1.5 text-base leading-snug text-muted">{t(`discover${n}Text`)}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="ml-mono flex items-center gap-2 text-muted">
          <Icon name="swipe" className="size-4" /> {tc("swipe")}
        </p>
      </section>

      {/* 8: sample result, WIT "figures" card */}
      <section className="mt-20">
        <SectionHead tag={t("exampleTag")} first={t("exampleTitle")} second={t("exampleTitle2")} />
        <Panel className="pt-6">
          <div className="px-5">
            <ScoreGauge score={analysis.score} unit={tr("outOf")} size="md" />
            <p className="mt-5 flex items-center gap-2 text-lg font-bold tracking-[-0.02em] text-bad">
              <Icon name="alert" className="size-5" strokeWidth={2.5} />
              {analysis.scoreLabel}
            </p>
          </div>
          <ul className="mt-6">
            {analysis.freeErrors.map((error, i) => (
              <li key={error.title} className="flex items-center gap-4 border-t border-white/[0.07] px-5 py-4">
                <div className="min-w-0 flex-1">
                  <p className="ml-mono text-bad">{tr("errorLabel", { n: `0${i + 1}` })}</p>
                  <p className="mt-1 text-lg leading-snug font-bold">{error.title}</p>
                </div>
                <span className="ml-alert" aria-hidden>
                  <Icon name="bang" className="size-4" strokeWidth={3.5} />
                </span>
              </li>
            ))}
          </ul>
          <p className="flex gap-2.5 border-t border-white/[0.07] px-5 py-5 text-base leading-snug text-muted">
            <Icon name="shield" className="mt-0.5 size-5 text-accent" />
            {t("judgeNote")}
          </p>
        </Panel>
      </section>

      {/* 9: final action, WIT contact card */}
      <section className="ml-card mt-20 px-5 pt-7 pb-6">
        <Tag tone="accent">{t("finalTag")}</Tag>
        <h2 className="ml-title mt-3 mb-7">
          <span>{t("finalTitle")}</span>
        </h2>
        <CtaLink href="/questions">{t("cta")}</CtaLink>
        {proof}
      </section>
    </div>
  );
}

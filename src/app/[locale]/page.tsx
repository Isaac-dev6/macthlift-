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
}: {
  scene: PhotoScene;
  name: string;
  score: number;
  tags: string[];
  after: boolean;
}) {
  return (
    <div
      className={`ml-card overflow-hidden rounded-[26px] p-1.5 ${
        after ? "shadow-[0_0_0_1px_rgb(198_255_62/0.5),0_30px_60px_-25px_rgb(0_0_0/0.95)]" : "opacity-90"
      }`}
    >
      <div className="relative overflow-hidden rounded-[20px]">
        <FakePhoto scene={scene} className={`aspect-[3/4] w-full ${after ? "" : "saturate-50"}`} />
        <span
          className={`absolute top-2.5 left-2.5 rounded-full px-2.5 py-1 text-base font-extrabold tabular-nums ${
            after ? "bg-accent text-ink" : "bg-ink/80 text-bad"
          }`}
        >
          {score}
        </span>
        <div className="absolute inset-x-2.5 bottom-2.5">
          <p className="mb-2 text-base font-bold text-white drop-shadow">{name}</p>
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag, i) => (
              <Badge key={tag} tone={after ? (i === 0 ? "keep" : "neutral") : "remove"}>
                {tag}
              </Badge>
            ))}
          </div>
        </div>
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

  const proof: ReactNode = (
    <p className="ml-mono mt-5 text-center leading-relaxed text-muted text-balance">
      {t("proof1")} · {t("proof2")} · {t("proof3")}
    </p>
  );

  const discover = [1, 2, 3, 4] as const;

  return (
    <div className="pb-4">
      {/* 1–3: hero */}
      <section className="relative isolate pt-8 text-center">
        <div aria-hidden className="ml-hero-bg" />
        <h1 className="animate-fade-up text-[2.35rem] leading-[1.02] font-extrabold tracking-[-0.055em] text-balance uppercase">
          {t("title")}
        </h1>
        <p className="ml-lead mx-auto mt-5 max-w-sm text-[1.05rem]">{t("subtitle")}</p>
      </section>

      {/* 4: before / after profile cards */}
      <section aria-label={t("visualTag")} className="relative mt-8">
        <div aria-hidden className="ml-dots absolute -inset-x-5 -inset-y-6 -z-10" />
        <div className="relative h-[19rem]">
          <div aria-hidden className="absolute inset-x-10 top-12 bottom-4 rounded-full bg-accent/10 blur-3xl" />
          <div className="absolute top-9 left-0 w-[49%] -rotate-[5deg]">
            <p className="ml-mono mb-2 text-center text-muted">{t("before")}</p>
            <ProfileCard
              scene="car"
              name={t("profileName")}
              score={analysis.score}
              tags={[t("beforeTag1"), t("beforeTag2")]}
              after={false}
            />
          </div>
          <div className="absolute top-0 right-0 w-[49%] rotate-[4deg]">
            <p className="ml-mono mb-2 text-center text-accent">{t("after")}</p>
            <ProfileCard
              scene="portrait"
              name={t("profileName")}
              score={86}
              tags={[t("afterTag1"), t("afterTag2")]}
              after
            />
          </div>
        </div>
        <p className="ml-mono mt-1 text-center text-muted">{t("fictional")}</p>
      </section>

      {/* 5–6: main action + proof */}
      <section className="mt-8">
        <CtaLink href="/questions">{t("cta")}</CtaLink>
        {proof}
      </section>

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
        <Panel className="pt-7">
          <ScoreGauge score={analysis.score} unit={tr("outOf")} size="md" />
          <p className="mt-1 text-center text-xl font-bold tracking-[-0.03em] text-bad">{analysis.scoreLabel}</p>
          <ul className="mt-6">
            {analysis.freeErrors.map((error, i) => (
              <li key={error.title} className="border-t border-white/[0.07] px-5 py-5">
                <p className="ml-mono text-bad">{tr("errorLabel", { n: `0${i + 1}` })}</p>
                <p className="mt-1.5 text-lg leading-snug font-bold">{error.title}</p>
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
      <section className="ml-card mt-20 rounded-[30px] px-5 pt-8 pb-7 text-center">
        <Tag tone="accent">{t("finalTag")}</Tag>
        <h2 className="ml-title mt-5 mb-7">
          <span>{t("finalTitle")}</span>
        </h2>
        <CtaLink href="/questions">{t("cta")}</CtaLink>
        {proof}
      </section>
    </div>
  );
}

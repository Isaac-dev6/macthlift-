import { getTranslations } from "next-intl/server";
import { FakePhoto, type PhotoScene } from "@/components/FakePhoto";
import { Icon, type IconName } from "@/components/Icon";
import { ScoreGauge } from "@/components/ScoreGauge";
import { Badge, ButtonLink, Card, Eyebrow, SectionTitle } from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";
import { getMockAnalysis } from "@/mock/analysis";

const DISCOVER: { key: "discover1" | "discover2" | "discover3" | "discover4"; icon: IconName }[] = [
  { key: "discover1", icon: "image" },
  { key: "discover2", icon: "order" },
  { key: "discover3", icon: "text" },
  { key: "discover4", icon: "message" },
];

/** Dating-style profile card used in the before/after visual. */
function ProfileCard({
  scene,
  name,
  score,
  tags,
  tone,
  className = "",
}: {
  scene: PhotoScene;
  name: string;
  score: number;
  tags: string[];
  tone: "before" | "after";
  className?: string;
}) {
  const after = tone === "after";
  return (
    <div
      className={`overflow-hidden rounded-[1.6rem] border bg-surface shadow-[0_30px_60px_-25px_rgb(0_0_0/0.95)] ${
        after ? "border-accent/60" : "border-white/10"
      } ${className}`}
    >
      <div className="relative">
        <FakePhoto scene={scene} className={`aspect-[3/4] w-full ${after ? "" : "saturate-50"}`} />
        <span
          className={`absolute top-3 left-3 rounded-full px-2.5 py-1 text-base font-black tabular-nums ${
            after ? "bg-accent text-ink" : "bg-ink/80 text-bad"
          }`}
        >
          {score}
        </span>
        <div className="absolute inset-x-3 bottom-3">
          <p className="mb-2 text-lg font-extrabold text-white drop-shadow">{name}</p>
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

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = await resolveLocale(params);
  const t = await getTranslations("home");
  const tr = await getTranslations("result");
  const analysis = getMockAnalysis(locale);

  const proof = (
    <p className="mt-4 text-center text-base leading-relaxed text-muted text-balance">
      {t("proof1")}
      <span aria-hidden className="px-2 text-accent">·</span>
      {t("proof2")}
      <span aria-hidden className="px-2 text-accent">·</span>
      {t("proof3")}
    </p>
  );

  return (
    <div className="pb-4">
      {/* 1–3: headline */}
      <section className="animate-fade-up pt-3">
        <h1 className="text-[2.6rem] leading-[0.98] font-black tracking-[-0.045em] text-balance">
          {t("title")}
        </h1>
        <p className="mt-5 text-lg leading-snug text-muted">{t("subtitle")}</p>
      </section>

      {/* 4: before / after profile cards */}
      <section aria-label={`${t("before")} / ${t("after")}`} className="relative mt-8 h-[22rem]">
        <div aria-hidden className="absolute inset-x-10 top-10 bottom-0 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute top-8 left-1 w-[49%] -rotate-[5deg]">
          <p className="mb-2 text-center text-sm font-bold tracking-[0.14em] text-muted uppercase">{t("before")}</p>
          <ProfileCard
            scene="car"
            name={t("profileName")}
            score={analysis.score}
            tags={[t("beforeTag1"), t("beforeTag2")]}
            tone="before"
            className="opacity-90"
          />
        </div>
        <div className="absolute top-0 right-1 w-[49%] rotate-[4deg]">
          <p className="mb-2 text-center text-sm font-bold tracking-[0.14em] text-accent uppercase">{t("after")}</p>
          <ProfileCard
            scene="portrait"
            name={t("profileName")}
            score={86}
            tags={[t("afterTag1"), t("afterTag2")]}
            tone="after"
          />
        </div>
        <p className="absolute right-0 -bottom-1 left-0 text-center text-sm text-muted">{t("fictional")}</p>
      </section>

      {/* 5–6: main action + proof */}
      <section className="mt-8">
        <ButtonLink href="/questions" arrow>
          {t("cta")}
        </ButtonLink>
        {proof}
      </section>

      {/* 7: what you'll find out */}
      <section className="mt-16">
        <SectionTitle>{t("discoverTitle")}</SectionTitle>
        <ul className="grid grid-cols-2 gap-3">
          {DISCOVER.map(({ key, icon }) => (
            <li key={key} className="rounded-3xl border border-white/[0.07] bg-surface p-4">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-accent/12 text-accent">
                <Icon name={icon} className="size-6" />
              </span>
              <p className="mt-4 text-lg leading-tight font-extrabold">{t(key)}</p>
              <p className="mt-1.5 text-base leading-snug text-muted">{t(`${key}Text`)}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 8: sample result */}
      <section className="mt-16">
        <SectionTitle>{t("exampleTitle")}</SectionTitle>
        <Card className="pt-6">
          <ScoreGauge score={analysis.score} unit={tr("outOf")} size="md" />
          <p className="mt-1 text-center text-xl font-black text-bad">{analysis.scoreLabel}</p>
          <ul className="mt-6 space-y-3">
            {analysis.freeErrors.map((error, i) => (
              <li key={error.title} className="flex items-start gap-3 rounded-2xl bg-bad/[0.09] p-4">
                <span className="text-base font-black text-bad tabular-nums">0{i + 1}</span>
                <span className="text-lg leading-snug font-bold">{error.title}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 flex gap-2 text-base text-muted">
            <Icon name="shield" className="mt-0.5 size-5 text-accent" />
            {t("judgeNote")}
          </p>
        </Card>
      </section>

      {/* 9: final action */}
      <section className="mt-16 text-center">
        <Eyebrow className="mb-3">MatchLift</Eyebrow>
        <h2 className="mb-6 text-3xl leading-tight font-black tracking-[-0.03em] text-balance">{t("finalTitle")}</h2>
        <ButtonLink href="/questions" arrow>
          {t("cta")}
        </ButtonLink>
        {proof}
      </section>
    </div>
  );
}

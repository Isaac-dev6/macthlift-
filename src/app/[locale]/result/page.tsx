import { getTranslations } from "next-intl/server";
import { DeleteDataButtons } from "@/components/DeleteDataButtons";
import { Icon } from "@/components/Icon";
import { ScoreGauge } from "@/components/ScoreGauge";
import { BottomAction, ButtonLink, Eyebrow, SectionTitle } from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";
import { getMockAnalysis } from "@/mock/analysis";

const LOCKED = ["locked1", "locked2", "locked3", "locked4", "locked5", "locked6"] as const;

function ImpactMeter({ level, label, value }: { level: "high" | "medium"; label: string; value: string }) {
  const filled = level === "high" ? 3 : 2;
  return (
    <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
      <span className="text-base font-semibold text-muted">{label}</span>
      <span className="flex items-center gap-2.5">
        <span className="flex gap-1" aria-hidden>
          {[0, 1, 2].map((i) => (
            <span key={i} className={`h-2.5 w-6 rounded-full ${i < filled ? "bg-bad" : "bg-white/10"}`} />
          ))}
        </span>
        <span className="text-base font-extrabold text-bad">{value}</span>
      </span>
    </div>
  );
}

export default async function ResultPage({ params }: PageProps<"/[locale]/result">) {
  const locale = await resolveLocale(params);
  const t = await getTranslations("result");
  const analysis = getMockAnalysis(locale);

  return (
    <div>
      {/* Score: impossible to miss. */}
      <section className="pt-2 text-center">
        <Eyebrow>{t("title")}</Eyebrow>
        <div className="mt-4">
          <ScoreGauge score={analysis.score} unit={t("outOf")} />
        </div>
        <p className="mt-2 text-3xl leading-tight font-black tracking-[-0.03em] text-bad">{analysis.scoreLabel}</p>
        <p className="mx-auto mt-3 max-w-xs text-xl leading-snug font-semibold text-balance">{analysis.verdict}</p>
        <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3.5 py-1.5 text-base font-semibold text-muted">
          <span aria-hidden className="h-3.5 w-[3px] rounded-full bg-fg" />
          {t("target")}
        </p>
        <p className="mt-3 text-base text-muted">{t("scoreHint")}</p>
      </section>

      {/* The two free errors. */}
      <section className="mt-14">
        <SectionTitle>{t("errorsTitle")}</SectionTitle>
        <div className="space-y-4">
          {analysis.freeErrors.map((error, i) => (
            <article
              key={error.title}
              className="relative overflow-hidden rounded-3xl border border-bad/25 bg-surface p-5"
            >
              <div aria-hidden className="absolute inset-y-0 left-0 w-1 bg-bad" />
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-bad/15 text-bad">
                  <Icon name="alert" className="size-5" />
                </span>
                <span className="text-4xl leading-none font-black tracking-[-0.05em] text-bad/90 tabular-nums">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-4 text-2xl leading-[1.15] font-black tracking-[-0.02em]">{error.title}</h3>
              <p className="mt-3 text-lg leading-snug text-muted">{error.why}</p>
              <ImpactMeter
                level={error.impact}
                label={t("impact")}
                value={error.impact === "high" ? t("impactHigh") : t("impactMedium")}
              />
            </article>
          ))}
        </div>
      </section>

      {/* Locked preview. */}
      <section className="mt-14">
        <SectionTitle>{t("lockedTitle")}</SectionTitle>
        <div className="relative min-h-[26rem] overflow-hidden rounded-3xl border border-white/[0.07] bg-surface">
          {/*
            Blurred preview built from placeholder shapes only.
            Never render real paid content here: blur can be removed in the browser.
          */}
          <div aria-hidden className="pointer-events-none absolute inset-5 space-y-4 blur-[7px] select-none">
            <div className="grid grid-cols-3 gap-2.5">
              {["bg-[#9c7a52]", "bg-[#6f6a5a]", "bg-[#4a4f46]"].map((c, i) => (
                <div key={c} className={`relative aspect-[3/4] rounded-2xl ${c}`}>
                  <span className={`absolute top-2 left-2 h-4 w-10 rounded-full ${i < 2 ? "bg-accent" : "bg-bad"}`} />
                </div>
              ))}
            </div>
            <div className="h-4 w-3/4 rounded-full bg-white/25" />
            <div className="h-4 w-full rounded-full bg-white/20" />
            <div className="h-4 w-2/3 rounded-full bg-white/20" />
            <div className="rounded-2xl bg-white/10 p-4">
              <div className="h-4 w-5/6 rounded-full bg-white/25" />
              <div className="mt-2 h-4 w-1/2 rounded-full bg-white/20" />
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-surface/20 via-surface/80 to-surface" aria-hidden />
          <div className="absolute inset-x-5 top-5 flex justify-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-accent text-ink shadow-[0_10px_40px_-8px_rgb(200_255_46/0.7)]">
              <Icon name="lock" className="size-6" strokeWidth={2.5} />
            </span>
          </div>
          <ul className="absolute inset-x-5 bottom-5 space-y-2.5">
            {LOCKED.map((key) => (
              <li key={key} className="flex items-center gap-3 text-lg leading-tight font-bold">
                <Icon name="lock" className="size-4 text-accent" strokeWidth={2.5} />
                <span>{t(key)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mt-10">
        <DeleteDataButtons />
      </div>

      <BottomAction>
        <ButtonLink href="/unlock">
          {t("unlockCta")}
        </ButtonLink>
      </BottomAction>
    </div>
  );
}

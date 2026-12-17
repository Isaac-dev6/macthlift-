import { getTranslations } from "next-intl/server";
import { DeleteDataButtons } from "@/components/DeleteDataButtons";
import { Icon } from "@/components/Icon";
import { ScoreGauge } from "@/components/ScoreGauge";
import { BottomAction, CtaLink, Panel, SectionHead, Tag } from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";
import { getMockAnalysis } from "@/mock/analysis";

const LOCKED = ["locked1", "locked2", "locked3", "locked4", "locked5", "locked6"] as const;

export default async function ResultPage({ params }: PageProps<"/[locale]/result">) {
  const locale = await resolveLocale(params);
  const t = await getTranslations("result");
  const analysis = getMockAnalysis(locale);

  return (
    <div>
      {/* Score: impossible to miss. */}
      <section className="relative isolate pt-6 text-center">
        <div aria-hidden className="ml-hero-bg" />
        <Tag tone="accent">{t("title")}</Tag>
        <div className="mt-5">
          <ScoreGauge score={analysis.score} unit={t("outOf")} />
        </div>
        <h1 className="ml-title mt-1">
          <span className="!text-bad">{analysis.scoreLabel}.</span>
          <span>{analysis.verdict}</span>
        </h1>
        <p className="ml-pill ml-mono mt-5 text-muted">
          <span aria-hidden className="h-3.5 w-[3px] rounded-full bg-fg" />
          {t("target")}
        </p>
        <p className="ml-lead mt-3">{t("scoreHint")}</p>
      </section>

      {/* The two free errors, WIT "agency" cards. */}
      <section className="mt-16">
        <SectionHead tag={t("errorsTag")} tone="bad" first={t("errorsTitle")} second={t("errorsTitle2")} />
        <div className="space-y-3">
          {analysis.freeErrors.map((error, i) => {
            const high = error.impact === "high";
            return (
              <Panel key={error.title} tone="bad" className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="ml-mono text-bad">{t("errorLabel", { n: `0${i + 1}` })}</p>
                  <p className="ml-mono flex items-center gap-2 text-muted">
                    {t("impact")} ·{" "}
                    <span className="text-bad">{high ? t("impactHigh") : t("impactMedium")}</span>
                  </p>
                </div>
                <h3 className="mt-3 text-[1.45rem] leading-[1.15] font-bold tracking-[-0.035em]">{error.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted">{error.why}</p>
                <div className="mt-5 flex gap-1.5" aria-hidden>
                  {[0, 1, 2].map((k) => (
                    <span key={k} className={`h-1.5 flex-1 rounded-full ${k < (high ? 3 : 2) ? "bg-bad" : "bg-white/10"}`} />
                  ))}
                </div>
              </Panel>
            );
          })}
        </div>
      </section>

      {/* Locked preview. */}
      <section className="mt-16">
        <SectionHead tag={t("lockedTag")} tone="accent" first={t("lockedTitle")} second={t("lockedTitle2")} />
        <Panel className="min-h-[27rem]">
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
          <div className="absolute inset-0 bg-gradient-to-b from-surface/20 via-surface/85 to-surface" aria-hidden />
          <div className="absolute inset-x-5 top-6 flex justify-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-accent text-ink shadow-[0_10px_40px_-8px_rgb(198_255_62/0.7)]">
              <Icon name="lock" className="size-6" strokeWidth={2.5} />
            </span>
          </div>
          <ul className="absolute inset-x-3 bottom-3">
            {LOCKED.map((key, i) => (
              <li
                key={key}
                className={`flex min-h-12 items-center gap-3 px-3 text-base leading-tight font-semibold ${i > 0 ? "border-t border-white/[0.06]" : ""}`}
              >
                <span className="ml-mono w-6 text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1">{t(key)}</span>
                <Icon name="lock" className="size-4 text-muted" />
              </li>
            ))}
          </ul>
        </Panel>
      </section>

      <div className="mt-10">
        <DeleteDataButtons />
      </div>

      <BottomAction>
        <CtaLink href="/unlock" icon={null}>
          {t("unlockCta")}
        </CtaLink>
      </BottomAction>
    </div>
  );
}

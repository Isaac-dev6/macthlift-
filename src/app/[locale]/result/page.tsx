import { getTranslations } from "next-intl/server";
import { DeleteDataButtons } from "@/components/DeleteDataButtons";
import { FakePhoto } from "@/components/FakePhoto";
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
      <section className="relative isolate pt-6">
        <div aria-hidden className="ml-hero-bg" />
        <Tag>{t("title")}</Tag>
        <div className="mt-3">
          <ScoreGauge score={analysis.score} unit={t("outOf")} />
        </div>
        <h1 className="mt-6">
          <span className="flex items-center gap-2 text-xl font-bold tracking-[-0.02em] text-bad">
            <Icon name="alert" className="size-5 shrink-0" strokeWidth={2.5} />
            {analysis.scoreLabel}.
          </span>
          <span className="mt-2 block text-[1.85rem] leading-[1.05] font-extrabold tracking-[-0.045em] text-balance">
            {analysis.verdict}
          </span>
        </h1>
        <p className="mt-5 flex items-center gap-2.5 text-base font-medium text-muted">
          <span aria-hidden className="h-4 w-[3px] rounded-full bg-fg" />
          {t("target")}
        </p>
        <p className="ml-lead mt-2">{t("scoreHint")}</p>
      </section>

      {/* The two free errors, WIT "agency" cards. */}
      <section className="mt-16">
        <SectionHead tag={t("errorsTag")} tone="bad" first={t("errorsTitle")} second={t("errorsTitle2")} />
        <div className="space-y-3">
          {analysis.freeErrors.map((error, i) => {
            const high = error.impact === "high";
            return (
              <Panel key={error.title} tone="bad" className="p-4">
                <div className="flex items-center gap-4">
                  <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-surface-2">
                    {error.scene ? (
                      <div className="relative size-full">
                        <FakePhoto scene={error.scene} className="size-full" />
                        <span aria-hidden className="absolute inset-0 bg-[linear-gradient(135deg,transparent_55%,var(--color-bad)_55%)]" />
                      </div>
                    ) : (
                      <Icon name="text" className="size-7 text-fg" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="ml-mono text-bad">{t("errorLabel", { n: `0${i + 1}` })}</p>
                    <h3 className="mt-1 text-[1.2rem] leading-[1.15] font-bold tracking-[-0.03em]">{error.title}</h3>
                  </div>
                  <span className="ml-alert" aria-hidden>
                    <Icon name="bang" className="size-4" strokeWidth={3.5} />
                  </span>
                </div>
                <p className="mt-4 text-base leading-relaxed text-muted">{error.why}</p>
                <div className="mt-4 flex items-center gap-3">
                  <p className="ml-mono shrink-0 text-muted">
                    {t("impact")} · <span className="text-bad">{high ? t("impactHigh") : t("impactMedium")}</span>
                  </p>
                  <div className="flex flex-1 gap-1.5" aria-hidden>
                    {[0, 1, 2].map((k) => (
                      <span key={k} className={`h-1.5 flex-1 rounded-full ${k < (high ? 3 : 2) ? "bg-bad" : "bg-white/10"}`} />
                    ))}
                  </div>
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
            <span className="flex size-16 items-center justify-center rounded-full border-2 border-accent/70 bg-ink/60 text-accent">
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
        <CtaLink href="/unlock">{t("unlockCta")}</CtaLink>
      </BottomAction>
    </div>
  );
}

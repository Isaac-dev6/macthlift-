import { getTranslations } from "next-intl/server";
import { Photo } from "@/components/Photo";
import { TrackStep } from "@/components/TrackStep";
import { BottomAction, CtaLink, Label, Note, Screen } from "@/components/ui";
import { resolveLocale } from "@/i18n/locale-param";

const STATS = [1, 2, 3] as const;
const STEPS = [1, 2, 3] as const;

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  await resolveLocale(params);
  const t = await getTranslations("home");

  return (
    <Screen className="ml-grain">
      <TrackStep step="visit" />
      {/* One strong visual: a profile that matches (made-up example). */}
      <figure className="relative -mx-5 -mt-2 overflow-hidden rounded-b-[24px]" aria-label={t("heroAlt")}>
        <Photo scene="portrait" hero priority className="aspect-[5/4] w-full" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink/90 to-transparent" />
        <figcaption className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-3">
          <span className="text-xl font-bold">{t("heroName")}</span>
          <span className="ml-pill !bg-accent text-ink">{t("heroScore")}</span>
        </figcaption>
      </figure>

      <section className="pt-6">
        <Label className="mb-3">{t("label")}</Label>
        <h1 className="ml-h1 ml-halo">{t("title")}</h1>
        <p className="ml-body mt-3">{t("subtitle")}</p>

        {/* Proof in figures: one band, big numbers separated by hairlines. */}
        <ul className="ml-card mt-6 grid grid-cols-3 divide-x divide-white/[0.07] py-4">
          {STATS.map((n) => (
            <li key={n} className="flex flex-col px-3">
              <span className={`ml-num text-[1.5rem] tracking-[-0.03em] ${n === 1 ? "text-accent" : ""}`}>
                {t(`stat${n}Value`)}
              </span>
              <span className="mt-1.5 text-[0.6875rem] leading-snug text-muted">{t(`stat${n}Text`)}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* The journey in 3 numbered steps, giant ghost numbers behind. */}
      <section className="mt-8">
        <Label className="mb-1.5">{t("stepsLabel")}</Label>
        <h2 className="ml-h2">{t("stepsTitle")}</h2>
        <ol className="mt-4 space-y-3">
          {STEPS.map((n) => (
            <li key={n} className="ml-card relative overflow-hidden p-4">
              <span aria-hidden className="ml-ghost absolute -top-1 right-3">
                {String(n).padStart(2, "0")}
              </span>
              <span className="flex size-7 items-center justify-center rounded-full border border-accent/40 text-[0.6875rem] font-bold text-accent tabular-nums">
                {String(n).padStart(2, "0")}
              </span>
              <h3 className="ml-h2 relative mt-2">{t(`step${n}`)}</h3>
              <p className="ml-body relative mt-1 max-w-[16rem]">{t(`step${n}Text`)}</p>
            </li>
          ))}
        </ol>
        <div className="mt-5 space-y-2.5">
          <Note icon="shield">{t("judgeNote")}</Note>
          <Note icon="trash">{t("privacyNote")}</Note>
        </div>
      </section>

      {/* Last in the page so it stays fixed at the bottom of the screen all the way down. */}
      <BottomAction className="!mt-8">
        <CtaLink href="/questions">{t("cta")}</CtaLink>
      </BottomAction>
    </Screen>
  );
}

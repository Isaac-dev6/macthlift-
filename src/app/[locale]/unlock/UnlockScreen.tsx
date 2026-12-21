import { getTranslations } from "next-intl/server";
import { BackLink } from "@/components/BackLink";
import {
  CheckDot,
  Label,
  Note,
  Screen,
  ScreenHead,
  StatCard,
} from "@/components/ui";
import { productConfig } from "@/config/product";
import type { Locale } from "@/i18n/routing";
import { getMockAnalysis } from "@/mock/analysis";
import { UnlockForm } from "./UnlockForm";

const INCLUDES = [
  "include1",
  "include2",
  "include3",
  "include4",
  "include5",
  "include6",
] as const;

/** What the full diagnosis contains, then the e-mail form (demo payment). */
export async function UnlockScreen({
  locale,
  backHref,
}: {
  locale: Locale;
  backHref: string;
}) {
  const t = await getTranslations("unlock");
  const a = getMockAnalysis(locale);
  const price = productConfig.unlockPriceLabel?.[locale];
  const stats = [
    {
      label: t("statPhotos"),
      value: a.photos.filter((p) => p.verdict !== "add").length,
    },
    { label: t("statBios"), value: a.bios.length },
    { label: t("statOpeners"), value: a.openers.length },
    { label: t("statPlan"), value: 7 },
  ];

  return (
    <Screen className="pt-1">
      <BackLink href={backHref} className="mb-6" />
      <ScreenHead label={t("label")} title={t("title")} />

      <section className="mt-6">
        <Label className="mb-3">{t("statsLabel")}</Label>
        <ul className="grid grid-cols-2 gap-3">
          {stats.map((s) => (
            <li key={s.label}>
              <StatCard label={s.label} value={s.value} />
            </li>
          ))}
        </ul>
        <ul className="ml-card mt-3 px-5 py-1">
          {INCLUDES.map((key, i) => (
            <li
              key={key}
              className={`flex min-h-12 items-center gap-3 text-[0.9375rem] ${i > 0 ? "border-t border-line" : ""}`}
            >
              <CheckDot />
              {t(key)}
            </li>
          ))}
        </ul>
        {/* Only shown once a price is set in src/config/product.ts. */}
        {price ? <p className="ml-num mt-4 text-[2.5rem]">{price}</p> : null}
        <p className="ml-body mt-4">{t("guarantee")}</p>
        {productConfig.demoMode ? (
          <Note icon="bolt" className="mt-3">
            {t("demoNote")}
          </Note>
        ) : null}
      </section>

      <div className="mt-6">
        <UnlockForm />
      </div>
    </Screen>
  );
}

import { getTranslations } from "next-intl/server";
import { BackLink } from "@/components/BackLink";
import { Card, Note, PageTitle } from "@/components/ui";
import { productConfig } from "@/config/product";
import { resolveLocale } from "@/i18n/locale-param";
import { UnlockForm } from "./UnlockForm";

const INCLUDES = ["locked1", "locked2", "locked3", "locked4", "locked5", "locked6"] as const;

export default async function UnlockPage({ params }: PageProps<"/[locale]/unlock">) {
  const locale = await resolveLocale(params);
  const t = await getTranslations("unlock");
  const tr = await getTranslations("result");
  const price = productConfig.unlockPriceLabel?.[locale];

  return (
    <div className="space-y-6">
      <BackLink href="/result" />
      <PageTitle title={t("title")} subtitle={t("subtitle")} />

      <Card>
        <h2 className="mb-4 text-lg font-bold">{t("includesTitle")}</h2>
        <ul className="space-y-3 text-lg">
          {INCLUDES.map((key) => (
            <li key={key} className="flex gap-3">
              <span aria-hidden className="text-accent">✓</span>
              <span>{tr(key)}</span>
            </li>
          ))}
        </ul>
        {/* Only shown once a price is set in src/config/product.ts. */}
        {price ? <p className="mt-5 text-3xl font-extrabold">{price}</p> : null}
      </Card>

      {productConfig.demoMode ? <Note>{t("demoNote")}</Note> : null}

      <UnlockForm />
    </div>
  );
}

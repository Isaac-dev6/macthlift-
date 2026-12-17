import { getTranslations } from "next-intl/server";
import { BackLink } from "@/components/BackLink";
import { Icon } from "@/components/Icon";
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
      <div>
        <BackLink href="/result" />
        <PageTitle title={t("title")} subtitle={t("subtitle")} />
      </div>

      <Card className="border-accent/30">
        <h2 className="mb-4 text-sm font-bold tracking-[0.14em] text-accent uppercase">{t("includesTitle")}</h2>
        <ul className="space-y-3.5">
          {INCLUDES.map((key) => (
            <li key={key} className="flex items-center gap-3 text-lg leading-tight font-bold">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-ink">
                <Icon name="check" className="size-4" strokeWidth={3} />
              </span>
              <span>{tr(key)}</span>
            </li>
          ))}
        </ul>
        {/* Only shown once a price is set in src/config/product.ts. */}
        {price ? <p className="mt-5 text-4xl font-black tracking-tight">{price}</p> : null}
      </Card>

      {productConfig.demoMode ? <Note icon="bolt">{t("demoNote")}</Note> : null}

      <UnlockForm />
    </div>
  );
}

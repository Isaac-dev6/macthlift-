import { getTranslations } from "next-intl/server";
import { BackLink } from "@/components/BackLink";
import { Icon } from "@/components/Icon";
import { Note, Panel, SectionHead } from "@/components/ui";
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
    <div className="space-y-6 pt-2">
      <div>
        <BackLink href="/result" />
        <SectionHead tag={t("tag")} tone="accent" first={t("title")} second={t("title2")} as="h1" className="!mb-0" />
      </div>

      <Panel className="p-2">
        <p className="ml-mono px-4 pt-4 pb-2 text-accent">{t("includesTitle")}</p>
        <ul>
          {INCLUDES.map((key, i) => (
            <li
              key={key}
              className={`flex min-h-14 items-center gap-3 px-4 text-base leading-tight font-semibold ${i > 0 ? "border-t border-white/[0.06]" : ""}`}
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-ink">
                <Icon name="check" className="size-4" strokeWidth={3} />
              </span>
              <span>{tr(key)}</span>
            </li>
          ))}
        </ul>
        {/* Only shown once a price is set in src/config/product.ts. */}
        {price ? <p className="px-4 pt-2 pb-4 text-4xl font-extrabold tracking-tight">{price}</p> : null}
      </Panel>

      {productConfig.demoMode ? <Note icon="bolt">{t("demoNote")}</Note> : null}

      <UnlockForm />
    </div>
  );
}

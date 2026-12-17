"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { CtaLayers, ctaClass, CtaLink, SectionHead } from "@/components/ui";

export default function ErrorPage({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const t = useTranslations("errors");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="space-y-3 pt-10 pb-6">
      <SectionHead tag="Oups" tone="bad" first={t("errorTitle")} lead={t("errorText")} as="h1" />
      <button type="button" onClick={() => retry()} className={ctaClass()}>
        <CtaLayers />
        {t("retry")}
      </button>
      <CtaLink href="/" variant="light" icon={null}>
        {t("home")}
      </CtaLink>
    </div>
  );
}

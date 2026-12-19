"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { Screen, ScreenHead, SecondaryLink } from "@/components/ui";

export default function ErrorPage({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const t = useTranslations("errors");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Screen className="space-y-6 pt-10 pb-6">
      <ScreenHead title={t("errorTitle")} lead={t("errorText")} />
      <button type="button" onClick={() => retry()} className="ml-cta">
        {t("retry")}
      </button>
      <div className="text-center">
        <SecondaryLink href="/">{t("home")}</SecondaryLink>
      </div>
    </Screen>
  );
}

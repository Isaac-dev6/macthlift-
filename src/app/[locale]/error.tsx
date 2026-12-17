"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { ButtonLink, buttonStyles, PageTitle } from "@/components/ui";

export default function ErrorPage({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const t = useTranslations("errors");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="space-y-3 pt-10 pb-6">
      <PageTitle title={t("errorTitle")} subtitle={t("errorText")} />
      <button type="button" onClick={() => retry()} className={buttonStyles.primary}>
        {t("retry")}
      </button>
      <ButtonLink href="/" variant="secondary">
        {t("home")}
      </ButtonLink>
    </div>
  );
}

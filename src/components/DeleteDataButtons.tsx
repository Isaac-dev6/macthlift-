"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { buttonStyles } from "./ui";

/** Step 1: buttons only. Real deletion is wired in step 8. */
export function DeleteDataButtons() {
  const t = useTranslations("deleteData");
  const [message, setMessage] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      <button type="button" className={buttonStyles.secondary} onClick={() => setMessage(t("demoDone"))}>
        {t("photos")}
      </button>
      <button type="button" className={buttonStyles.ghost} onClick={() => setMessage(t("demoDone"))}>
        {t("all")}
      </button>
      {message ? (
        <p role="status" className="text-center text-base text-muted">
          {message}
        </p>
      ) : null}
    </div>
  );
}

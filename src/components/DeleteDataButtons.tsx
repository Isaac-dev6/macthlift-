"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Icon } from "./Icon";

/** Discreet delete links. Step 1: buttons only. Real deletion is wired in step 8. */
export function DeleteDataButtons() {
  const t = useTranslations("deleteData");
  const [message, setMessage] = useState<string | null>(null);
  const link =
    "inline-flex min-h-11 items-center gap-2 text-base font-semibold text-muted underline-offset-4 hover:text-bad hover:underline";

  return (
    <div className="flex flex-col items-center gap-0.5 pt-2">
      <button type="button" className={link} onClick={() => setMessage(t("demoDone"))}>
        <Icon name="trash" className="size-4" />
        {t("photos")}
      </button>
      <button type="button" className={link} onClick={() => setMessage(t("demoDone"))}>
        <Icon name="trash" className="size-4" />
        {t("all")}
      </button>
      {message ? (
        <p role="status" className="mt-2 text-center text-base text-muted">
          {message}
        </p>
      ) : null}
    </div>
  );
}

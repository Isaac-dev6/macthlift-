"use client";

import { useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import {
  deleteAnalysisAction,
  deletePhotosAction,
} from "@/app/[locale]/r/[secret]/actions";
import { useRouter } from "@/i18n/navigation";
import { Icon } from "./Icon";

/**
 * Discreet delete links. With a secret (a real result), they delete for real and right away.
 * Without one (the demo), there is nothing stored, so they only say so.
 */
export function DeleteDataButtons({ secret }: { secret?: string }) {
  const t = useTranslations("deleteData");
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const link =
    "inline-flex min-h-12 items-center gap-2 text-[0.8125rem] font-semibold text-label underline-offset-4 hover:text-fg hover:underline disabled:opacity-50";

  function deletePhotos() {
    if (!secret) return setMessage(t("demoDone"));
    startTransition(async () => {
      const { ok } = await deletePhotosAction(secret);
      setMessage(ok ? t("donePhotos") : t("error"));
      if (ok) router.refresh();
    });
  }

  function deleteAll() {
    if (!secret) return setMessage(t("demoDone"));
    if (!window.confirm(t("confirmAll"))) return;
    startTransition(async () => {
      const { ok } = await deleteAnalysisAction(secret);
      setMessage(ok ? t("doneAll") : t("error"));
    });
  }

  return (
    <div className="flex flex-col items-center gap-0.5 pt-2">
      <button
        type="button"
        className={link}
        onClick={deletePhotos}
        disabled={pending}
      >
        <Icon name="trash" className="size-4" />
        {t("photos")}
      </button>
      <button
        type="button"
        className={link}
        onClick={deleteAll}
        disabled={pending}
      >
        <Icon name="trash" className="size-4" />
        {t("all")}
      </button>
      {message ? (
        <p
          role="status"
          className="mt-1 text-center text-[0.8125rem] text-muted"
        >
          {message}
        </p>
      ) : null}
    </div>
  );
}

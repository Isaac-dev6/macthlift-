"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { BottomAction, buttonStyles, Note } from "@/components/ui";
import { productConfig } from "@/config/product";
import { useRouter } from "@/i18n/navigation";

type Preview = { id: string; url: string };

export function UploadForm() {
  const t = useTranslations("upload");
  const router = useRouter();
  const max = productConfig.upload.maxImages;
  const [previews, setPreviews] = useState<Preview[]>([]);
  const [consent, setConsent] = useState(false);
  const urls = useRef<string[]>([]);

  // Free the local preview URLs when leaving the page.
  useEffect(() => {
    const created = urls.current;
    return () => created.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  function addFiles(files: FileList | null) {
    if (!files) return;
    const room = max - previews.length;
    // Step 1: local previews only. Nothing leaves the phone.
    const next = Array.from(files)
      .slice(0, room)
      .map((file) => {
        const url = URL.createObjectURL(file);
        urls.current.push(url);
        return { id: `${file.name}-${file.lastModified}-${Math.random()}`, url };
      });
    setPreviews((prev) => [...prev, ...next]);
  }

  function remove(id: string) {
    setPreviews((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.url);
      return prev.filter((p) => p.id !== id);
    });
  }

  return (
    <>
      <div className="space-y-6">
        <div className="rounded-3xl border border-line bg-surface p-5">
          <h2 className="mb-3 text-lg font-bold">{t("guideTitle")}</h2>
          <ul className="space-y-2 text-lg text-muted">
            <li>• {t("guide1")}</li>
            <li>• {t("guide2")}</li>
            <li>• {t("guide3", { max })}</li>
          </ul>
        </div>

        <label className={`${buttonStyles.secondary} cursor-pointer ${previews.length >= max ? "pointer-events-none opacity-40" : ""}`}>
          <span aria-hidden>＋</span> {t("pick")}
          <input
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            disabled={previews.length >= max}
            onChange={(e) => {
              addFiles(e.target.files);
              e.target.value = "";
            }}
          />
        </label>

        <p className="text-center text-base text-muted" aria-live="polite">
          {t("count", { count: previews.length, max })}
        </p>

        {previews.length > 0 ? (
          <ul className="grid grid-cols-3 gap-3">
            {previews.map((preview, i) => (
              <li key={preview.id} className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-line bg-surface-2">
                {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview, nothing to optimise */}
                <img src={preview.url} alt="" className="size-full object-cover" />
                <span className="absolute top-2 left-2 rounded-full bg-ink/80 px-2 text-sm font-bold">{i + 1}</span>
                <button
                  type="button"
                  onClick={() => remove(preview.id)}
                  aria-label={t("remove", { index: i + 1 })}
                  className="absolute top-1 right-1 flex size-11 items-center justify-center rounded-full bg-ink/80 text-xl"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        ) : null}

        <Note>{t("demoNote")}</Note>

        <label className="flex cursor-pointer items-start gap-4 rounded-2xl border border-line bg-surface p-4 text-lg">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 size-6 shrink-0 accent-[var(--color-accent)]"
          />
          <span>{t("consent")}</span>
        </label>
      </div>

      <BottomAction>
        <button
          type="button"
          disabled={!consent}
          onClick={() => router.push("/analyzing")}
          className={buttonStyles.primary}
        >
          {previews.length > 0 ? t("submit") : t("submitDemo")}
        </button>
        {!consent ? <p className="mt-2 text-center text-base text-muted">{t("consentRequired")}</p> : null}
      </BottomAction>
    </>
  );
}

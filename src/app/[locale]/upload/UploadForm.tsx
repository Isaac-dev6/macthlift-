"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { BottomAction, CtaLayers, ctaClass, Note } from "@/components/ui";
import { productConfig } from "@/config/product";
import { Icon, type IconName } from "@/components/Icon";
import { useRouter } from "@/i18n/navigation";

const GUIDE: { key: "guide1" | "guide2" | "guide3"; icon: IconName }[] = [
  { key: "guide1", icon: "phone" },
  { key: "guide2", icon: "image" },
  { key: "guide3", icon: "text" },
];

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

  const full = previews.length >= max;

  return (
    <>
      <div className="space-y-6">
        <label
          className={`ml-panel flex min-h-64 cursor-pointer flex-col items-center justify-center px-6 py-9 text-center transition active:scale-[0.99] ${
            full ? "pointer-events-none opacity-40" : ""
          }`}
        >
          <span className="flex size-16 items-center justify-center rounded-full bg-accent text-ink shadow-[0_10px_40px_-8px_rgb(200_255_46/0.6)]">
            <Icon name="plus" className="size-8" strokeWidth={2.75} />
          </span>
          <span className="mt-5 text-2xl font-bold tracking-[-0.04em]">{t("dropTitle")}</span>
          <span className="mt-1.5 text-base text-muted">{t("dropText")}</span>
          <span className="ml-pill ml-mono mt-5 text-fg" aria-live="polite">
            {t("count", { count: previews.length, max })}
          </span>
          <input
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            disabled={full}
            onChange={(e) => {
              addFiles(e.target.files);
              e.target.value = "";
            }}
          />
        </label>

        {previews.length > 0 ? (
          <ul className="preview-grid grid grid-cols-3 gap-2.5">
            {previews.map((preview, i) => (
              <li
                key={preview.id}
                className="relative aspect-[3/4] overflow-hidden rounded-[20px] border border-white/10 bg-surface-2 shadow-[0_12px_30px_-15px_rgb(0_0_0/0.9)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview, nothing to optimise */}
                <img src={preview.url} alt="" className="size-full object-cover" />
                <span className="absolute bottom-2 left-2 flex size-7 items-center justify-center rounded-full bg-accent text-sm font-extrabold text-ink">
                  {i + 1}
                </span>
                <button
                  type="button"
                  onClick={() => remove(preview.id)}
                  aria-label={t("remove", { index: i + 1 })}
                  className="absolute top-1 right-1 flex size-11 items-center justify-center"
                >
                  <span className="flex size-7 items-center justify-center rounded-full bg-ink/85 text-fg">
                    <Icon name="x" className="size-4" strokeWidth={2.75} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : null}

        <p className="ml-mono -mb-3 text-muted">{t("guideTitle")}</p>
        <ul className="grid grid-cols-3 gap-2.5" aria-label={t("guideTitle")}>
          {GUIDE.map(({ key, icon }) => (
            <li key={key} className="ml-card rounded-[22px] px-3 py-4">
              <Icon name={icon} className="size-6 text-accent" />
              <p className="mt-3 text-base leading-tight font-bold tracking-[-0.02em]">{t(key)}</p>
              <p className="mt-1 text-sm leading-snug text-muted">{t(`${key}Text`)}</p>
            </li>
          ))}
        </ul>

        <Note>{t("privacy")}</Note>
        {productConfig.demoMode ? <Note icon="phone">{t("demoNote")}</Note> : null}

        <label className="ml-card flex cursor-pointer items-start gap-4 rounded-3xl p-4 text-base leading-snug font-medium">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 size-6 shrink-0 accent-[var(--color-accent)]"
          />
          <span>{t("consent")}</span>
        </label>
      </div>

      <BottomAction>
        <button
          type="button"
          disabled={!consent}
          onClick={() => router.push("/analyzing")}
          className={ctaClass()}
        >
          <CtaLayers />
          <span data-label>{previews.length > 0 ? t("submit") : t("submitDemo")}</span>
        </button>
        {!consent ? <p className="mt-2 text-center text-base text-muted">{t("consentRequired")}</p> : null}
      </BottomAction>
    </>
  );
}

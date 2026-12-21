"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { BottomAction, Label, Note } from "@/components/ui";
import { productConfig } from "@/config/product";
import { ANSWERS_KEY } from "@/config/questions";
import { useRouter } from "@/i18n/navigation";

type Preview = { id: string; url: string; file: File };
type UploadError =
  | "needPhoto"
  | "errorTooBig"
  | "errorTooMany"
  | "errorUnsupported"
  | "errorServer";

const ERRORS: Record<string, UploadError> = {
  noPhotos: "needPhoto",
  tooBig: "errorTooBig",
  tooMany: "errorTooMany",
  unsupported: "errorUnsupported",
};

/**
 * Photo picker and consent. With storage on (stored=true), the photos, the answers and the
 * consent are sent to the server, which cleans and stores them and returns the secret link.
 * Without storage (demo), nothing leaves the phone.
 */
export function UploadForm({ stored }: { stored: boolean }) {
  const t = useTranslations("upload");
  const locale = useLocale();
  const router = useRouter();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<UploadError | null>(null);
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
    setError(null);
    // Local previews; the files are only sent when the analysis starts.
    const next = Array.from(files)
      .slice(0, room)
      .map((file) => {
        const url = URL.createObjectURL(file);
        urls.current.push(url);
        return {
          id: `${file.name}-${file.lastModified}-${Math.random()}`,
          url,
          file,
        };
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

  async function submit() {
    if (!stored) return router.push("/analyzing");
    if (previews.length === 0) return setError("needPhoto");
    setSending(true);
    setError(null);
    const form = new FormData();
    form.set("locale", locale);
    form.set("consent", consent ? "yes" : "no");
    let answers = "{}";
    try {
      answers = sessionStorage.getItem(ANSWERS_KEY) ?? "{}";
    } catch {
      // No session storage: send without answers.
    }
    form.set("answers", answers);
    previews.forEach((p) => form.append("photos", p.file, p.file.name));
    try {
      const res = await fetch("/api/analyses", { method: "POST", body: form });
      const body = (await res.json().catch(() => ({}))) as {
        secret?: string;
        error?: string;
      };
      if (!res.ok || !body.secret) {
        setError(ERRORS[body.error ?? ""] ?? "errorServer");
        setSending(false);
        return;
      }
      try {
        sessionStorage.removeItem(ANSWERS_KEY);
      } catch {
        // Nothing to clean.
      }
      // The secret goes in the path, never in a query parameter.
      router.replace(`/r/${body.secret}/analyzing`);
    } catch {
      setError("errorServer");
      setSending(false);
    }
  }

  return (
    <>
      <div className="mt-6 mb-10 space-y-5">
        <label
          className={`flex min-h-52 cursor-pointer flex-col items-center justify-center rounded-[24px] border-[1.5px] border-dashed border-[#3a3d45] bg-surface px-6 py-8 text-center transition active:scale-[0.99] ${
            full ? "pointer-events-none opacity-40" : ""
          }`}
        >
          <span className="flex size-14 items-center justify-center rounded-full bg-surface-2 text-fg">
            <Icon name="camera" className="size-7" strokeWidth={1.5} />
          </span>
          <span className="ml-h2 mt-4">{t("dropTitle")}</span>
          <span className="ml-body mt-1">{t("dropText")}</span>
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

        <div>
          <Label as="p" className="mb-2.5">
            <span aria-live="polite" data-count>
              {t("count", { count: previews.length, max })}
            </span>
          </Label>
          {previews.length > 0 ? (
            <ul className="preview-grid grid grid-cols-3 gap-2">
              {previews.map((preview, i) => (
                <li
                  key={preview.id}
                  className="relative aspect-square overflow-hidden rounded-2xl bg-surface-2"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview, nothing to optimise */}
                  <img
                    src={preview.url}
                    alt=""
                    className="size-full object-cover"
                  />
                  <span className="ml-pill absolute bottom-1.5 left-1.5 !bg-ink/80">
                    {i + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => remove(preview.id)}
                    aria-label={t("remove", { index: i + 1 })}
                    className="absolute top-0 right-0 flex size-12 items-center justify-center"
                  >
                    <span className="flex size-7 items-center justify-center rounded-full bg-ink/80 text-fg">
                      <Icon name="x" className="size-4" strokeWidth={2.25} />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="ml-card-2 flex items-center gap-3 px-4 py-3.5">
          <Icon name="phone" className="size-5 text-accent" strokeWidth={1.5} />
          <div>
            <Label>{t("tipLabel")}</Label>
            <p className="mt-0.5 text-[0.875rem] leading-snug">{t("tip")}</p>
          </div>
        </div>

        <label className="ml-card flex min-h-14 cursor-pointer items-start gap-3.5 p-4 text-[0.9375rem] leading-snug">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="ml-check"
          />
          <span>{t("consent")}</span>
        </label>

        <div className="space-y-2.5">
          <Note icon="shield">{t("privacy")}</Note>
          {stored ? (
            <Note icon="phone">{t("storedNote")}</Note>
          ) : productConfig.demoMode ? (
            <Note icon="phone">{t("demoNote")}</Note>
          ) : null}
        </div>
      </div>

      <BottomAction>
        <button
          type="button"
          disabled={!consent || sending}
          onClick={submit}
          className="ml-cta"
          aria-busy={sending}
        >
          <span data-label>
            {sending
              ? t("sending")
              : previews.length > 0 || stored
                ? t("submit")
                : t("submitDemo")}
          </span>
          {sending ? null : (
            <Icon name="arrowRight" className="size-5" strokeWidth={2.25} />
          )}
        </button>
        {error ? (
          <p
            role="alert"
            className="mt-2 text-center text-[0.8125rem] text-bad"
          >
            {t(error)}
          </p>
        ) : !consent ? (
          <p className="mt-2 text-center text-[0.8125rem] text-muted">
            {t("consentRequired")}
          </p>
        ) : null}
      </BottomAction>
    </>
  );
}

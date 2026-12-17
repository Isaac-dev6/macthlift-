"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Icon } from "./Icon";

export function CopyButton({ text }: { text: string }) {
  const t = useTranslations("report");
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard can be blocked (e.g. non-HTTPS on a phone); the text stays selectable.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      data-copy={text}
      className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 text-base font-bold transition active:scale-95 ${
        copied ? "bg-accent text-ink" : "bg-white/[0.08] text-fg hover:bg-white/[0.12]"
      }`}
    >
      <Icon name={copied ? "check" : "copy"} className="size-4" strokeWidth={2.5} />
      <span data-label>{copied ? t("copied") : t("copy")}</span>
    </button>
  );
}

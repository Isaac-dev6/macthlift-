"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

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
      className="min-h-11 shrink-0 rounded-xl border border-line px-4 text-base font-semibold text-fg hover:bg-surface-2"
    >
      {copied ? `✓ ${t("copied")}` : t("copy")}
    </button>
  );
}

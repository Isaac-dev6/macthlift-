"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { useRouter } from "@/i18n/navigation";

const STEPS = ["step1", "step2", "step3", "step4", "step5"] as const;
const STEP_MS = 900;

/** Step 1: fake progress, then the free result. Step 4 will poll the real status. */
export function AnalyzingSteps() {
  const t = useTranslations("analyzing");
  const router = useRouter();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (current >= STEPS.length) {
      const done = setTimeout(() => router.replace("/result"), 500);
      return () => clearTimeout(done);
    }
    const timer = setTimeout(() => setCurrent((c) => c + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [current, router]);

  return (
    <ol className="space-y-3" aria-live="polite">
      {STEPS.map((key, i) => {
        const state = i < current ? "done" : i === current ? "active" : "todo";
        return (
          <li
            key={key}
            className={`flex min-h-16 items-center gap-4 rounded-2xl border px-5 text-lg ${
              state === "active" ? "border-accent bg-accent/10" : "border-line bg-surface"
            } ${state === "todo" ? "text-muted" : "text-fg"}`}
          >
            <span aria-hidden className="flex size-7 shrink-0 items-center justify-center">
              {state === "done" ? (
                <span className="text-good">✓</span>
              ) : state === "active" ? (
                <span className="size-6 animate-spin rounded-full border-[3px] border-accent border-t-transparent" />
              ) : (
                <span className="size-3 rounded-full bg-line" />
              )}
            </span>
            <span>
              {t(key)}
              {state === "done" ? <span className="sr-only"> : {t("done")}</span> : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

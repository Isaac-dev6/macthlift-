"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { useRouter } from "@/i18n/navigation";

const STEPS = ["step1", "step2", "step3", "step4"] as const;
const STEP_MS = 900;
const BOX = 200;
const STROKE = 10;
const R = (BOX - STROKE) / 2;

/**
 * Fake progress for now, then the free result (`to`: the demo /result, or the real /r/<secret>).
 * The real-analysis step will poll the real status.
 */
export function AnalyzingSteps({ to = "/result" }: { to?: string }) {
  const t = useTranslations("analyzing");
  const router = useRouter();
  const [current, setCurrent] = useState(0);
  const percent = Math.min(100, Math.round((current / STEPS.length) * 100));

  useEffect(() => {
    if (current >= STEPS.length) {
      const done = setTimeout(() => router.replace(to), 500);
      return () => clearTimeout(done);
    }
    const timer = setTimeout(() => setCurrent((c) => c + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [current, router, to]);

  return (
    <div>
      {/* Empty score ring that fills step by step. */}
      <div className="relative mx-auto mt-8 size-[12.5rem]">
        <svg
          viewBox={`0 0 ${BOX} ${BOX}`}
          className="size-full -rotate-90"
          aria-hidden
        >
          <circle
            cx={BOX / 2}
            cy={BOX / 2}
            r={R}
            fill="none"
            stroke="var(--color-surface-2)"
            strokeWidth={STROKE}
          />
          <circle
            cx={BOX / 2}
            cy={BOX / 2}
            r={R}
            pathLength={100}
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray="100 100"
            strokeDashoffset={100 - Math.max(percent, 3)}
            className="transition-[stroke-dashoffset] duration-700 ease-out"
          />
        </svg>
        <div
          className="absolute inset-0 flex items-center justify-center"
          aria-hidden
        >
          <span className="ml-num text-[3.5rem]">{percent}</span>
          <span className="ml-1 pt-4 text-base font-semibold text-muted">
            %
          </span>
        </div>
      </div>

      <ol className="ml-card mt-8 px-5" aria-live="polite">
        {STEPS.map((key, i) => {
          const state =
            i < current ? "done" : i === current ? "active" : "todo";
          return (
            <li
              key={key}
              className={`flex min-h-14 items-center gap-3.5 ${i > 0 ? "border-t border-line" : ""}`}
            >
              <span
                aria-hidden
                className={`flex size-6 shrink-0 items-center justify-center rounded-full ${
                  state === "done"
                    ? "bg-accent text-ink"
                    : "border-[1.5px] border-[#4b5060]"
                }`}
              >
                {state === "done" ? (
                  <Icon name="check" className="size-3.5" strokeWidth={3} />
                ) : state === "active" ? (
                  <span className="size-3.5 animate-spin rounded-full border-2 border-accent border-t-transparent" />
                ) : null}
              </span>
              <span
                className={`text-[0.9375rem] font-semibold ${state === "todo" ? "text-label" : ""}`}
              >
                {t(key)}
                {state === "done" ? (
                  <span className="sr-only"> : {t("done")}</span>
                ) : null}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

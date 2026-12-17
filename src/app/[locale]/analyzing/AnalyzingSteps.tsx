"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { useRouter } from "@/i18n/navigation";

const STEPS = ["step1", "step2", "step3", "step4"] as const;
const STEP_MS = 900;
const R = 88;
const CIRC = 2 * Math.PI * R;

/** Step 1: fake progress, then the free result. Step 4 will poll the real status. */
export function AnalyzingSteps() {
  const t = useTranslations("analyzing");
  const router = useRouter();
  const [current, setCurrent] = useState(0);
  const percent = Math.round(((current + 0.5) / STEPS.length) * 100);

  useEffect(() => {
    if (current >= STEPS.length) {
      const done = setTimeout(() => router.replace("/result"), 500);
      return () => clearTimeout(done);
    }
    const timer = setTimeout(() => setCurrent((c) => c + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [current, router]);

  return (
    <div>
      {/* Progress ring: a slow spinning arc + the real progress. */}
      <div className="relative mx-auto my-4 size-60">
        <div aria-hidden className="absolute inset-8 rounded-full bg-accent/15 blur-3xl" />
        <svg viewBox="0 0 200 200" className="relative size-full -rotate-90 overflow-visible" aria-hidden>
          <circle cx="100" cy="100" r={R} fill="none" stroke="var(--color-surface-2)" strokeWidth="10" />
          <circle
            cx="100"
            cy="100"
            r={R}
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={CIRC}
            strokeDashoffset={CIRC * (1 - Math.min(percent, 100) / 100)}
            className="drop-shadow-[0_0_10px_rgb(200_255_46/0.6)] transition-[stroke-dashoffset] duration-700 ease-out"
          />
        </svg>
        <svg viewBox="0 0 200 200" className="animate-spin-slow absolute inset-0 size-full overflow-visible" aria-hidden>
          <circle
            cx="100"
            cy="100"
            r={R + 9}
            fill="none"
            stroke="var(--color-accent)"
            strokeOpacity="0.5"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="40 570"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-6xl font-black tracking-[-0.05em] tabular-nums">
            {Math.min(percent, 100)}
            <span className="text-3xl text-muted">%</span>
          </span>
        </div>
      </div>

      <ol className="mt-6 space-y-2.5" aria-live="polite">
        {STEPS.map((key, i) => {
          const state = i < current ? "done" : i === current ? "active" : "todo";
          return (
            <li
              key={key}
              className={`flex min-h-[4.25rem] items-center gap-4 rounded-2xl border px-4 transition-colors duration-300 ${
                state === "active"
                  ? "border-accent/60 bg-accent/[0.07]"
                  : state === "done"
                    ? "border-white/[0.07] bg-surface"
                    : "border-white/[0.05] bg-transparent"
              }`}
            >
              <span
                aria-hidden
                className={`flex size-9 shrink-0 items-center justify-center rounded-full ${
                  state === "done" ? "bg-accent text-ink" : state === "active" ? "bg-accent/15" : "bg-white/[0.05]"
                }`}
              >
                {state === "done" ? (
                  <Icon name="check" className="size-4" strokeWidth={3} />
                ) : state === "active" ? (
                  <span className="size-5 animate-spin rounded-full border-[2.5px] border-accent border-t-transparent" />
                ) : (
                  <span className="text-sm font-bold text-muted tabular-nums">{i + 1}</span>
                )}
              </span>
              <span className="min-w-0">
                <span className={`block text-lg leading-tight font-extrabold ${state === "todo" ? "text-muted" : ""}`}>
                  {t(key)}
                  {state === "done" ? <span className="sr-only"> : {t("done")}</span> : null}
                </span>
                <span className={`block text-base leading-snug ${state === "active" ? "text-fg/80" : "text-muted"}`}>
                  {t(`${key}Text`)}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

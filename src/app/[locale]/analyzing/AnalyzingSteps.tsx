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
          <circle cx="100" cy="100" r={R} fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="10" />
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
          <span className="text-6xl font-extrabold tracking-[-0.06em] tabular-nums">
            {Math.min(percent, 100)}
            <span className="text-3xl text-muted">%</span>
          </span>
        </div>
      </div>

      <ol className="ml-card mt-6 rounded-[30px] p-2" aria-live="polite">
        {STEPS.map((key, i) => {
          const state = i < current ? "done" : i === current ? "active" : "todo";
          return (
            <li
              key={key}
              className={`flex min-h-[4.6rem] items-center gap-4 rounded-3xl px-4 py-3 transition-colors duration-300 ${
                state === "active" ? "bg-surface-2" : ""
              } ${i > 0 && state !== "active" && i - 1 !== current ? "border-t border-white/[0.06]" : ""}`}
            >
              <span className={`ml-mono w-6 shrink-0 ${state === "todo" ? "text-muted" : "text-accent"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block text-lg leading-tight font-semibold tracking-[-0.02em] ${state === "todo" ? "text-muted" : ""}`}>
                  {t(key)}
                  {state === "done" ? <span className="sr-only"> : {t("done")}</span> : null}
                </span>
                <span className="mt-0.5 block text-base leading-snug text-muted">{t(`${key}Text`)}</span>
              </span>
              <span
                aria-hidden
                className={`ml-round size-10 ${state === "done" ? "!border-accent !bg-accent text-ink" : ""}`}
              >
                {state === "done" ? (
                  <Icon name="check" className="size-4" strokeWidth={3} />
                ) : state === "active" ? (
                  <span className="size-5 animate-spin rounded-full border-[2.5px] border-accent border-t-transparent" />
                ) : (
                  <span className="size-2 rounded-full bg-white/20" />
                )}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

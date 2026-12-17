"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Icon } from "@/components/Icon";
import { Link, useRouter } from "@/i18n/navigation";

// Each question: an id, its label key and its answer keys (all in messages/*.json under "questions").
const QUESTIONS = [
  { id: "app", label: "app.label", options: ["app.tinder", "app.hinge", "app.bumble", "app.several"] },
  { id: "age", label: "age.label", options: ["age.a20", "age.a25", "age.a30", "age.other"] },
  { id: "lookingFor", label: "lookingFor.label", options: ["lookingFor.women", "lookingFor.men", "lookingFor.everyone"] },
  { id: "goal", label: "goal.label", options: ["goal.serious", "goal.open", "goal.casual"] },
  { id: "matches", label: "matches.label", options: ["matches.m0", "matches.m1", "matches.m4", "matches.m10"] },
] as const;

type Answers = Partial<Record<(typeof QUESTIONS)[number]["id"], string>>;

export function QuestionsFlow() {
  const t = useTranslations("questions");
  const tc = useTranslations("common");
  const router = useRouter();
  const [index, setIndex] = useState(0);
  // Step 1: answers stay in memory only. Step 2 will save them with the analysis.
  const [answers, setAnswers] = useState<Answers>({});

  const question = QUESTIONS[index];
  const isLast = index === QUESTIONS.length - 1;
  const selected = answers[question.id];

  function choose(option: string) {
    setAnswers((prev) => ({ ...prev, [question.id]: option }));
    if (isLast) {
      router.push("/upload");
    } else {
      setIndex(index + 1);
    }
  }

  const backClass =
    "-ml-2 inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-base font-semibold text-muted hover:text-fg";

  return (
    <div className="pb-6">
      <div className="flex items-center justify-between">
        {index === 0 ? (
          <Link href="/" className={backClass}>
            <Icon name="arrowLeft" /> {tc("back")}
          </Link>
        ) : (
          <button type="button" onClick={() => setIndex(index - 1)} className={backClass}>
            <Icon name="arrowLeft" /> {tc("back")}
          </button>
        )}
        <p className="text-base font-bold text-muted tabular-nums">
          {tc("stepOf", { current: index + 1, total: QUESTIONS.length })}
        </p>
      </div>

      <div className="mt-3 flex gap-1.5" aria-hidden>
        {QUESTIONS.map((q, i) => (
          <span
            key={q.id}
            className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
              i <= index ? "bg-accent shadow-[0_0_12px_rgb(200_255_46/0.5)]" : "bg-surface-2"
            }`}
          />
        ))}
      </div>

      <h1
        key={question.id}
        className="animate-fade-up mt-10 text-[2.15rem] leading-[1.05] font-black tracking-[-0.035em] text-balance"
      >
        {t(question.label)}
      </h1>

      <div className="mt-8 space-y-3" role="radiogroup" aria-label={t(question.label)}>
        {question.options.map((option) => {
          const active = selected === option;
          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => choose(option)}
              className={`group flex min-h-[4.5rem] w-full items-center justify-between gap-4 rounded-[1.4rem] border px-5 text-left text-xl font-bold tracking-tight transition active:scale-[0.98] ${
                active
                  ? "border-accent bg-accent/10 text-fg"
                  : "border-white/[0.08] bg-surface text-fg hover:border-white/20"
              }`}
            >
              {t(option)}
              <span
                aria-hidden
                className={`flex size-9 shrink-0 items-center justify-center rounded-full transition ${
                  active ? "bg-accent text-ink" : "bg-white/[0.06] text-muted group-hover:text-fg"
                }`}
              >
                <Icon name={active ? "check" : "arrowRight"} className="size-4" strokeWidth={2.5} />
              </span>
            </button>
          );
        })}
      </div>

      {isLast ? <p className="mt-6 text-center text-base text-muted">{t("finish")}</p> : null}
    </div>
  );
}

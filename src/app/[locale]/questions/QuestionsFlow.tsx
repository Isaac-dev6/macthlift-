"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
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

  return (
    <div className="pb-6">
      {index === 0 ? (
        <Link href="/" className="mb-4 inline-flex min-h-11 items-center gap-2 text-base font-medium text-muted hover:text-fg">
          <span aria-hidden>←</span> {tc("back")}
        </Link>
      ) : (
        <button
          type="button"
          onClick={() => setIndex(index - 1)}
          className="mb-4 inline-flex min-h-11 items-center gap-2 text-base font-medium text-muted hover:text-fg"
        >
          <span aria-hidden>←</span> {tc("back")}
        </button>
      )}

      <p className="text-base font-medium text-muted">
        {tc("stepOf", { current: index + 1, total: QUESTIONS.length })}
      </p>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-2" aria-hidden>
        <div
          className="h-full rounded-full bg-accent transition-all duration-300"
          style={{ width: `${((index + 1) / QUESTIONS.length) * 100}%` }}
        />
      </div>

      <h1 className="mt-8 text-3xl leading-tight font-bold tracking-tight">{t(question.label)}</h1>

      <div className="mt-6 space-y-3" role="radiogroup" aria-label={t(question.label)}>
        {question.options.map((option) => {
          const active = selected === option;
          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => choose(option)}
              className={`flex min-h-16 w-full items-center justify-between rounded-2xl border px-5 text-left text-lg font-semibold transition active:scale-[0.99] ${
                active ? "border-accent bg-accent/10 text-fg" : "border-line bg-surface text-fg hover:bg-surface-2"
              }`}
            >
              {t(option)}
              <span aria-hidden className={active ? "text-accent" : "text-muted"}>
                {active ? "●" : "→"}
              </span>
            </button>
          );
        })}
      </div>

      {isLast ? <p className="mt-6 text-base text-muted">{t("finish")} →</p> : null}
    </div>
  );
}

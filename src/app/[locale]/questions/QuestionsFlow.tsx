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

  const backClass = "inline-flex items-center gap-3 text-base font-semibold text-muted hover:text-fg";
  const backInner = (
    <>
      <span className="ml-round size-10">
        <Icon name="arrowLeft" className="size-4" />
      </span>
      {tc("back")}
    </>
  );
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="pt-2 pb-6">
      <div className="flex items-center justify-between">
        {index === 0 ? (
          <Link href="/" className={backClass}>
            {backInner}
          </Link>
        ) : (
          <button type="button" onClick={() => setIndex(index - 1)} className={backClass}>
            {backInner}
          </button>
        )}
        <p className="ml-mono text-muted" aria-label={tc("stepOf", { current: index + 1, total: QUESTIONS.length })}>
          <span className="text-accent">{pad(index + 1)}</span> / {pad(QUESTIONS.length)}
        </p>
      </div>

      <div className="mt-5 flex gap-1.5" aria-hidden>
        {QUESTIONS.map((q, i) => (
          <span
            key={q.id}
            className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
              i <= index ? "bg-accent shadow-[0_0_12px_rgb(198_255_62/0.5)]" : "bg-surface-2"
            }`}
          />
        ))}
      </div>

      <h1 key={question.id} className="ml-title animate-fade-up mt-10">
        <span>{t(question.label)}</span>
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
              className={`ml-card group flex min-h-[4.6rem] w-full items-center justify-between gap-4 rounded-[24px] py-3 pr-3 pl-6 text-left text-lg font-semibold tracking-[-0.02em] transition active:scale-[0.98] ${
                active ? "!border-accent/70 shadow-[0_0_0_1px_rgb(198_255_62/0.4),0_0_30px_rgb(198_255_62/0.1)]" : "hover:!border-white/20"
              }`}
            >
              {t(option)}
              <span
                aria-hidden
                className={`ml-round transition ${active ? "!border-accent !bg-accent text-ink" : "text-muted group-hover:text-fg"}`}
              >
                <Icon name={active ? "check" : "arrowRight"} className="size-4" strokeWidth={2.5} />
              </span>
            </button>
          );
        })}
      </div>

      {isLast ? <p className="ml-mono mt-6 text-center text-muted">{t("finish")}</p> : null}
    </div>
  );
}

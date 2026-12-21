"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { BottomAction, ProgressBar, Screen } from "@/components/ui";
import { ANSWERS_KEY, QUESTIONS, type Answers } from "@/config/questions";
import { Link, useRouter } from "@/i18n/navigation";
import { trackStep } from "@/lib/track";

export function QuestionsFlow() {
  const t = useTranslations("questions");
  const tc = useTranslations("common");
  const router = useRouter();
  const [index, setIndex] = useState(0);
  // Kept in this tab until the photos are sent; the server stores them with the analysis.
  const [answers, setAnswers] = useState<Answers>({});

  // Counted once per arrival on the questionnaire (a total for today, nothing personal).
  useEffect(() => trackStep("analysis_started"), []);

  const question = QUESTIONS[index];
  const isLast = index === QUESTIONS.length - 1;
  const selected = answers[question.id];

  function next() {
    if (!selected) return;
    if (isLast) {
      try {
        sessionStorage.setItem(ANSWERS_KEY, JSON.stringify(answers));
      } catch {
        // Private mode without storage: the analysis is saved without answers.
      }
      router.push("/upload");
    } else setIndex(index + 1);
  }

  const back = (
    <span className="ml-round">
      <Icon name="arrowLeft" className="size-5" strokeWidth={1.75} />
    </span>
  );

  return (
    <Screen key={question.id} fill className="pt-1">
      <div className="flex items-center gap-4">
        {index === 0 ? (
          <Link href="/" aria-label={tc("back")}>
            {back}
          </Link>
        ) : (
          <button
            type="button"
            aria-label={tc("back")}
            onClick={() => setIndex(index - 1)}
          >
            {back}
          </button>
        )}
        <ProgressBar
          value={index + 1}
          max={QUESTIONS.length}
          label={tc("stepOf", { current: index + 1, total: QUESTIONS.length })}
          className="flex-1"
        />
        <span className="ml-label w-8 text-right">
          {index + 1}/{QUESTIONS.length}
        </span>
      </div>

      <h1 className="ml-h1 mt-8">{t(question.label)}</h1>

      <div
        className="mt-6 mb-10 space-y-3"
        role="radiogroup"
        aria-label={t(question.label)}
      >
        {question.options.map((option) => {
          const active = selected === option;
          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() =>
                setAnswers((prev) => ({ ...prev, [question.id]: option }))
              }
              className="ml-card ml-option flex min-h-16 w-full items-center justify-between gap-4 px-5 text-left text-[1.0625rem] font-semibold"
            >
              {t(option)}
              <span
                aria-hidden
                data-dot
                className={`flex size-6 shrink-0 items-center justify-center rounded-full border-[1.5px] ${
                  active
                    ? "border-accent bg-accent text-ink"
                    : "border-[#4b5060] text-transparent"
                }`}
              >
                <Icon name="check" className="size-3.5" strokeWidth={3} />
              </span>
            </button>
          );
        })}
      </div>

      <BottomAction>
        <button
          type="button"
          disabled={!selected}
          onClick={next}
          className="ml-cta"
          data-next
        >
          <span data-label>{t("continue")}</span>
          <Icon name="arrowRight" className="size-5" strokeWidth={2.25} />
        </button>
      </BottomAction>
    </Screen>
  );
}

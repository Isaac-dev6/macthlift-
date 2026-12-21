/**
 * The questionnaire, shared by the screen and by the server that checks the answers.
 * Labels and answers are message keys under "questions" in messages/*.json.
 */
export const QUESTIONS = [
  {
    id: "app",
    label: "app.label",
    options: ["app.tinder", "app.hinge", "app.bumble", "app.several"],
  },
  {
    id: "age",
    label: "age.label",
    options: ["age.a20", "age.a25", "age.a30", "age.other"],
  },
  {
    id: "goal",
    label: "goal.label",
    options: ["goal.serious", "goal.open", "goal.casual"],
  },
  {
    id: "matches",
    label: "matches.label",
    options: ["matches.m0", "matches.m1", "matches.m4", "matches.m10"],
  },
] as const;

export type QuestionId = (typeof QUESTIONS)[number]["id"];
export type Answers = Partial<Record<QuestionId, string>>;

/** Where the answers wait between the questions and the upload (this tab only, cleared after sending). */
export const ANSWERS_KEY = "matchlift-answers";

/** Keeps only known questions with an allowed answer. Anything else is dropped. */
export function cleanAnswers(input: unknown): Answers {
  const out: Answers = {};
  if (!input || typeof input !== "object") return out;
  const raw = input as Record<string, unknown>;
  for (const q of QUESTIONS) {
    const value = raw[q.id];
    if (
      typeof value === "string" &&
      (q.options as readonly string[]).includes(value)
    )
      out[q.id] = value;
  }
  return out;
}

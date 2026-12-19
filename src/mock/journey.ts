import type { Locale } from "@/i18n/routing";

/**
 * MADE-UP DATA for the level 2 screens (V1.5 concept): same user as the analysis (Alex, 42 → 78).
 * Nothing here is computed: these screens validate the concept visually.
 */
export type MockJourney = {
  liftScore: number;
  /** Lift Score over the last 7 days, oldest first; the last value is liftScore. */
  liftHistory: number[];
  dayLabels: string[];
  streak: number;
  /** Which days of the current week are done (Monday first). */
  weekDone: boolean[];
  weekMissions: { done: number; total: number };
  coach: string;
  mission: { title: string; minutes: number; text: string };
  tomorrow: string;
  scans: { label: string; when: string; score: number }[];
};

const fr: MockJourney = {
  liftScore: 54,
  liftHistory: [42, 44, 45, 47, 49, 52, 54],
  dayLabels: ["L", "M", "M", "J", "V", "S", "D"],
  streak: 4,
  weekDone: [true, true, true, true, false, false, false],
  weekMissions: { done: 3, total: 5 },
  coach: "Ce soir, il y a un cours d'essai de boxe à 19 h près de chez toi. C'est exactement le genre de sortie qui change une semaine.",
  mission: {
    title: "Essayer un cours de boxe",
    minutes: 15,
    text: "Réserve le cours d'essai et vas-y. Pas besoin d'être bon : il suffit d'y être.",
  },
  tomorrow: "Refaire ta photo 1 en lumière naturelle, près d'une fenêtre.",
  scans: [
    { label: "Re-scan J+7", when: "Il y a 2 jours", score: 78 },
    { label: "Premier scan", when: "Il y a 9 jours", score: 42 },
  ],
};

const en: MockJourney = {
  ...fr,
  dayLabels: ["M", "T", "W", "T", "F", "S", "S"],
  coach: "Tonight there's a trial boxing class at 7pm near you. That's exactly the kind of outing that changes a week.",
  mission: {
    title: "Try a boxing class",
    minutes: 15,
    text: "Book the trial class and go. You don't need to be good: you just need to show up.",
  },
  tomorrow: "Retake your photo 1 in natural light, next to a window.",
  scans: [
    { label: "Day 7 re-scan", when: "2 days ago", score: 78 },
    { label: "First scan", when: "9 days ago", score: 42 },
  ],
};

export function getMockJourney(locale: Locale): MockJourney {
  return locale === "en" ? en : fr;
}

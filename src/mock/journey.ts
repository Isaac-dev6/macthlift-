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
  /** The question Alex asks the coach. */
  question: string;
  /** Coach answer; **words** are shown in bold. */
  coach: string;
  coachShort: string;
  /** This week's missions: done, today, or still locked. */
  week: { title: string; sub: string; state: "done" | "today" | "locked" }[];
  /** Quick actions under the coach. */
  quick: { title: string; sub: string; href: "/photos" | "/report" }[];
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
  question: "Je fais quoi aujourd'hui pour progresser ?",
  coach:
    "Ton profil est réparé : **78/100**. Maintenant, on sort. Ce soir, il y a un **cours d'essai de boxe à 19 h** près de chez toi. C'est exactement le genre de sortie qui change une semaine, et ça te donne une **nouvelle photo** en prime.",
  coachShort: "**Cours de boxe à 19 h.** Tu y vas, c'est tout.",
  week: [
    { title: "Supprimer 3 photos", sub: "Groupe, verre et bar flou", state: "done" },
    { title: "Coller ta nouvelle bio", sub: "Style direct", state: "done" },
    { title: "Envoyer une première phrase", sub: "La question sur la pizza", state: "done" },
    { title: "Essayer un cours de boxe", sub: "Ce soir, 19 h · 15 min", state: "today" },
    { title: "Refaire ta photo 1", sub: "En lumière naturelle", state: "locked" },
  ],
  quick: [
    { title: "Revoir ton ordre de photos", sub: "4 photos · N°1 : portrait", href: "/photos" },
    { title: "Reprendre ton diagnostic", sub: "Bios et premières phrases", href: "/report" },
  ],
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
  question: "What should I work on today to improve?",
  coach:
    "Your profile is fixed: **78/100**. Now we go out. Tonight there's a **trial boxing class at 7pm** near you. It's exactly the kind of outing that changes a week, and you get a **new photo** out of it.",
  coachShort: "**Boxing class at 7pm.** Just go.",
  week: [
    { title: "Delete 3 photos", sub: "Group, drink and blurry bar", state: "done" },
    { title: "Paste your new bio", sub: "Direct style", state: "done" },
    { title: "Send a first line", sub: "The pizza question", state: "done" },
    { title: "Try a boxing class", sub: "Tonight, 7pm · 15 min", state: "today" },
    { title: "Retake your photo 1", sub: "In natural light", state: "locked" },
  ],
  quick: [
    { title: "Review your photo order", sub: "4 photos · No. 1: portrait", href: "/photos" },
    { title: "Back to your diagnosis", sub: "Bios and first lines", href: "/report" },
  ],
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

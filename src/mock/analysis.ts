import type { PhotoScene } from "@/components/Photo";
import type { Locale } from "@/i18n/routing";

/**
 * MADE-UP DATA for the skeleton. One fictional user everywhere:
 * Alex, 26. First score 42/100, 78/100 once the corrections are made.
 * From the real-analysis step on, this shape is filled by the analysis.
 */

export type PhotoVerdict = "keep" | "remove" | "add";

export type MockPhoto = {
  id: string;
  /** Short description of what the photo shows (stands in for the image). */
  label: string;
  /** Which fake thumbnail to draw (demo only). */
  scene: PhotoScene;
  verdict: PhotoVerdict;
  /** Position in the recommended order (kept and added photos); removed photos have none. */
  position?: number;
  reason: string;
  /** Photo score out of 100 (none for a photo still to take). */
  score?: number;
  /** What the analysis sees on the photo, pinned on it in the detail view. */
  facts: PhotoFact[];
};

/** A finding pinned on a photo: dot at (x, y), pill centred on (px, py), in % of the photo. */
export type PhotoFact = { text: string; tone: "good" | "bad"; x: number; y: number; px: number; py: number };

/** Where each finding sits on the example photos (same in every language). */
const PIN: Record<PhotoScene, Omit<PhotoFact, "text" | "tone">[]> = {
  portrait: [
    { x: 49, y: 34, px: 74, py: 22 },
    { x: 50, y: 45, px: 26, py: 56 },
    { x: 18, y: 12, px: 28, py: 7 },
  ],
  cooking: [
    { x: 32, y: 22, px: 30, py: 7 },
    { x: 42, y: 80, px: 66, py: 91 },
    { x: 76, y: 38, px: 72, py: 56 },
  ],
  sport: [
    { x: 76, y: 16, px: 46, py: 7 },
    { x: 34, y: 60, px: 28, py: 80 },
    { x: 78, y: 70, px: 70, py: 91 },
  ],
  full: [
    { x: 50, y: 58, px: 74, py: 46 },
    { x: 48, y: 25, px: 28, py: 9 },
  ],
  group: [
    { x: 45, y: 58, px: 28, py: 40 },
    { x: 64, y: 47, px: 72, py: 27 },
  ],
  bar: [
    { x: 50, y: 38, px: 72, py: 22 },
    { x: 30, y: 74, px: 30, py: 89 },
  ],
  drink: [
    { x: 60, y: 66, px: 70, py: 87 },
    { x: 40, y: 30, px: 28, py: 13 },
  ],
};

const pin = (scene: PhotoScene, facts: [string, PhotoFact["tone"]][]): PhotoFact[] =>
  facts.map(([text, tone], i) => ({ text, tone, ...PIN[scene][i] }));

export type MockAnalysis = {
  id: string;
  name: string;
  score: number;
  /** Score reachable once the corrections are made. */
  targetScore: number;
  /** Verdict, the H1 of the free result. */
  verdict: string;
  subscores: { label: string; value: number }[];
  /** The three big category cards of the full diagnosis. phrase: {k} is the keyword, shown in a pill.
   *  target: the score this category can reach once the fixes are applied. */
  categories: { key: string; value: number; target: number; phrase: string }[];
  /** Exactly two, shown free. pill: the red status; scene: thumbnail (no scene = text icon). */
  freeErrors: { title: string; short: string; pill: string; scene?: PhotoScene }[];
  /** How many more errors the full diagnosis lists (teaser on the free result). */
  moreErrors: number;
  /** Photos in the recommended order, then the ones to remove. */
  photos: MockPhoto[];
  bios: { style: string; text: string }[];
  /** First lines ready to send. */
  openers: string[];
  /** Correction plan, by day of the first week. */
  plan: { day: number; title: string; tasks: string[] }[];
};

const fr: MockAnalysis = {
  id: "demo-0001",
  name: "Alex",
  score: 42,
  targetScore: 78,
  verdict: "Ton profil travaille contre toi.",
  subscores: [
    { label: "Qualité des photos", value: 38 },
    { label: "Variété", value: 46 },
    { label: "Bio", value: 30 },
    { label: "Ordre des photos", value: 35 },
    { label: "Facilité d'engager", value: 61 },
  ],
  categories: [
    { key: "photos", value: 38, target: 81, phrase: "Tes {k} sont à revoir" },
    { key: "bio", value: 30, target: 76, phrase: "Ta {k} est à réécrire" },
    { key: "prompts", value: 61, target: 72, phrase: "Tes {k} tiennent la route" },
  ],
  freeErrors: [
    {
      title: "Ta première photo est une photo de groupe",
      short: "Quatre personnes de dos : on ne sait pas lequel tu es.",
      pill: "À supprimer",
      scene: "group",
    },
    {
      title: "Ta bio ne dit rien de toi",
      short: "« J'aime voyager et sortir » : rien à quoi répondre.",
      pill: "À réécrire",
    },
  ],
  moreErrors: 5,
  photos: [
    { id: "p3", scene: "portrait", label: "Portrait en extérieur", verdict: "keep", position: 1, reason: "Visage net, lumière douce, sourire. Ta meilleure photo : en premier.", score: 88, facts: pin("portrait", [["Visage net", "good"], ["Sourire", "good"], ["Lumière douce", "good"]]) },
    { id: "p6", scene: "cooking", label: "En cuisine chez toi", verdict: "keep", position: 2, reason: "Montre une activité et donne un sujet de conversation.", score: 74, facts: pin("cooking", [["Une activité", "good"], ["Sujet de conversation", "good"], ["Qui est-ce ?", "bad"]]) },
    { id: "p4", scene: "sport", label: "À la salle de sport", verdict: "keep", position: 3, reason: "Preuve de mode de vie. Garde-la en 3e, pas avant.", score: 61, facts: pin("sport", [["De l'énergie", "good"], ["Mode de vie", "good"], ["Pas en premier", "bad"]]) },
    { id: "new1", scene: "full", label: "Photo en pied, de jour", verdict: "add", position: 4, reason: "Il manque une photo en entier, prise par quelqu'un d'autre.", facts: pin("full", [["En pied", "good"], ["De jour", "good"]]) },
    { id: "p2", scene: "group", label: "Photo de groupe, de dos", verdict: "remove", reason: "On ne sait pas lequel tu es. En première photo, c'est le pire choix.", score: 22, facts: pin("group", [["4 personnes", "bad"], ["De dos", "bad"]]) },
    { id: "p1", scene: "drink", label: "Gros plan sur ton verre", verdict: "remove", reason: "Aucun visage : elle ne dit rien de toi et prend la place d'une vraie photo.", score: 15, facts: pin("drink", [["Aucun visage", "bad"], ["Hors sujet", "bad"]]) },
    { id: "p5", scene: "bar", label: "Au bar, photo floue", verdict: "remove", reason: "Floue et sombre : elle tire tout le profil vers le bas.", score: 18, facts: pin("bar", [["Floue", "bad"], ["Trop sombre", "bad"]]) },
  ],
  bios: [
    { style: "Direct", text: "Ingénieur le jour, cuisinier du dimanche. Je cherche quelqu'un avec qui tester les adresses que je note depuis deux ans. Tu choisis le quartier, je choisis le dessert." },
    { style: "Humour", text: "Ma spécialité : la carbonara (la vraie, sans crème). Mon point faible : je m'arrête devant chaque chien dans la rue. Bonus : je sais encore lire une carte papier." },
    { style: "Sincère", text: "Plutôt calme en semaine, plutôt salle de sport et marché le week-end. Ce qui me fait craquer : quelqu'un de curieux, qui rit facilement et qui a toujours un livre à conseiller." },
  ],
  openers: [
    "Question sérieuse : meilleure pizza de la ville, tu as une adresse ou je dois tout t'apprendre ?",
    "Café, brunch ou balade : si tu devais choisir pour un premier verre, ce serait quoi ?",
    "On a un point commun : la cuisine. Ton plat signature, c'est quoi ?",
  ],
  plan: [
    { day: 1, title: "Aujourd'hui, 15 min", tasks: ["Supprime la photo de groupe, la photo de ton verre et la photo floue.", "Mets le portrait en extérieur en premier.", "Colle l'une des trois bios."] },
    { day: 3, title: "Jour 3", tasks: ["Fais faire une photo en pied, de jour, par un ami.", "Ajoute-la en 4e position."] },
    { day: 7, title: "Jour 7", tasks: ["Refais un scan gratuit pour voir ton nouveau score."] },
  ],
};

const en: MockAnalysis = {
  id: "demo-0001",
  name: "Alex",
  score: 42,
  targetScore: 78,
  verdict: "Your profile is working against you.",
  subscores: [
    { label: "Photo quality", value: 38 },
    { label: "Variety", value: 46 },
    { label: "Bio", value: 30 },
    { label: "Photo order", value: 35 },
    { label: "Easy to reply to", value: 61 },
  ],
  categories: [
    { key: "photos", value: 38, target: 81, phrase: "Your {k} need work" },
    { key: "bio", value: 30, target: 76, phrase: "Your {k} needs a rewrite" },
    { key: "prompts", value: 61, target: 72, phrase: "Your {k} hold up" },
  ],
  freeErrors: [
    {
      title: "Your first photo is a group shot",
      short: "Four people seen from behind: nobody can tell which one is you.",
      pill: "Remove",
      scene: "group",
    },
    {
      title: "Your bio says nothing about you",
      short: "\"I love travel and going out\": nothing to reply to.",
      pill: "Rewrite",
    },
  ],
  moreErrors: 5,
  photos: [
    { id: "p3", scene: "portrait", label: "Outdoor portrait", verdict: "keep", position: 1, reason: "Sharp face, soft light, smiling. Your best photo: it goes first.", score: 88, facts: pin("portrait", [["Sharp face", "good"], ["Smiling", "good"], ["Soft light", "good"]]) },
    { id: "p6", scene: "cooking", label: "Cooking at home", verdict: "keep", position: 2, reason: "Shows an activity and hands people a conversation starter.", score: 74, facts: pin("cooking", [["An activity", "good"], ["Conversation starter", "good"], ["Who is she?", "bad"]]) },
    { id: "p4", scene: "sport", label: "At the gym", verdict: "keep", position: 3, reason: "Lifestyle proof. Keep it third, not earlier.", score: 61, facts: pin("sport", [["Energy", "good"], ["Lifestyle", "good"], ["Not first", "bad"]]) },
    { id: "new1", scene: "full", label: "Full-length photo, daylight", verdict: "add", position: 4, reason: "You're missing a full-length photo taken by someone else.", facts: pin("full", [["Full length", "good"], ["Daylight", "good"]]) },
    { id: "p2", scene: "group", label: "Group shot, from behind", verdict: "remove", reason: "Nobody can tell which one is you. As a first photo, it's the worst pick.", score: 22, facts: pin("group", [["4 people", "bad"], ["From behind", "bad"]]) },
    { id: "p1", scene: "drink", label: "Close-up of your drink", verdict: "remove", reason: "No face: it says nothing about you and takes the place of a real photo.", score: 15, facts: pin("drink", [["No face", "bad"], ["Off topic", "bad"]]) },
    { id: "p5", scene: "bar", label: "At a bar, blurry", verdict: "remove", reason: "Blurry and dark: it drags the whole profile down.", score: 18, facts: pin("bar", [["Blurry", "bad"], ["Too dark", "bad"]]) },
  ],
  bios: [
    { style: "Direct", text: "Engineer by day, Sunday cook. Looking for someone to try the places I've been saving for two years. You pick the neighborhood, I pick dessert." },
    { style: "Funny", text: "Signature dish: carbonara (the real one, no cream). Weakness: I stop for every dog on the street. Bonus: I can still read a paper map." },
    { style: "Sincere", text: "Quiet on weekdays, gym and farmers' market on weekends. What gets me: someone curious who laughs easily and always has a book to recommend." },
  ],
  openers: [
    "Serious question: best pizza in town, do you have a spot or do I have to teach you everything?",
    "Coffee, brunch or a walk: if you had to pick for a first date, which one?",
    "We have cooking in common. What's your signature dish?",
  ],
  plan: [
    { day: 1, title: "Today, 15 min", tasks: ["Delete the group shot, the drink close-up and the blurry one.", "Put the outdoor portrait first.", "Paste one of the three bios."] },
    { day: 3, title: "Day 3", tasks: ["Have a friend take a full-length photo of you, in daylight.", "Add it in 4th position."] },
    { day: 7, title: "Day 7", tasks: ["Run a free re-scan to see your new score."] },
  ],
};

export function getMockAnalysis(locale: Locale): MockAnalysis {
  return locale === "en" ? en : fr;
}

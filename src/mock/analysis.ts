import type { PhotoScene } from "@/components/FakePhoto";
import type { Locale } from "@/i18n/routing";

/**
 * MADE-UP DATA for the step 1 skeleton.
 * From step 5 on, this shape will be filled by the real analysis.
 */

export type PhotoVerdict = "keep" | "remove";

export type MockPhoto = {
  id: string;
  /** Short description of what the photo shows (stands in for the image). */
  label: string;
  /** Which fake thumbnail to draw (demo only). */
  scene: PhotoScene;
  verdict: PhotoVerdict;
  /** 1 = best photo. */
  rank: number;
  reason: string;
};

export type MockAnalysis = {
  id: string;
  score: number;
  scoreLabel: string;
  /** One short, direct sentence under the score. */
  verdict: string;
  subscores: { label: string; value: number }[];
  /** scene: thumbnail shown next to a photo error (design only). */
  freeErrors: { title: string; why: string; impact: "high" | "medium"; scene?: PhotoScene }[];
  photos: MockPhoto[];
  /** Kept photos by id, then photos to add (no id). */
  recommendedOrder: { photoId?: string; scene: PhotoScene; label: string }[];
  bios: { style: string; text: string }[];
  openers: string[];
  actionPlan: { when: string; tasks: string[] }[];
};

const fr: MockAnalysis = {
  id: "demo-0001",
  score: 54,
  scoreLabel: "Profil sous-exploité",
  verdict: "Tes photos cachent ce que tu as de mieux. Ça se répare.",
  subscores: [
    { label: "Qualité des photos", value: 48 },
    { label: "Variété", value: 55 },
    { label: "Bio", value: 38 },
    { label: "Ordre des photos", value: 41 },
    { label: "Facilité d'engager", value: 62 },
  ],
  freeErrors: [
    {
      title: "Ta première photo te coûte des matchs",
      why: "Selfie en voiture, lunettes de soleil, contre-jour : on ne voit pas ton visage. La première photo décide du swipe en moins d'une seconde. Là, elle ne donne aucune raison de s'arrêter.",
      impact: "high",
      scene: "car",
    },
    {
      title: "Ta bio ne donne aucune prise pour te répondre",
      why: "« J'aime voyager et sortir avec mes potes » : la moitié des profils disent la même chose. Rien de précis, donc rien à quoi rebondir. Résultat : des matchs qui ne t'écrivent pas.",
      impact: "medium",
    },
  ],
  photos: [
    { id: "p3", scene: "portrait", label: "Portrait en extérieur, lumière naturelle, sourire", verdict: "keep", rank: 1, reason: "Visage net, regard caméra, lumière douce. C'est ta meilleure photo : elle doit passer en premier." },
    { id: "p6", scene: "cooking", label: "En train de cuisiner chez toi", verdict: "keep", rank: 2, reason: "Montre une activité et donne un sujet de conversation tout trouvé." },
    { id: "p4", scene: "hike", label: "Randonnée, plan large", verdict: "keep", rank: 3, reason: "Bonne preuve de mode de vie. Recadre un peu pour qu'on te reconnaisse." },
    { id: "p2", scene: "group", label: "Photo de groupe à quatre", verdict: "remove", rank: 4, reason: "On ne sait pas lequel tu es. Une photo de groupe ne marche que si tu es évident." },
    { id: "p5", scene: "bar", label: "Au bar, photo floue", verdict: "remove", rank: 5, reason: "Floue et sombre : elle tire tout le profil vers le bas." },
    { id: "p1", scene: "car", label: "Selfie en voiture, lunettes de soleil", verdict: "remove", rank: 6, reason: "Visage caché, angle par en dessous, cadre de voiture : le cliché le plus swipé à gauche." },
  ],
  recommendedOrder: [
    { photoId: "p3", scene: "portrait", label: "Portrait en extérieur" },
    { photoId: "p6", scene: "cooking", label: "En cuisine" },
    { photoId: "p4", scene: "hike", label: "Randonnée, recadrée" },
    { scene: "full", label: "Photo en pied, de jour" },
    { scene: "friends", label: "Avec des amis, au centre" },
  ],
  bios: [
    { style: "Direct", text: "Ingénieur le jour, cuisinier du dimanche. Je cherche quelqu'un avec qui tester les adresses que je note depuis deux ans. Tu choisis le quartier, je choisis le dessert." },
    { style: "Humour", text: "Ma spécialité : la carbonara (la vraie, sans crème). Mon point faible : je m'arrête devant chaque chien dans la rue. Bonus : je sais encore lire une carte papier." },
    { style: "Sincère", text: "Plutôt calme en semaine, plutôt rando le week-end. Ce qui me fait craquer : quelqu'un de curieux, qui rit facilement et qui a toujours une recommandation de livre ou de série." },
  ],
  openers: [
    "Ta photo à la montagne : c'est toi qui as choisi l'itinéraire ou tu as subi ?",
    "Question sérieuse : meilleure pizza de la ville, tu as une adresse ou je dois tout t'apprendre ?",
    "J'ai vu que tu aimes les concerts. Le dernier qui t'a vraiment plu ?",
    "Tu as l'air de quelqu'un qui a un avis tranché sur l'ananas sur la pizza. Je me trompe ?",
    "Café, brunch ou balade : si tu devais choisir pour un premier verre, ce serait quoi ?",
    "Ta photo en voyage me rend jaloux. C'était où, et ça vaut le coup d'y aller ?",
    "On a un point commun : la cuisine. Ton plat signature, c'est quoi ?",
    "Je te propose un défi : ta série préférée en trois mots, sans spoiler.",
    "Tu sembles aimer les livres. Le dernier que tu as conseillé à quelqu'un ?",
    "Dimanche idéal : grasse matinée ou réveil à 7 h pour une rando ?",
  ],
  actionPlan: [
    {
      when: "Aujourd'hui (15 min)",
      tasks: [
        "Supprime le selfie en voiture, la photo de groupe et la photo floue.",
        "Mets le portrait en extérieur en première position.",
        "Remplace ta bio par l'une des trois versions proposées.",
      ],
    },
    {
      when: "Cette semaine",
      tasks: [
        "Fais faire une photo en pied, de jour, par un ami (pas de selfie).",
        "Ajoute une photo avec des amis où tu es au centre et bien visible.",
      ],
    },
    {
      when: "Dans 2 semaines",
      tasks: [
        "Compare ton nombre de matchs par semaine avec aujourd'hui.",
        "Teste une autre bio si les conversations ne démarrent pas.",
      ],
    },
  ],
};

const en: MockAnalysis = {
  id: "demo-0001",
  score: 54,
  scoreLabel: "Under-performing profile",
  verdict: "Your photos hide your best side. That's fixable.",
  subscores: [
    { label: "Photo quality", value: 48 },
    { label: "Variety", value: 55 },
    { label: "Bio", value: 38 },
    { label: "Photo order", value: 41 },
    { label: "Easy to message", value: 62 },
  ],
  freeErrors: [
    {
      title: "Your first photo is costing you matches",
      why: "Car selfie, sunglasses, backlit: nobody can see your face. Your first photo decides the swipe in under a second. Right now it gives no reason to stop.",
      impact: "high",
      scene: "car",
    },
    {
      title: "Your bio gives people nothing to reply to",
      why: "\"I love travel and hanging out with friends\" is what half of all profiles say. Nothing specific means nothing to react to. That's why matches don't message you.",
      impact: "medium",
    },
  ],
  photos: [
    { id: "p3", scene: "portrait", label: "Outdoor portrait, natural light, smiling", verdict: "keep", rank: 1, reason: "Sharp face, eye contact, soft light. This is your best photo: it goes first." },
    { id: "p6", scene: "cooking", label: "Cooking at home", verdict: "keep", rank: 2, reason: "Shows an activity and hands people an easy conversation starter." },
    { id: "p4", scene: "hike", label: "Hiking, wide shot", verdict: "keep", rank: 3, reason: "Good lifestyle proof. Crop it a little so you're recognisable." },
    { id: "p2", scene: "group", label: "Group photo of four", verdict: "remove", rank: 4, reason: "Nobody knows which one is you. Group shots only work when you're obvious." },
    { id: "p5", scene: "bar", label: "At a bar, blurry", verdict: "remove", rank: 5, reason: "Blurry and dark: it drags the whole profile down." },
    { id: "p1", scene: "car", label: "Car selfie with sunglasses", verdict: "remove", rank: 6, reason: "Hidden face, low angle, car seat: the most left-swiped photo there is." },
  ],
  recommendedOrder: [
    { photoId: "p3", scene: "portrait", label: "Outdoor portrait" },
    { photoId: "p6", scene: "cooking", label: "Cooking" },
    { photoId: "p4", scene: "hike", label: "Hiking, cropped" },
    { scene: "full", label: "Full-body, daylight" },
    { scene: "friends", label: "With friends, centre" },
  ],
  bios: [
    { style: "Direct", text: "Engineer by day, Sunday cook. Looking for someone to try the places I've been saving for two years. You pick the neighbourhood, I pick dessert." },
    { style: "Funny", text: "Specialty: carbonara (the real one, no cream). Weakness: I stop for every dog on the street. Bonus skill: I can still read a paper map." },
    { style: "Sincere", text: "Quiet on weekdays, out on a trail on weekends. What gets me: someone curious, who laughs easily and always has a book or show to recommend." },
  ],
  openers: [
    "Your mountain photo: did you pick the trail or did you just suffer through it?",
    "Serious question: best pizza in town. Do you have a spot or do I need to teach you?",
    "I saw you're into concerts. What's the last one that really stuck with you?",
    "You look like someone with strong opinions on pineapple pizza. Am I wrong?",
    "Coffee, brunch or a walk: if you had to pick for a first drink, which one?",
    "Your travel photo makes me jealous. Where was it, and is it worth going?",
    "We have cooking in common. What's your signature dish?",
    "Challenge: describe your favourite show in three words, no spoilers.",
    "You seem to like books. What's the last one you recommended to someone?",
    "Ideal Sunday: sleep in, or up at 7 for a hike?",
  ],
  actionPlan: [
    {
      when: "Today (15 min)",
      tasks: [
        "Delete the car selfie, the group photo and the blurry photo.",
        "Move the outdoor portrait to first position.",
        "Replace your bio with one of the three versions above.",
      ],
    },
    {
      when: "This week",
      tasks: [
        "Have a friend take a full-body photo in daylight (no selfie).",
        "Add a photo with friends where you're in the centre and easy to spot.",
      ],
    },
    {
      when: "In 2 weeks",
      tasks: [
        "Compare your matches per week with today.",
        "Try another bio if conversations still don't start.",
      ],
    },
  ],
};

export function getMockAnalysis(locale: Locale): MockAnalysis {
  return locale === "en" ? en : fr;
}

/**
 * Product settings you can change without touching the screens.
 */
export const productConfig = {
  /** Working name. Change here when the brand is final. */
  name: "MatchLift",

  /**
   * Demo mode: the results are made up and a "demo" banner is shown. Nothing is analysed or
   * charged. Photos and answers are stored for real only when Supabase is configured
   * (SUPABASE_URL and SUPABASE_SECRET_KEY, see .env.example).
   */
  demoMode: true,

  /**
   * Price shown on the unlock screen, per locale.
   * null = no price shown at all (current decision: price not set yet).
   * Example later: { fr: "14,99 €", en: "$14.99" }
   */
  unlockPriceLabel: null as null | { fr: string; en: string },

  /** Retention rules (validated in phase 0). Shown on the privacy page. */
  retention: {
    imagesDays: 7,
    resultsDays: 90,
  },

  /** Upload limits (also enforced by the server: src/lib/storage/photos.ts). */
  upload: {
    maxImages: 9,
  },
} as const;

/**
 * Product settings you can change without touching the screens.
 */
export const productConfig = {
  /** Working name. Change here when the brand is final. */
  name: "MatchLift",

  /**
   * Demo mode: every screen shows made-up data and a "demo" banner.
   * Nothing is uploaded, analysed, stored or charged.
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

  /** Upload limits (enforced for real from step 3). */
  upload: {
    maxImages: 9,
  },
} as const;

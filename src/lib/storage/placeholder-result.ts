import "server-only";
import { routing, type Locale } from "@/i18n/routing";
import { getMockAnalysis, type MockAnalysis } from "@/mock/analysis";

/**
 * What the free result screen receives: the score, the verdict, the three pillar scores and the
 * two main errors. Nothing from the paid diagnosis (photo ranking, order, bios, openers, plan).
 */
export type FreeError = {
  title: string;
  short: string;
  pill: string;
  /** Position of the user's photo the error is about (shown as a thumbnail), if any. */
  photo?: number;
};

export type FreeResult = {
  score: number;
  verdict: string;
  categories: { key: string; value: number }[];
  errors: FreeError[];
  /** How many more errors the full diagnosis lists (a number only). */
  moreErrors: number;
  /** True until the real analysis (step 3) writes real results. */
  placeholder: boolean;
};

/** Stored in both languages, so the same link works in French and in English. */
export type StoredFree = Record<Locale, FreeResult>;
export type StoredFull = Record<Locale, MockAnalysis>;

/**
 * Step 2 has no AI yet: every analysis gets the example result (Alex, 42/100), stored for real.
 * Step 3 replaces this function with the real analysis.
 */
export function placeholderResults(photoCount: number): {
  free: StoredFree;
  full: StoredFull;
} {
  const free = {} as StoredFree;
  const full = {} as StoredFull;
  for (const locale of routing.locales) {
    const m = getMockAnalysis(locale);
    free[locale] = {
      score: m.score,
      verdict: m.verdict,
      categories: m.categories.map(({ key, value }) => ({ key, value })),
      // The example's photo error is about the first photo: point it at the user's first photo.
      errors: m.freeErrors.map((e) => ({
        title: e.title,
        short: e.short,
        pill: e.pill,
        ...(e.scene && photoCount > 0 ? { photo: 1 } : {}),
      })),
      moreErrors: m.moreErrors,
      placeholder: true,
    };
    full[locale] = m;
  }
  return { free, full };
}

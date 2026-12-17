import type { PaymentProvider } from "./types";

/**
 * Fake provider: no money, no external call. It sends the user straight to
 * the full result so the whole journey can be tested.
 */
export const demoPaymentProvider: PaymentProvider = {
  id: "demo",
  async createCheckout({ analysisId, locale }) {
    return {
      redirectUrl: `/${locale}/report?analysis=${encodeURIComponent(analysisId)}&demo=1`,
    };
  },
};

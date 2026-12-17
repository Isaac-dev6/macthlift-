/**
 * Payment integration point.
 *
 * The rest of the app only talks to a PaymentProvider. Stripe, Paddle or
 * Lemon Squeezy will each be one file implementing this interface, chosen in
 * ./index.ts. No real provider is connected yet.
 */
export type CheckoutInput = {
  analysisId: string;
  locale: "fr" | "en";
  email: string;
};

export type CheckoutResult = {
  /** Where to send the user: the provider's hosted checkout, or our own page. */
  redirectUrl: string;
};

export interface PaymentProvider {
  readonly id: string;
  createCheckout(input: CheckoutInput): Promise<CheckoutResult>;
}

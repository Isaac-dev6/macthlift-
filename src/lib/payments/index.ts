import { demoPaymentProvider } from "./demo";
import type { PaymentProvider } from "./types";

/** The single place where the payment provider is chosen. */
export function getPaymentProvider(): PaymentProvider {
  return demoPaymentProvider;
}

export type { PaymentProvider, CheckoutInput, CheckoutResult } from "./types";

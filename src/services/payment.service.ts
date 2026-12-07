import http from "@/lib/http";
import { ENDPOINTS } from "@/lib/endpoints";


export type CreatePaymentIntentParams = {
  amount: number;          // in paise (INR smallest unit), e.g. 100 = ₹1
  currency?: string;       // default "inr"
  metadata?: Record<string, string>;
};

export type PaymentIntentResponse = {
  clientSecret: string;
  id: string;
};

export type ConfirmPaymentParams = {
  paymentIntentId: string;
  paymentMethodId: string;
};

export type ConfirmPaymentResponse = {
  status: string;
};

export type RefundParams = {
  paymentIntentId: string;
  amount?: number;         // omit for full refund
};

export type RefundResponse = {
  refundId: string;
  status: string;
};

/* ── API calls ─────────────────────────────────────────────────── */

/**
 * Create a Stripe PaymentIntent.
 * Returns `clientSecret` needed by the Stripe SDK on the client.
 */
export async function createPaymentIntent(
  params: CreatePaymentIntentParams
): Promise<PaymentIntentResponse> {
  const { data } = await http.post<PaymentIntentResponse>(
    ENDPOINTS.stripe.createPaymentIntent,
    {
      amount:   params.amount,
      currency: params.currency ?? "inr",
      metadata: params.metadata ?? {},
    }
  );
  return data;
}

/**
 * Confirm an existing PaymentIntent with a payment method.
 */
export async function confirmPayment(
  params: ConfirmPaymentParams
): Promise<ConfirmPaymentResponse> {
  const { data } = await http.post<ConfirmPaymentResponse>(
    ENDPOINTS.stripe.confirmPayment,
    params
  );
  return data;
}

/**
 * Fetch a PaymentIntent by ID.
 */
export async function getPaymentIntent(id: string): Promise<unknown> {
  const { data } = await http.get(ENDPOINTS.stripe.getPaymentIntent(id));
  return data;
}

/**
 * Refund a payment — partial if `amount` is provided, full otherwise.
 */
export async function refundPayment(
  params: RefundParams
): Promise<RefundResponse> {
  const { data } = await http.post<RefundResponse>(
    ENDPOINTS.stripe.refund,
    params
  );
  return data;
}

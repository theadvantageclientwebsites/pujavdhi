export const ENDPOINTS = {
  health: {
    ping: "/ping",
  },

  stripe: {
    createPaymentIntent: "/api/stripe/create-payment-intent",
    confirmPayment:      "/api/stripe/confirm-payment",
    getPaymentIntent:    (id: string) => `/api/stripe/payment-intent/${id}`,
    refund:              "/api/stripe/refund",
  },
} as const;

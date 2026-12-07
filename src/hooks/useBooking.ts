"use client";

/**
 * useBooking — orchestrates the full booking flow:
 *   1. ping()                → wakes the server
 *   2. createPaymentIntent() → gets clientSecret from backend
 *   3. Stripe Elements       → user enters card details (handled in PaymentPanel)
 *   4. stripe.confirmPayment → Stripe confirms the card
 *
 * Steps: idle → pinging → ready_for_form → submitting → payment_panel → paid | error
 */

import { useState, useCallback } from "react";
import { ping } from "@/services/health.service";
import { createPaymentIntent, type PaymentIntentResponse } from "@/services/payment.service";
import type { PujaService } from "@/config/services";

export type BookingStep =
  | "idle"
  | "pinging"
  | "ready_for_form"
  | "submitting"
  | "payment_panel"   // clientSecret ready — show Stripe card form
  | "paid"            // payment confirmed successfully
  | "error";

export type BookingFormData = {
  name:    string;
  phone:   string;
  email:   string;
  date:    string;
  message: string;
};

export type UseBookingReturn = {
  step:          BookingStep;
  errorMessage:  string | null;
  paymentIntent: PaymentIntentResponse | null;
  formData:      BookingFormData;
  setFormData:   (data: BookingFormData) => void;
  startBooking:  () => Promise<void>;
  submitBooking: () => Promise<void>;
  setStep:       (step: BookingStep) => void;
  setError:      (msg: string) => void;
  reset:         () => void;
};

const INITIAL_FORM: BookingFormData = {
  name:    "",
  phone:   "",
  email:   "",
  date:    "",
  message: "",
};

export function useBooking(service: PujaService): UseBookingReturn {
  const [step,          setStep]          = useState<BookingStep>("idle");
  const [errorMessage,  setErrorMessage]  = useState<string | null>(null);
  const [paymentIntent, setPaymentIntent] = useState<PaymentIntentResponse | null>(null);
  const [formData,      setFormData]      = useState<BookingFormData>(INITIAL_FORM);

  const setError = useCallback((msg: string) => {
    setErrorMessage(msg);
    setStep("error");
  }, []);

  /* Step 1 — ping to wake server */
  const startBooking = useCallback(async () => {
    setStep("pinging");
    setErrorMessage(null);
    try {
      await ping();
      setStep("ready_for_form");
    } catch {
      setError("Server is warming up. Please try again in a moment.");
    }
  }, [setError]);

  /* Step 2 — create PaymentIntent, then show Stripe card panel */
  const submitBooking = useCallback(async () => {
    if (step !== "ready_for_form") return;
    setStep("submitting");
    setErrorMessage(null);

    try {
      const intent = await createPaymentIntent({
        amount:   service.amount,
        currency: "inr",
        metadata: {
          serviceName: service.title,
          userName:    formData.name,
          userPhone:   formData.phone,
          userEmail:   formData.email,
          pujaDate:    formData.date,
        },
      });
      setPaymentIntent(intent);
      setStep("payment_panel");     // ← open Stripe card UI
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Payment setup failed. Please try again."
      );
    }
  }, [step, service, formData, setError]);

  const reset = useCallback(() => {
    setStep("idle");
    setErrorMessage(null);
    setPaymentIntent(null);
    setFormData(INITIAL_FORM);
  }, []);

  return {
    step,
    errorMessage,
    paymentIntent,
    formData,
    setFormData,
    startBooking,
    submitBooking,
    setStep,
    setError,
    reset,
  };
}

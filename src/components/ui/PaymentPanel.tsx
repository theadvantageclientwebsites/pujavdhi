"use client";

/**
 * PaymentPanel — renders Stripe Elements card form.
 * Receives clientSecret from the already-created PaymentIntent.
 * On success calls onPaid(), on failure calls onError(message).
 */

import { useState } from "react";
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { RiLoader4Line, RiShieldCheckLine, RiArrowRightLine, RiLockLine } from "react-icons/ri";
import { getStripe } from "@/lib/stripe";
import type { PujaService } from "@/config/services";
import type { BookingFormData } from "@/hooks/useBooking";

/* ── Stripe appearance — matches brand ─────────────────────── */
const STRIPE_APPEARANCE = {
  theme: "stripe" as const,
  variables: {
    colorPrimary:       "#FF6A00",
    colorBackground:    "#ffffff",
    colorText:          "#1a1a1a",
    colorDanger:        "#ef4444",
    fontFamily:         "inherit",
    borderRadius:       "8px",
    spacingUnit:        "4px",
  },
  rules: {
    ".Input": {
      border:    "1px solid #E8D5C4",
      boxShadow: "none",
      padding:   "10px 12px",
      fontSize:  "13px",
    },
    ".Input:focus": {
      border:    "1px solid #FF6A00",
      boxShadow: "0 0 0 3px rgba(255,106,0,0.15)",
    },
    ".Label": {
      fontSize:   "13px",
      fontWeight: "600",
      color:      "#1a1a1a",
    },
    ".Error": {
      fontSize: "12px",
      color:    "#ef4444",
    },
  },
};

/* ── Inner form — must be inside <Elements> ─────────────────── */
function StripeCardForm({
  service,
  formData,
  onPaid,
  onError,
}: {
  service:  PujaService;
  formData: BookingFormData;
  onPaid:   () => void;
  onError:  (msg: string) => void;
}) {
  const stripe   = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) return;   // Stripe.js not loaded yet

    setProcessing(true);
    setLocalError(null);

    // confirmPayment submits card details directly to Stripe — card data
    // never touches our server (PCI compliant).
    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        // After 3D Secure redirect, Stripe returns here
        return_url: `${window.location.origin}/checkout/success`,
        payment_method_data: {
          billing_details: {
            name:  formData.name,
            email: formData.email,
            phone: formData.phone,
          },
        },
      },
      // Don't redirect if payment succeeds without 3DS
      redirect: "if_required",
    });

    if (error) {
      const msg =
        error.type === "card_error" || error.type === "validation_error"
          ? (error.message ?? "Card declined. Please check your details.")
          : "Payment failed. Please try again.";
      setLocalError(msg);
      onError(msg);
      setProcessing(false);
    } else {
      // Payment succeeded without redirect (no 3DS required)
      onPaid();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">

      {/* Amount summary */}
      <div className="flex items-center justify-between bg-[#FDF3EB] rounded-xl px-4 py-3">
        <div>
          <p className="text-[12px] font-semibold text-[#1a1a1a]">{service.title}</p>
          <p className="text-[11px] text-[#4b5563] mt-0.5">Booked for {formData.date}</p>
        </div>
        <p className="text-[16px] font-bold text-[#FF6A00]">
          ₹{(service.amount / 100).toLocaleString("en-IN")}
        </p>
      </div>

      {/* Stripe Payment Element — renders card / UPI / wallets */}
      <div>
        <label className="text-[13px] font-semibold text-[#1a1a1a] mb-2 block">
          Payment Details
        </label>
        <PaymentElement
          options={{
            layout: "tabs",
            paymentMethodOrder: ["card", "upi"],
          }}
        />
      </div>

      {/* Local card error */}
      {localError && (
        <p className="text-[12px] text-red-500 font-medium">{localError}</p>
      )}

      <button
        type="submit"
        disabled={!stripe || !elements || processing}
        className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF6A00] px-6 py-3 text-[14px] font-bold text-white shadow-sm hover:bg-[#e55f00] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {processing ? (
          <><RiLoader4Line className="animate-spin" /> Processing Payment…</>
        ) : (
          <><RiLockLine /> Pay ₹{(service.amount / 100).toLocaleString("en-IN")} <RiArrowRightLine /></>
        )}
      </button>

      {/* Trust badges */}
      <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-[#999]">
        <span className="flex items-center gap-1"><RiShieldCheckLine className="text-[#FF6A00]" /> 256-bit SSL</span>
        <span className="flex items-center gap-1"><RiShieldCheckLine className="text-[#FF6A00]" /> PCI DSS Compliant</span>
        <span className="flex items-center gap-1"><RiShieldCheckLine className="text-[#FF6A00]" /> Powered by Stripe</span>
      </div>
    </form>
  );
}

/* ── Exported wrapper — provides Elements context ───────────── */
export default function PaymentPanel({
  clientSecret,
  service,
  formData,
  onPaid,
  onError,
}: {
  clientSecret: string;
  service:      PujaService;
  formData:     BookingFormData;
  onPaid:       () => void;
  onError:      (msg: string) => void;
}) {
  return (
    <Elements
      stripe={getStripe()}
      options={{
        clientSecret,
        appearance: STRIPE_APPEARANCE,
        locale: "en",
      }}
    >
      <StripeCardForm
        service={service}
        formData={formData}
        onPaid={onPaid}
        onError={onError}
      />
    </Elements>
  );
}

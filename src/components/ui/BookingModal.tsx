"use client";

/**
 * BookingModal — entire booking flow in one modal overlay.
 * Rendered via createPortal → always full-screen, never clipped by parent.
 *
 * Steps (all inside the modal):
 *   pinging       → "Connecting to server…" spinner
 *   form          → user details form
 *   submitting    → "Setting up payment…" spinner (form locked)
 *   payment       → Stripe card form
 *   paid          → success screen
 *   error         → error screen with retry
 */

import { useState, useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import {
  RiCloseLine,
  RiLoader4Line,
  RiArrowRightLine,
  RiCheckLine,
  RiErrorWarningLine,
  RiShieldCheckLine,
  RiLockLine,
  RiUserLine,
  RiPhoneLine,
  RiMailLine,
  RiCalendarLine,
  RiArrowLeftLine,
} from "react-icons/ri";
import { getStripe } from "@/lib/stripe";
import { ping } from "@/services/health.service";
import { createPaymentIntent } from "@/services/payment.service";
import type { PujaService } from "@/config/services";

/* ── Types ───────────────────────────────────────────────────── */
type Step = "pinging" | "form" | "submitting" | "payment" | "paid" | "error";

type FormData = {
  name:  string;
  phone: string;
  email: string;
  date:  string;
};

/* ── Stripe appearance ───────────────────────────────────────── */
const STRIPE_APPEARANCE = {
  theme: "stripe" as const,
  variables: {
    colorPrimary:    "#FF6A00",
    colorBackground: "#ffffff",
    colorText:       "#1a1a1a",
    colorDanger:     "#ef4444",
    fontFamily:      "inherit",
    borderRadius:    "8px",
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
    ".Label": { fontSize: "13px", fontWeight: "600", color: "#1a1a1a" },
    ".Error": { fontSize: "12px" },
  },
};

/* ── Stripe card form (inner) ─────────────────────────────────── */
function StripeForm({
  service,
  formData,
  onPaid,
  onError,
  currency = "gbp",
}: {
  service:   PujaService;
  formData:  FormData;
  onPaid:    () => void;
  onError:   (msg: string) => void;
  currency?: "inr" | "gbp";
}) {
  const stripe      = useStripe();
  const elements    = useElements();
  const [busy, setBusy]           = useState(false);
  const [cardError, setCardError] = useState<string | null>(null);
  const fmtAmt = (p: number) => currency === "gbp"
    ? `£${p / 100}`
    : `₹${p / 100}`;

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setBusy(true);
    setCardError(null);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/checkout/success`,
        payment_method_data: {
          billing_details: {
            name:  formData.name,
            email: formData.email,
            phone: formData.phone,
          },
        },
      },
      redirect: "if_required",
    });

    if (error) {
      const msg =
        error.type === "card_error" || error.type === "validation_error"
          ? (error.message ?? "Card declined.")
          : "Payment failed. Please try again.";
      setCardError(msg);
      setBusy(false);
      onError(msg);
    } else {
      onPaid();
    }
  };

  return (
    <form onSubmit={handlePay} className="flex flex-col gap-5">
      {/* Amount pill */}
      <div className="flex items-center justify-between bg-[#FDF3EB] rounded-xl px-4 py-3">
        <div>
          <p className="text-[13px] font-semibold text-[#1a1a1a]">{service.title}</p>
          <p className="text-[11px] text-[#4b5563] mt-0.5">{formData.date}</p>
        </div>
        <p className="text-[16px] font-bold text-[#FF6A00]">
          {fmtAmt(service.amount)}
        </p>
      </div>

      <PaymentElement options={{ layout: "tabs", paymentMethodOrder: ["card", "upi"] }} />

      {cardError && (
        <p className="text-[12px] text-red-500 font-medium flex items-center gap-1.5">
          <RiErrorWarningLine /> {cardError}
        </p>
      )}

      <button
        type="submit"
        disabled={!stripe || !elements || busy}
        className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF6A00] px-6 py-3 text-[14px] font-bold text-white hover:bg-[#e55f00] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {busy
          ? <><RiLoader4Line className="animate-spin" /> Processing…</>
          : <><RiLockLine /> Pay {fmtAmt(service.amount)} <RiArrowRightLine /></>
        }
      </button>

      <div className="flex flex-wrap justify-center gap-4 text-[11px] text-[#999]">
        <span className="flex items-center gap-1"><RiShieldCheckLine className="text-[#FF6A00]" /> 256-bit SSL</span>
        <span className="flex items-center gap-1"><RiShieldCheckLine className="text-[#FF6A00]" /> PCI DSS</span>
        <span className="flex items-center gap-1"><RiShieldCheckLine className="text-[#FF6A00]" /> Stripe</span>
      </div>
    </form>
  );
}

/* ── Input helper ─────────────────────────────────────────────── */
function Field({
  icon, label, type = "text", value, onChange, required, placeholder, disabled, min,
}: {
  icon: React.ReactNode; label: string; type?: string;
  value: string; onChange: (v: string) => void;
  required?: boolean; placeholder?: string; disabled?: boolean; min?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[12px] font-semibold text-[#1a1a1a]">
        {label} {required && <span className="text-[#FF6A00]">*</span>}
      </label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#FF6A00] text-[15px]">{icon}</span>
        <input
          type={type} value={value} required={required}
          placeholder={placeholder} disabled={disabled} min={min}
          onChange={(e) => onChange(e.target.value)}
          className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-[#E8D5C4] bg-white text-[13px] text-[#1a1a1a] placeholder-[#bbb] outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 transition disabled:opacity-50"
        />
      </div>
    </div>
  );
}

/* ── Min date helper — today + 2 days ───────────────────────── */
function getMinDate() {
  const d = new Date();
  d.setDate(d.getDate() + 2);
  return d.toISOString().split("T")[0];
}

/* ── Main modal component ─────────────────────────────────────── */
export default function BookingModal({
  service,
  onClose,
  currency = "gbp",
}: {
  service:   PujaService;
  onClose:   () => void;
  currency?: "inr" | "gbp";
}) {
  const [step, setStep]                   = useState<Step>("pinging");
  const [errorMsg, setErrorMsg]           = useState<string | null>(null);
  const [clientSecret, setClientSecret]   = useState<string | null>(null);
  const [form, setForm]                   = useState<FormData>({ name: "", phone: "", email: "", date: "" });
  const overlayRef                        = useRef<HTMLDivElement>(null);

  /* Lock body scroll while open */
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  /* Close on overlay click */
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) onClose();
  };

  /* Step 1 — ping on mount */
  useEffect(() => {
    ping()
      .then(() => setStep("form"))
      .catch(() => {
        setErrorMsg("Server is warming up. Please try again in a moment.");
        setStep("error");
      });
  }, []);

  /* Step 2 — submit form → create payment intent */
  const handleFormSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setStep("submitting");

    try {
      const intent = await createPaymentIntent({
        amount:   service.amount,
        currency: currency,
        metadata: {
          serviceName: service.title,
          userName:    form.name,
          userPhone:   form.phone,
          userEmail:   form.email,
          pujaDate:    form.date,
        },
      });
      setClientSecret(intent.clientSecret);
      setStep("payment");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to set up payment. Please try again.");
      setStep("error");
    }
  }, [form, service]);

  const reset = () => {
    setStep("pinging");
    setErrorMsg(null);
    setClientSecret(null);
    ping()
      .then(() => setStep("form"))
      .catch(() => { setErrorMsg("Still warming up. Please try again."); setStep("error"); });
  };

  /* ── Modal shell ── */
  const modal = (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-[9999] bg-black/50 backdrop-blur-sm flex items-center justify-center px-4 py-6"
    >
      <div className="relative w-full max-w-[460px] bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">

        {/* Header */}
        <div className="bg-gradient-to-r from-[#FF6A00] to-[#e55f00] px-6 py-4 flex items-center justify-between flex-shrink-0">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-white/70">
              {step === "paid" ? "Booking Confirmed" : step === "payment" ? "Secure Payment" : "Book Puja"}
            </p>
            <h2 className="text-[17px] font-bold text-white">{service.title}</h2>
          </div>
          <button onClick={onClose} aria-label="Close" className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition flex-shrink-0">
            <RiCloseLine size={18} />
          </button>
        </div>

        {/* Body — scrollable */}
        <div className="flex-1 overflow-y-auto p-6">

          {/* ── PINGING ── */}
          {step === "pinging" && (
            <div className="flex flex-col items-center gap-4 py-8 text-center">
              <div className="w-14 h-14 rounded-full bg-[#FFF0E6] flex items-center justify-center">
                <RiLoader4Line className="text-[#FF6A00] text-[28px] animate-spin" />
              </div>
              <p className="text-[15px] font-bold text-[#1a1a1a]">Connecting to server…</p>
              <p className="text-[13px] text-[#4b5563]">Just a moment.</p>
            </div>
          )}

          {/* ── FORM ── */}
          {(step === "form" || step === "submitting") && (
            <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
              <Field icon={<RiUserLine />}     label="Full Name"      value={form.name}  onChange={(v) => setForm({ ...form, name: v })}  required placeholder="Your full name"      disabled={step === "submitting"} />
              <Field icon={<RiPhoneLine />}    label="Phone"          value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} required placeholder="+91 XXXXX XXXXX"    disabled={step === "submitting"} />
              <Field icon={<RiMailLine />}     label="Email"          value={form.email} onChange={(v) => setForm({ ...form, email: v })} required type="email" placeholder="you@email.com" disabled={step === "submitting"} />
              <Field icon={<RiCalendarLine />} label="Preferred Date" value={form.date}  onChange={(v) => setForm({ ...form, date: v })}  required type="date" min={getMinDate()}                    disabled={step === "submitting"} />

              <button
                type="submit"
                disabled={step === "submitting"}
                className="mt-1 w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF6A00] px-6 py-3 text-[14px] font-bold text-white hover:bg-[#e55f00] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {step === "submitting"
                  ? <><RiLoader4Line className="animate-spin" /> Setting up payment…</>
                  : <>Continue to Payment <RiArrowRightLine /></>
                }
              </button>
              <p className="text-center text-[11px] text-[#999] flex items-center justify-center gap-1">
                <RiShieldCheckLine className="text-[#FF6A00]" /> Payments secured by Stripe
              </p>
            </form>
          )}

          {/* ── PAYMENT (Stripe Elements) ── */}
          {step === "payment" && clientSecret && (
            <Elements stripe={getStripe()} options={{ clientSecret, appearance: STRIPE_APPEARANCE, locale: "en" }}>
              <div className="flex flex-col gap-4">
                <button onClick={() => setStep("form")} className="flex items-center gap-1 text-[12px] text-[#999] hover:text-[#FF6A00] transition-colors w-fit">
                  <RiArrowLeftLine /> Edit details
                </button>
                <StripeForm
                  service={service}
                  formData={form}
                  onPaid={() => setStep("paid")}
                  onError={(msg) => { setErrorMsg(msg); setStep("error"); }}
                  currency={currency}
                />
              </div>
            </Elements>
          )}

          {/* ── PAID ── */}
          {step === "paid" && (
            <div className="flex flex-col items-center gap-5 py-4 text-center">
              <div className="w-16 h-16 rounded-full bg-[#FFF0E6] border-4 border-[#FF6A00]/30 flex items-center justify-center">
                <RiCheckLine className="text-[#FF6A00] text-[32px]" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF6A00] mb-1">Payment Successful</p>
                <h3 className="text-[20px] font-bold text-[#1a1a1a]">Puja Booked!</h3>
                <p className="text-[13px] text-[#4b5563] mt-2">Our team will contact you shortly to confirm your puja details.</p>
              </div>
              <div className="w-full bg-[#FDF3EB] rounded-xl p-4 text-left flex flex-col gap-1.5">
                <p className="text-[12px] text-[#4b5563]"><span className="font-semibold">Name:</span> {form.name}</p>
                <p className="text-[12px] text-[#4b5563]"><span className="font-semibold">Service:</span> {service.title}</p>
                <p className="text-[12px] text-[#4b5563]"><span className="font-semibold">Date:</span> {form.date}</p>
                <p className="text-[12px] text-[#4b5563]"><span className="font-semibold">Amount:</span> {currency === "gbp" ? `£${service.amount / 100}` : `₹${service.amount / 100}`}</p>
              </div>
              <button onClick={onClose} className="w-full rounded-lg bg-[#FF6A00] px-6 py-3 text-[14px] font-bold text-white hover:bg-[#e55f00] transition-colors">
                Done
              </button>
            </div>
          )}

          {/* ── ERROR ── */}
          {step === "error" && (
            <div className="flex flex-col items-center gap-5 py-4 text-center">
              <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center">
                <RiErrorWarningLine className="text-red-400 text-[28px]" />
              </div>
              <div>
                <p className="text-[15px] font-bold text-[#1a1a1a]">Something went wrong</p>
                <p className="text-[13px] text-[#4b5563] mt-2">{errorMsg ?? "An unexpected error occurred."}</p>
              </div>
              <div className="flex gap-3 w-full">
                <button onClick={reset} className="flex-1 rounded-lg bg-[#FF6A00] px-4 py-2.5 text-[13px] font-bold text-white hover:bg-[#e55f00] transition-colors">
                  Try Again
                </button>
                <button onClick={onClose} className="flex-1 rounded-lg border border-[#E8D5C4] px-4 py-2.5 text-[13px] font-bold text-[#4b5563] hover:bg-[#FDF3EB] transition-colors">
                  Cancel
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
}

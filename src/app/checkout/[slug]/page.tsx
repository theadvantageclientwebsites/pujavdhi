"use client";

export const dynamic = "force-dynamic";

import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { use } from "react";
import {
  RiArrowRightLine,
  RiArrowLeftLine,
  RiCheckLine,
  RiLoader4Line,
  RiErrorWarningLine,
  RiCalendarLine,
  RiUserLine,
  RiPhoneLine,
  RiMailLine,
  RiMessage2Line,
  RiShieldCheckLine,
  RiFlowerLine,
} from "react-icons/ri";
import { PUJA_SERVICES } from "@/config/services";
import { useBooking, type BookingFormData } from "@/hooks/useBooking";
import dynamic from "next/dynamic";

// Dynamically import PaymentPanel so Stripe JS only loads when needed
const PaymentPanel = dynamic(() => import("@/components/ui/PaymentPanel"), {
  ssr: false,
  loading: () => (
    <div className="flex justify-center py-10">
      <RiLoader4Line className="text-[#FF6A00] text-[32px] animate-spin" />
    </div>
  ),
});

/* ── Input helper ───────────────────────────────────────────── */
function InputField({
  icon, label, type = "text", name, value, onChange, required, placeholder,
}: {
  icon: React.ReactNode; label: string; type?: string;
  name: keyof BookingFormData; value: string;
  onChange: (val: string) => void; required?: boolean; placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[13px] font-semibold text-[#1a1a1a]">
        {label} {required && <span className="text-[#FF6A00]">*</span>}
      </label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#FF6A00] text-[16px]">{icon}</span>
        <input
          type={type} name={name} value={value} required={required} placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-[#E8D5C4] bg-white text-[13px] font-medium text-[#1a1a1a] placeholder-[#aaa] outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 transition"
        />
      </div>
    </div>
  );
}

/* ── Page shell ─────────────────────────────────────────────── */
export default function CheckoutPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const service  = PUJA_SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const { step, errorMessage, paymentIntent, formData, setFormData,
          startBooking, submitBooking, setStep, setError, reset } = useBooking(service);

  const updateField = (field: keyof BookingFormData) => (val: string) =>
    setFormData({ ...formData, [field]: val });

  /* ══ IDLE ══════════════════════════════════════════════════ */
  if (step === "idle" || step === "pinging") {
    return (
      <>
        <main className="min-h-[70vh] w-full bg-[#FDF3EB] flex items-center justify-center px-6 py-16">
          <div className="w-full max-w-[460px] bg-white rounded-2xl shadow-xl border border-[#F0E8DF] p-8 flex flex-col items-center text-center gap-5">
            <div className="w-16 h-16 rounded-full bg-[#FFF0E6] border-2 border-[#FF6A00]/20 flex items-center justify-center">
              <RiFlowerLine className="text-[#FF6A00] text-[28px]" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF6A00] mb-1">{service.eyebrow}</p>
              <h1 className="text-[22px] font-bold text-[#1a1a1a]">{service.title}</h1>
              <p className="text-[13px] font-medium text-[#4b5563] mt-2">{service.deity}</p>
            </div>
            <Image src={service.image} alt={service.title} width={280} height={180} className="rounded-xl object-cover w-full" />
            <div className="w-full bg-[#FDF3EB] rounded-xl p-4 text-left">
              <p className="text-[12px] text-[#4b5563] font-medium leading-relaxed">{service.description.slice(0, 160)}…</p>
            </div>
            <button onClick={startBooking} disabled={step === "pinging"}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF6A00] px-6 py-3 text-[14px] font-bold text-white shadow-sm hover:bg-[#e55f00] transition-colors disabled:opacity-60">
              Book Now <RiArrowRightLine />
            </button>
            <Link href={`/puja-services/vedic-puja/${slug}`} className="text-[12px] font-medium text-[#999] hover:text-[#FF6A00] transition-colors flex items-center gap-1">
              <RiArrowLeftLine /> Back to details
            </Link>
          </div>
        </main>

        {/* Pinging modal overlay */}
        {step === "pinging" && (
          <div className="fixed inset-0 z-[9999] bg-black/40 backdrop-blur-sm flex items-center justify-center px-6">
            <div className="bg-white rounded-2xl shadow-2xl p-8 flex flex-col items-center gap-5 max-w-[320px] w-full">
              <div className="w-16 h-16 rounded-full bg-[#FFF0E6] flex items-center justify-center">
                <RiLoader4Line className="text-[#FF6A00] text-[32px] animate-spin" />
              </div>
              <div className="text-center">
                <p className="text-[16px] font-bold text-[#1a1a1a]">Connecting to server…</p>
                <p className="text-[13px] text-[#4b5563] mt-1">Waking up our backend, just a moment.</p>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  /* ══ ERROR ════════════════════════════════════════════════ */
  if (step === "error") {
    return (
      <main className="min-h-[70vh] w-full bg-[#FDF3EB] flex items-center justify-center px-6">
        <div className="w-full max-w-[420px] bg-white rounded-2xl shadow-xl border border-red-100 p-8 flex flex-col items-center text-center gap-5">
          <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center">
            <RiErrorWarningLine className="text-red-500 text-[28px]" />
          </div>
          <div>
            <p className="text-[16px] font-bold text-[#1a1a1a]">Something went wrong</p>
            <p className="text-[13px] text-[#4b5563] mt-2">{errorMessage}</p>
          </div>
          <button onClick={reset}
            className="w-full rounded-lg bg-[#FF6A00] px-6 py-3 text-[14px] font-bold text-white hover:bg-[#e55f00] transition-colors">
            Try Again
          </button>
        </div>
      </main>
    );
  }

  /* ══ PAID (non-redirect success) ══════════════════════════ */
  if (step === "paid") {
    return (
      <main className="min-h-[70vh] w-full bg-[#FDF3EB] flex items-center justify-center px-6">
        <div className="w-full max-w-[460px] bg-white rounded-2xl shadow-xl border border-[#F0E8DF] p-10 flex flex-col items-center text-center gap-6">
          <div className="w-20 h-20 rounded-full bg-[#FFF0E6] border-4 border-[#FF6A00]/30 flex items-center justify-center">
            <RiCheckLine className="text-[#FF6A00] text-[36px]" />
          </div>
          <Image src="/om_icon.png" alt="Om" width={55} height={24} className="object-contain opacity-60" />
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF6A00] mb-1">Payment Successful</p>
            <h2 className="text-[22px] font-bold text-[#1a1a1a]">Your Puja is Booked!</h2>
            <p className="text-[13px] text-[#4b5563] mt-2">Our team will contact you shortly to confirm your puja details.</p>
          </div>
          <div className="w-full bg-[#FDF3EB] rounded-xl p-4 text-left flex flex-col gap-2">
            <p className="text-[12px] font-semibold text-[#1a1a1a]">Booking Summary</p>
            <p className="text-[12px] text-[#4b5563]"><span className="font-semibold">Name:</span> {formData.name}</p>
            <p className="text-[12px] text-[#4b5563]"><span className="font-semibold">Service:</span> {service.title}</p>
            <p className="text-[12px] text-[#4b5563]"><span className="font-semibold">Date:</span> {formData.date}</p>
            <p className="text-[12px] text-[#4b5563]"><span className="font-semibold">Amount:</span> ₹{(service.amount / 100).toLocaleString("en-IN")}</p>
          </div>
          {paymentIntent?.id && (
            <p className="text-[11px] text-[#999]">Ref: <span className="font-mono text-[#FF6A00]">{paymentIntent.id}</span></p>
          )}          <div className="flex items-center gap-2 text-[11px] text-[#999]">
            <RiShieldCheckLine className="text-[#FF6A00]" /> Secured by Stripe
          </div>
          <div className="flex gap-3 flex-wrap justify-center">
            <Link href="/" className="rounded-lg bg-[#FF6A00] px-6 py-3 text-[14px] font-bold text-white hover:bg-[#e55f00] transition-colors">Back to Home</Link>
            <Link href="/puja-services/vedic-puja" className="rounded-lg border border-[#FF6A00] bg-white px-6 py-3 text-[14px] font-bold text-[#FF6A00] hover:bg-[#FFF0E6] transition-colors">More Pujas</Link>
          </div>
        </div>
      </main>
    );
  }

  /* ══ STRIPE PAYMENT PANEL ═════════════════════════════════ */
  if (step === "payment_panel" && paymentIntent?.clientSecret) {
    return (
      <main className="min-h-[70vh] w-full bg-[#FDF3EB] flex items-center justify-center px-6 py-14">
        <div className="w-full max-w-[520px] bg-white rounded-2xl shadow-xl border border-[#F0E8DF] overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#FF6A00] to-[#e55f00] px-7 py-5">
            <p className="text-[11px] font-bold uppercase tracking-widest text-white/70 mb-1">Secure Payment</p>
            <h1 className="text-[20px] font-bold text-white">{service.title}</h1>
            <p className="text-[12px] text-white/70 mt-0.5">{formData.name} · {formData.date}</p>
          </div>
          <div className="p-7">
            <PaymentPanel
              clientSecret={paymentIntent.clientSecret}
              service={service}
              formData={formData}
              onPaid={() => setStep("paid")}
              onError={(msg) => setError(msg)}
            />
          </div>
          <div className="px-7 pb-5">
            <button onClick={() => setStep("ready_for_form")}
              className="text-[12px] text-[#999] hover:text-[#FF6A00] transition-colors flex items-center gap-1">
              <RiArrowLeftLine /> Edit booking details
            </button>
          </div>
        </div>
      </main>
    );
  }

  /* ══ BOOKING FORM ═════════════════════════════════════════ */
  return (
    <main className="min-h-[70vh] w-full bg-[#FDF3EB] flex items-center justify-center px-6 py-14">
      <div className="w-full max-w-[520px] bg-white rounded-2xl shadow-xl border border-[#F0E8DF] overflow-hidden">
        <div className="bg-gradient-to-r from-[#FF6A00] to-[#e55f00] px-7 py-5">
          <p className="text-[11px] font-bold uppercase tracking-widest text-white/70 mb-1">{service.eyebrow}</p>
          <h1 className="text-[20px] font-bold text-white">{service.title}</h1>
          <p className="text-[12px] text-white/70 mt-0.5">{service.deity}</p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); submitBooking(); }} className="p-7 flex flex-col gap-5">
          <InputField icon={<RiUserLine />}     label="Full Name"       name="name"    value={formData.name}    onChange={updateField("name")}    required placeholder="Your full name" />
          <InputField icon={<RiPhoneLine />}    label="Phone"           name="phone"   value={formData.phone}   onChange={updateField("phone")}   required placeholder="+91 XXXXX XXXXX" />
          <InputField icon={<RiMailLine />}     label="Email"           name="email"   value={formData.email}   onChange={updateField("email")}   required type="email" placeholder="you@email.com" />
          <InputField icon={<RiCalendarLine />} label="Preferred Date"  name="date"    value={formData.date}    onChange={updateField("date")}    required type="date" />
          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-semibold text-[#1a1a1a]">Message <span className="text-[#999] font-normal">(optional)</span></label>
            <div className="relative">
              <RiMessage2Line className="absolute left-3 top-3 text-[#FF6A00] text-[16px]" />
              <textarea name="message" value={formData.message} onChange={(e) => updateField("message")(e.target.value)}
                placeholder="Any specific requirements…" rows={3}
                className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-[#E8D5C4] bg-white text-[13px] font-medium text-[#1a1a1a] placeholder-[#aaa] outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 transition resize-none" />
            </div>
          </div>
          <button type="submit" disabled={step === "submitting"}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF6A00] px-6 py-3 text-[14px] font-bold text-white shadow-sm hover:bg-[#e55f00] transition-colors disabled:opacity-60 disabled:cursor-not-allowed">
            {step === "submitting"
              ? <><RiLoader4Line className="animate-spin" /> Setting up payment…</>
              : <>Continue to Payment <RiArrowRightLine /></>}
          </button>
          <div className="flex items-center justify-center gap-2 text-[11px] text-[#999]">
            <RiShieldCheckLine className="text-[#FF6A00]" /> Payments secured by Stripe
          </div>
        </form>
      </div>
    </main>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  RiArrowRightSLine,
  RiArrowRightLine,
  RiArrowLeftLine,
  RiFlowerLine,
  RiCheckLine,
  RiCalendarLine,
  RiUserLine,
  RiPhoneLine,
  RiMailLine,
  RiMessage2Line,
  RiShieldCheckLine,
  RiLoader4Line,
  RiErrorWarningLine,
  RiSparkling2Line,
} from "react-icons/ri";
import type { DaanService, DaanPackage } from "@/config/daanPunya";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import { ping } from "@/services/health.service";
import { createPaymentIntent, type PaymentIntentResponse } from "@/services/payment.service";

const PaymentPanel = dynamic(() => import("@/components/ui/PaymentPanel"), {
  ssr: false,
  loading: () => (
    <div className="flex justify-center py-10">
      <RiLoader4Line className="text-[#FF6A00] text-[32px] animate-spin" />
    </div>
  ),
});

/* ── Fake PujaService adapter so PaymentPanel is reusable ───── */
function toServiceAdapter(service: DaanService, pkg: DaanPackage) {
  return {
    id: service.id,
    slug: service.slug,
    eyebrow: service.eyebrow,
    title: `${service.title} — ${pkg.label}`,
    deity: service.eyebrow,
    description: service.description,
    benefits: service.benefits,
    benefitChips: [],
    whenToPerform: "",
    ceremonyInvolves: "",
    pujasamagri: "",
    mantras: "",
    image: service.image,
    amount: pkg.amount,
  };
}

/* ── Input helper ── */
function InputField({
  icon, label, type = "text", name, value, onChange, required, placeholder,
}: {
  icon: React.ReactNode; label: string; type?: string;
  name: string; value: string;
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

type Step = "idle" | "pinging" | "ready_for_form" | "submitting" | "payment_panel" | "paid" | "error";
type FormData = { name: string; phone: string; email: string; date: string; message: string };
const INIT: FormData = { name: "", phone: "", email: "", date: "", message: "" };

type Props = {
  service:     DaanService;
  prevService: DaanService | null;
  nextService: DaanService | null;
};

export default function DaanPunyaDetailClient({ service, prevService, nextService }: Props) {
  const [selectedPkg,  setSelectedPkg]  = useState<DaanPackage>(service.packages[0]);
  const [step,         setStep]         = useState<Step>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [paymentIntent,setPaymentIntent]= useState<PaymentIntentResponse | null>(null);
  const [formData,     setFormData]     = useState<FormData>(INIT);

  const adapted = toServiceAdapter(service, selectedPkg);

  const setError = (msg: string) => { setErrorMessage(msg); setStep("error"); };
  const reset    = () => { setStep("idle"); setErrorMessage(null); setPaymentIntent(null); setFormData(INIT); };

  const startBooking = async () => {
    setStep("pinging");
    try { await ping(); setStep("ready_for_form"); }
    catch { setError("Server is warming up. Please try again in a moment."); }
  };

  const submitBooking = async () => {
    if (step !== "ready_for_form") return;
    setStep("submitting");
    try {
      const intent = await createPaymentIntent({
        amount: selectedPkg.amount,
        currency: "inr",
        metadata: {
          serviceName: adapted.title,
          userName:    formData.name,
          userPhone:   formData.phone,
          userEmail:   formData.email,
          pujaDate:    formData.date,
        },
      });
      setPaymentIntent(intent);
      setStep("payment_panel");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Payment setup failed. Please try again.");
    }
  };

  const update = (field: keyof FormData) => (val: string) => setFormData({ ...formData, [field]: val });

  /* ══ ERROR ══ */
  if (step === "error") return (
    <main className="min-h-[70vh] w-full bg-[#FDF3EB] flex items-center justify-center px-6">
      <div className="w-full max-w-[420px] bg-white rounded-2xl shadow-xl border border-red-100 p-8 flex flex-col items-center text-center gap-5">
        <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center">
          <RiErrorWarningLine className="text-red-500 text-[28px]" />
        </div>
        <p className="text-[16px] font-bold text-[#1a1a1a]">Something went wrong</p>
        <p className="text-[13px] text-[#4b5563]">{errorMessage}</p>
        <button onClick={reset} className="w-full rounded-lg bg-[#FF6A00] px-6 py-3 text-[14px] font-bold text-white hover:bg-[#e55f00] transition-colors">Try Again</button>
      </div>
    </main>
  );

  /* ══ PAID ══ */
  if (step === "paid") return (
    <main className="min-h-[70vh] w-full bg-[#FDF3EB] flex items-center justify-center px-6">
      <div className="w-full max-w-[460px] bg-white rounded-2xl shadow-xl border border-[#F0E8DF] p-10 flex flex-col items-center text-center gap-6">
        <div className="w-20 h-20 rounded-full bg-[#FFF0E6] border-4 border-[#FF6A00]/30 flex items-center justify-center">
          <RiCheckLine className="text-[#FF6A00] text-[36px]" />
        </div>
        <Image src="/om_icon.png" alt="Om" width={55} height={24} className="object-contain opacity-60" />
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF6A00] mb-1">Payment Successful</p>
          <h2 className="text-[22px] font-bold text-[#1a1a1a]">Your Daan is Booked!</h2>
          <p className="text-[13px] text-[#4b5563] mt-2">Our team will contact you shortly to confirm the details.</p>
        </div>
        <div className="w-full bg-[#FDF3EB] rounded-xl p-4 text-left flex flex-col gap-2">
          <p className="text-[12px] font-semibold text-[#1a1a1a]">Booking Summary</p>
          <p className="text-[12px] text-[#4b5563]"><span className="font-semibold">Name:</span> {formData.name}</p>
          <p className="text-[12px] text-[#4b5563]"><span className="font-semibold">Service:</span> {service.title}</p>
          <p className="text-[12px] text-[#4b5563]"><span className="font-semibold">Package:</span> {selectedPkg.label}</p>
          <p className="text-[12px] text-[#4b5563]"><span className="font-semibold">Date:</span> {formData.date}</p>
          <p className="text-[12px] text-[#4b5563]"><span className="font-semibold">Amount:</span> ₹{(selectedPkg.amount / 100).toLocaleString("en-IN")}</p>
        </div>
        {paymentIntent?.id && <p className="text-[11px] text-[#999]">Ref: <span className="font-mono text-[#FF6A00]">{paymentIntent.id}</span></p>}
        <div className="flex items-center gap-2 text-[11px] text-[#999]"><RiShieldCheckLine className="text-[#FF6A00]" /> Secured by Stripe</div>
        <div className="flex gap-3 flex-wrap justify-center">
          <Link href="/" className="rounded-lg bg-[#FF6A00] px-6 py-3 text-[14px] font-bold text-white hover:bg-[#e55f00] transition-colors">Back to Home</Link>
          <Link href="/daan-punya" className="rounded-lg border border-[#FF6A00] bg-white px-6 py-3 text-[14px] font-bold text-[#FF6A00] hover:bg-[#FFF0E6] transition-colors">More Daan</Link>
        </div>
      </div>
    </main>
  );

  /* ══ PAYMENT PANEL ══ */
  if (step === "payment_panel" && paymentIntent?.clientSecret) return (
    <main className="min-h-[70vh] w-full bg-[#FDF3EB] flex items-center justify-center px-6 py-14">
      <div className="w-full max-w-[520px] bg-white rounded-2xl shadow-xl border border-[#F0E8DF] overflow-hidden">
        <div className="bg-gradient-to-r from-[#FF6A00] to-[#e55f00] px-7 py-5">
          <p className="text-[11px] font-bold uppercase tracking-widest text-white/70 mb-1">Secure Payment</p>
          <h1 className="text-[20px] font-bold text-white">{service.title}</h1>
          <p className="text-[12px] text-white/70 mt-0.5">{selectedPkg.label} · {formData.name}</p>
        </div>
        <div className="p-7">
          <PaymentPanel
            clientSecret={paymentIntent.clientSecret}
            service={adapted}
            formData={formData}
            onPaid={() => setStep("paid")}
            onError={(msg) => setError(msg)}
          />
        </div>
        <div className="px-7 pb-5">
          <button onClick={() => setStep("ready_for_form")} className="text-[12px] text-[#999] hover:text-[#FF6A00] transition-colors flex items-center gap-1">
            <RiArrowLeftLine /> Edit booking details
          </button>
        </div>
      </div>
    </main>
  );

  return (
    <main className="w-full bg-white">

      {/* ── Hero ── */}
      <section className="relative w-full bg-[#FDF3EB] overflow-hidden" aria-label="Daan detail hero">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -right-24 top-1/2 -translate-y-1/2">
            <Image src="/home/hero_bg.png" alt="" width={560} height={560} className="opacity-30 object-contain" />
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-16 pt-10 pb-14">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1 mb-6 text-[13px] flex-wrap" aria-label="Breadcrumb">
            <Link href="/" className="text-[#FF6A00] font-medium hover:underline">Home</Link>
            <RiArrowRightSLine className="text-[#999]" />
            <Link href="/daan-punya" className="text-[#FF6A00] font-medium hover:underline">Daan Punya</Link>
            <RiArrowRightSLine className="text-[#999]" />
            <span className="text-[#555] font-medium">{service.title}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-start gap-10 lg:gap-16">
            {/* LEFT — copy + package selector + form */}
            <div className="flex-1">
              <AnimateOnScroll variant="fade-up" delay={0}>
                <div className="flex items-center gap-2 mb-3">
                  <RiFlowerLine className="text-[#FF6A00] text-[14px]" />
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF6A00]">{service.eyebrow}</p>
                </div>
                <h1 className="text-[28px] sm:text-[32px] lg:text-[38px] font-bold leading-tight text-[#1a1a1a]">{service.title}</h1>
                <div className="mt-3 mb-4">
                  <Image src="/om_icon.png" alt="Om" width={60} height={26} className="object-contain" />
                </div>
                <p className="text-[14px] font-medium leading-relaxed text-[#4b5563] max-w-[520px]">{service.description}</p>
              </AnimateOnScroll>

              {/* Package selector */}
              <AnimateOnScroll variant="fade-up" delay={100}>
                <div className="mt-7 bg-[#FDF3EB] rounded-2xl p-6 border border-[#F0E8DF]">
                  <p className="text-[13px] font-bold text-[#1a1a1a] mb-4">Select Package</p>
                  <div className="flex flex-col gap-3">
                    {service.packages.map((pkg, i) => (
                      <label
                        key={i}
                        className={`flex items-center justify-between gap-4 rounded-xl border-2 px-5 py-4 cursor-pointer transition-all ${
                          selectedPkg.label === pkg.label
                            ? "border-[#FF6A00] bg-white shadow-sm"
                            : "border-[#E8D5C4] bg-white/60 hover:border-[#FF6A00]/40"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                            selectedPkg.label === pkg.label ? "border-[#FF6A00]" : "border-[#ccc]"
                          }`}>
                            {selectedPkg.label === pkg.label && (
                              <div className="w-2 h-2 rounded-full bg-[#FF6A00]" />
                            )}
                          </div>
                          <span className="text-[13px] font-semibold text-[#1a1a1a]">{pkg.label}</span>
                        </div>
                        <span className="text-[15px] font-bold text-[#FF6A00] flex-shrink-0">
                          ₹{(pkg.amount / 100).toLocaleString("en-IN")}
                        </span>
                        <input
                          type="radio"
                          className="sr-only"
                          checked={selectedPkg.label === pkg.label}
                          onChange={() => { setSelectedPkg(pkg); setStep("idle"); }}
                        />
                      </label>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>

              {/* Booking form / CTA */}
              <AnimateOnScroll variant="fade-up" delay={180}>
                {step === "idle" || step === "pinging" ? (
                  <div className="mt-6">
                    <button
                      onClick={startBooking}
                      disabled={step === "pinging"}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF6A00] px-6 py-3 text-[14px] font-bold text-white shadow-sm hover:bg-[#e55f00] transition-colors disabled:opacity-60"
                    >
                      {step === "pinging"
                        ? <><RiLoader4Line className="animate-spin" /> Connecting…</>
                        : <>Book Now — ₹{(selectedPkg.amount / 100).toLocaleString("en-IN")} <RiArrowRightLine /></>
                      }
                    </button>
                  </div>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); submitBooking(); }} className="mt-6 flex flex-col gap-4">
                    <InputField icon={<RiUserLine />}     label="Full Name"      name="name"    value={formData.name}    onChange={update("name")}    required placeholder="Your full name" />
                    <InputField icon={<RiPhoneLine />}    label="Phone"          name="phone"   value={formData.phone}   onChange={update("phone")}   required placeholder="+91 XXXXX XXXXX" />
                    <InputField icon={<RiMailLine />}     label="Email"          name="email"   value={formData.email}   onChange={update("email")}   required type="email" placeholder="you@email.com" />
                    <InputField icon={<RiCalendarLine />} label="Preferred Date" name="date"    value={formData.date}    onChange={update("date")}    required type="date" />
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[13px] font-semibold text-[#1a1a1a]">Message <span className="text-[#999] font-normal">(optional)</span></label>
                      <div className="relative">
                        <RiMessage2Line className="absolute left-3 top-3 text-[#FF6A00] text-[16px]" />
                        <textarea name="message" value={formData.message} onChange={(e) => update("message")(e.target.value)} placeholder="Any specific requirements…" rows={3}
                          className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-[#E8D5C4] bg-white text-[13px] font-medium text-[#1a1a1a] placeholder-[#aaa] outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 transition resize-none" />
                      </div>
                    </div>
                    <button type="submit" disabled={step === "submitting"}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF6A00] px-6 py-3 text-[14px] font-bold text-white shadow-sm hover:bg-[#e55f00] transition-colors disabled:opacity-60">
                      {step === "submitting"
                        ? <><RiLoader4Line className="animate-spin" /> Setting up payment…</>
                        : <>Continue to Payment <RiArrowRightLine /></>
                      }
                    </button>
                    <div className="flex items-center justify-center gap-2 text-[11px] text-[#999]">
                      <RiShieldCheckLine className="text-[#FF6A00]" /> Payments secured by Stripe
                    </div>
                  </form>
                )}
              </AnimateOnScroll>
            </div>

            {/* RIGHT — image */}
            <AnimateOnScroll variant="fade-left" delay={100} className="flex-shrink-0 flex justify-center lg:w-[42%]">
              <div className="relative w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[420px]">
                <div className="absolute inset-0 rounded-[22px] bg-gradient-to-br from-[#FF6A00] to-[#ffb347]" style={{ transform: "rotate(4deg) translate(10px, 10px)", zIndex: 0 }} aria-hidden="true" />
                <div className="absolute inset-0 rounded-[22px] bg-[#FDF3EB] border border-[#F0E0C8]" style={{ transform: "rotate(-2deg) translate(-4px, 4px)", zIndex: 1 }} aria-hidden="true" />
                <div className="relative z-10 rounded-[18px] overflow-hidden shadow-xl border-[3px] border-white">
                  <Image src={service.image} alt={service.title} width={420} height={380} unoptimized className="w-full h-auto object-cover" priority />
                  <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#2D1A0E]/50 to-transparent z-20 pointer-events-none" />
                  <div className="absolute bottom-4 left-4 z-30 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#FF6A00] flex items-center justify-center flex-shrink-0"><RiFlowerLine className="text-white text-[11px]" /></span>
                    <span className="text-[12px] font-bold text-white drop-shadow">{service.eyebrow}</span>
                  </div>
                </div>
                <div className="absolute z-20 -top-3 -right-3 w-16 h-16 rounded-full bg-[#FF6A00] border-[3px] border-white shadow-lg flex flex-col items-center justify-center text-center" aria-hidden="true">
                  <RiFlowerLine className="text-white text-[16px]" />
                  <span className="text-white text-[8px] font-bold leading-tight mt-[2px]">DAAN<br/>PUNYA</span>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* ── Benefits ── */}
      <div className="mx-auto max-w-7xl px-6 lg:px-16 py-14 flex flex-col gap-10">
        <AnimateOnScroll variant="fade-up">
          <div className="bg-[#FDF3EB] rounded-2xl p-8 lg:p-10">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-9 h-9 rounded-xl bg-[#FF6A00] flex items-center justify-center text-white text-[18px] flex-shrink-0"><RiSparkling2Line /></span>
              <h2 className="text-[20px] font-bold text-[#1a1a1a]">Benefits of this Daan</h2>
            </div>
            <ul className="flex flex-col gap-4">
              {service.benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#FF6A00] flex items-center justify-center mt-[1px]"><RiCheckLine className="text-white text-[13px]" /></span>
                  <span className="text-[14px] font-medium text-[#374151] leading-relaxed">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </AnimateOnScroll>

        {/* Prev / Next */}
        {(prevService || nextService) && (
          <AnimateOnScroll variant="fade-up">
            <div className="flex flex-col sm:flex-row gap-4">
              {prevService ? (
                <Link href={`/daan-punya/${prevService.slug}`} className="flex-1 flex items-center gap-4 rounded-xl border border-[#F0E8DF] bg-[#FAFAFA] hover:bg-[#FFF0E6] hover:border-[#FF6A00]/30 transition-colors p-5">
                  <span className="text-[#FF6A00] text-[20px]">←</span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#999] mb-1">Previous</p>
                    <p className="text-[14px] font-semibold text-[#1a1a1a]">{prevService.title}</p>
                  </div>
                </Link>
              ) : <div className="flex-1" />}
              {nextService ? (
                <Link href={`/daan-punya/${nextService.slug}`} className="flex-1 flex items-center justify-end gap-4 rounded-xl border border-[#F0E8DF] bg-[#FAFAFA] hover:bg-[#FFF0E6] hover:border-[#FF6A00]/30 transition-colors p-5 text-right">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#999] mb-1">Next</p>
                    <p className="text-[14px] font-semibold text-[#1a1a1a]">{nextService.title}</p>
                  </div>
                  <span className="text-[#FF6A00] text-[20px]">→</span>
                </Link>
              ) : <div className="flex-1" />}
            </div>
          </AnimateOnScroll>
        )}
      </div>
    </main>
  );
}

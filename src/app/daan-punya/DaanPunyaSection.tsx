"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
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

/* ── Adapter: makes DaanService look like PujaService for PaymentPanel ── */
function toAdapter(service: DaanService, pkg: DaanPackage) {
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

export default function DaanPunyaSection({ service, index }: { service: DaanService; index: number }) {
  const [selectedPkg,   setSelectedPkg]   = useState<DaanPackage>(service.packages[0]);
  const [step,          setStep]          = useState<Step>("idle");
  const [errorMessage,  setErrorMessage]  = useState<string | null>(null);
  const [paymentIntent, setPaymentIntent] = useState<PaymentIntentResponse | null>(null);
  const [formData,      setFormData]      = useState<FormData>(INIT);

  const adapted = toAdapter(service, selectedPkg);
  const imageRight = index % 2 !== 0;

  const setError = (msg: string) => { setErrorMessage(msg); setStep("error"); };
  const reset    = () => { setStep("idle"); setErrorMessage(null); setPaymentIntent(null); setFormData(INIT); };
  const update   = (field: keyof FormData) => (val: string) => setFormData(prev => ({ ...prev, [field]: val }));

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

  return (
    <section id={service.slug} className="scroll-mt-24">
      <AnimateOnScroll variant="fade-up">

        {/* ── Title ── */}
        <div className="flex items-center gap-2 mb-2">
          <RiFlowerLine className="text-[#FF6A00] text-[14px]" />
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF6A00]">{service.eyebrow}</p>
        </div>
        <h2 className="text-[26px] sm:text-[30px] font-bold leading-tight text-[#1a1a1a] mb-6">{service.title}</h2>

        {/* ── Image + content row ── */}
        <div className={`flex flex-col ${imageRight ? "lg:flex-row-reverse" : "lg:flex-row"} gap-10 lg:gap-14 items-start`}>

          {/* Image */}
          <div className="flex-shrink-0 w-full lg:w-[42%]">
            <div className="relative rounded-2xl overflow-hidden border-2 border-[#FF6A00]/20 shadow-lg">
              <Image
                src={service.image}
                alt={service.title}
                width={500}
                height={380}
                unoptimized
                className="w-full h-auto object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#2D1A0E]/50 to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#FF6A00] flex items-center justify-center"><RiFlowerLine className="text-white text-[11px]" /></span>
                <span className="text-[12px] font-bold text-white drop-shadow">{service.eyebrow}</span>
              </div>
            </div>
          </div>

          {/* Right content */}
          <div className="flex-1 flex flex-col gap-5">

            {/* Description */}
            <p className="text-[14px] font-medium leading-relaxed text-[#4b5563]">{service.description}</p>

            {/* Benefits */}
            <div className="bg-[#FDF3EB] rounded-xl p-5 border border-[#F0E8DF]">
              <div className="flex items-center gap-2 mb-3">
                <RiSparkling2Line className="text-[#FF6A00] text-[16px]" />
                <p className="text-[13px] font-bold text-[#1a1a1a]">Benefits</p>
              </div>
              <ul className="flex flex-col gap-2">
                {service.benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#FF6A00] flex items-center justify-center mt-[1px]">
                      <RiCheckLine className="text-white text-[11px]" />
                    </span>
                    <span className="text-[13px] font-medium text-[#374151] leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Package selector */}
            {step === "idle" || step === "pinging" || step === "error" ? (
              <>
                <div className="bg-white rounded-xl border border-[#E8D5C4] p-5">
                  <p className="text-[13px] font-bold text-[#1a1a1a] mb-4">Select Package</p>
                  <div className="flex flex-col gap-3">
                    {service.packages.map((pkg, i) => (
                      <label
                        key={i}
                        className={`flex items-center justify-between gap-4 rounded-xl border-2 px-4 py-3.5 cursor-pointer transition-all ${
                          selectedPkg.label === pkg.label
                            ? "border-[#FF6A00] bg-[#FFF0E6]"
                            : "border-[#E8D5C4] bg-white hover:border-[#FF6A00]/40"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${selectedPkg.label === pkg.label ? "border-[#FF6A00]" : "border-[#ccc]"}`}>
                            {selectedPkg.label === pkg.label && <div className="w-2 h-2 rounded-full bg-[#FF6A00]" />}
                          </div>
                          <span className="text-[13px] font-semibold text-[#1a1a1a]">{pkg.label}</span>
                        </div>
                        <span className="text-[15px] font-bold text-[#FF6A00] flex-shrink-0">
                          ₹{(pkg.amount / 100).toLocaleString("en-IN")}
                        </span>
                        <input type="radio" className="sr-only" checked={selectedPkg.label === pkg.label} onChange={() => { setSelectedPkg(pkg); setStep("idle"); }} />
                      </label>
                    ))}
                  </div>
                </div>

                {step === "error" && (
                  <div className="flex items-center gap-3 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
                    <RiErrorWarningLine className="text-red-500 flex-shrink-0" />
                    <p className="text-[13px] text-red-600">{errorMessage}</p>
                  </div>
                )}

                <button
                  onClick={startBooking}
                  disabled={step === "pinging"}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF6A00] px-6 py-3 text-[14px] font-bold text-white shadow-sm hover:bg-[#e55f00] transition-colors disabled:opacity-60"
                >
                  {step === "pinging"
                    ? <><RiLoader4Line className="animate-spin" /> Connecting…</>
                    : <>Book Now — ₹{(selectedPkg.amount / 100).toLocaleString("en-IN")} <RiArrowRightLine /></>
                  }
                </button>
              </>
            ) : step === "ready_for_form" || step === "submitting" ? (
              /* Booking form */
              <form onSubmit={(e) => { e.preventDefault(); submitBooking(); }} className="flex flex-col gap-4 bg-white rounded-xl border border-[#E8D5C4] p-5">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-[13px] font-bold text-[#1a1a1a]">Your Details</p>
                  <span className="text-[12px] font-semibold text-[#FF6A00]">₹{(selectedPkg.amount / 100).toLocaleString("en-IN")} — {selectedPkg.label}</span>
                </div>
                <InputField icon={<RiUserLine />}     label="Full Name"      name="name"    value={formData.name}    onChange={update("name")}    required placeholder="Your full name" />
                <InputField icon={<RiPhoneLine />}    label="Phone"          name="phone"   value={formData.phone}   onChange={update("phone")}   required placeholder="+91 XXXXX XXXXX" />
                <InputField icon={<RiMailLine />}     label="Email"          name="email"   value={formData.email}   onChange={update("email")}   required type="email" placeholder="you@email.com" />
                <InputField icon={<RiCalendarLine />} label="Preferred Date" name="date"    value={formData.date}    onChange={update("date")}    required type="date" />
                <div className="flex flex-col gap-1.5">
                  <label className="text-[13px] font-semibold text-[#1a1a1a]">Message <span className="text-[#999] font-normal">(optional)</span></label>
                  <div className="relative">
                    <RiMessage2Line className="absolute left-3 top-3 text-[#FF6A00] text-[16px]" />
                    <textarea name="message" value={formData.message} onChange={(e) => update("message")(e.target.value)} placeholder="Any specific requirements…" rows={2}
                      className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-[#E8D5C4] bg-white text-[13px] font-medium text-[#1a1a1a] placeholder-[#aaa] outline-none focus:border-[#FF6A00] focus:ring-2 focus:ring-[#FF6A00]/20 transition resize-none" />
                  </div>
                </div>
                <div className="flex gap-3">
                  <button type="button" onClick={reset} className="flex-shrink-0 inline-flex items-center gap-1 text-[12px] text-[#999] hover:text-[#FF6A00] transition-colors">
                    <RiArrowLeftLine /> Back
                  </button>
                  <button type="submit" disabled={step === "submitting"}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF6A00] px-6 py-3 text-[14px] font-bold text-white hover:bg-[#e55f00] transition-colors disabled:opacity-60">
                    {step === "submitting"
                      ? <><RiLoader4Line className="animate-spin" /> Setting up payment…</>
                      : <>Continue to Payment <RiArrowRightLine /></>
                    }
                  </button>
                </div>
                <div className="flex items-center justify-center gap-2 text-[11px] text-[#999]">
                  <RiShieldCheckLine className="text-[#FF6A00]" /> Payments secured by Stripe
                </div>
              </form>
            ) : step === "payment_panel" && paymentIntent?.clientSecret ? (
              /* Stripe panel */
              <div className="bg-white rounded-xl border border-[#E8D5C4] overflow-hidden">
                <div className="bg-gradient-to-r from-[#FF6A00] to-[#e55f00] px-5 py-4">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-white/70 mb-0.5">Secure Payment</p>
                  <p className="text-[16px] font-bold text-white">{service.title}</p>
                  <p className="text-[12px] text-white/70">{selectedPkg.label} · ₹{(selectedPkg.amount / 100).toLocaleString("en-IN")}</p>
                </div>
                <div className="p-5">
                  <PaymentPanel
                    clientSecret={paymentIntent.clientSecret}
                    service={adapted}
                    formData={formData}
                    onPaid={() => setStep("paid")}
                    onError={(msg) => setError(msg)}
                  />
                </div>
                <div className="px-5 pb-4">
                  <button onClick={() => setStep("ready_for_form")} className="text-[12px] text-[#999] hover:text-[#FF6A00] transition-colors flex items-center gap-1">
                    <RiArrowLeftLine /> Edit booking details
                  </button>
                </div>
              </div>
            ) : step === "paid" ? (
              /* Success */
              <div className="bg-white rounded-xl border border-[#F0E8DF] p-6 flex flex-col items-center text-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#FFF0E6] border-4 border-[#FF6A00]/30 flex items-center justify-center">
                  <RiCheckLine className="text-[#FF6A00] text-[28px]" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF6A00] mb-1">Payment Successful</p>
                  <p className="text-[18px] font-bold text-[#1a1a1a]">Your Daan is Confirmed!</p>
                  <p className="text-[13px] text-[#4b5563] mt-1">Our team will contact you shortly to confirm the details.</p>
                </div>
                <div className="w-full bg-[#FDF3EB] rounded-xl p-4 text-left flex flex-col gap-1.5">
                  <p className="text-[12px] text-[#4b5563]"><span className="font-semibold">Service:</span> {service.title}</p>
                  <p className="text-[12px] text-[#4b5563]"><span className="font-semibold">Package:</span> {selectedPkg.label}</p>
                  <p className="text-[12px] text-[#4b5563]"><span className="font-semibold">Date:</span> {formData.date}</p>
                  <p className="text-[12px] text-[#4b5563]"><span className="font-semibold">Amount:</span> ₹{(selectedPkg.amount / 100).toLocaleString("en-IN")}</p>
                </div>
                {paymentIntent?.id && <p className="text-[11px] text-[#999]">Ref: <span className="font-mono text-[#FF6A00]">{paymentIntent.id}</span></p>}
                <div className="flex gap-3 flex-wrap justify-center">
                  <Link href="/" className="rounded-lg bg-[#FF6A00] px-5 py-2.5 text-[13px] font-bold text-white hover:bg-[#e55f00] transition-colors">Back to Home</Link>
                  <button onClick={reset} className="rounded-lg border border-[#FF6A00] bg-white px-5 py-2.5 text-[13px] font-bold text-[#FF6A00] hover:bg-[#FFF0E6] transition-colors">Book Again</button>
                </div>
              </div>
            ) : null}

          </div>
        </div>

        {/* Divider between sections */}
        <div className="mt-16 h-px bg-[#E8D5C4]" />

      </AnimateOnScroll>
    </section>
  );
}

"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { RiCheckLine, RiLoader4Line, RiErrorWarningLine } from "react-icons/ri";
import { getStripe } from "@/lib/stripe";

function SuccessContent() {
  const searchParams                  = useSearchParams();
  const [status, setStatus]           = useState<"loading" | "success" | "error">("loading");
  const [intentId, setIntentId]       = useState<string | null>(null);

  useEffect(() => {
    const clientSecret = searchParams.get("payment_intent_client_secret");
    const redirectStatus = searchParams.get("redirect_status");

    // Came back from 3D Secure redirect
    if (clientSecret) {
      getStripe().then(async (stripe) => {
        if (!stripe) { setStatus("error"); return; }
        const { paymentIntent, error } = await stripe.retrievePaymentIntent(clientSecret);
        if (error || !paymentIntent) { setStatus("error"); return; }
        setIntentId(paymentIntent.id);
        setStatus(paymentIntent.status === "succeeded" ? "success" : "error");
      });
      return;
    }

    // Came from non-redirect flow (redirect_status not present means direct success)
    if (!redirectStatus || redirectStatus === "succeeded") {
      setStatus("success");
    } else {
      setStatus("error");
    }
  }, [searchParams]);

  if (status === "loading") {
    return (
      <div className="flex flex-col items-center gap-4">
        <RiLoader4Line className="text-[#FF6A00] text-[40px] animate-spin" />
        <p className="text-[15px] font-medium text-[#4b5563]">Verifying payment…</p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="flex flex-col items-center gap-5 text-center">
        <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center">
          <RiErrorWarningLine className="text-red-500 text-[32px]" />
        </div>
        <div>
          <h1 className="text-[20px] font-bold text-[#1a1a1a]">Payment Failed</h1>
          <p className="text-[13px] text-[#4b5563] mt-2">Something went wrong. Please try again.</p>
        </div>
        <Link href="/puja-services/vedic-puja" className="rounded-lg bg-[#FF6A00] px-6 py-3 text-[14px] font-bold text-white hover:bg-[#e55f00] transition-colors">
          Back to Services
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <div className="w-20 h-20 rounded-full bg-[#FFF0E6] border-4 border-[#FF6A00]/30 flex items-center justify-center">
        <RiCheckLine className="text-[#FF6A00] text-[36px]" />
      </div>

      <Image src="/om_icon.png" alt="Om" width={55} height={24} className="object-contain opacity-60" />

      <div>
        <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF6A00] mb-1">Payment Successful</p>
        <h1 className="text-[24px] font-bold text-[#1a1a1a]">Your Puja is Booked!</h1>
        <p className="text-[13px] text-[#4b5563] mt-2 max-w-[360px]">
          Thank you for your booking. Our team will contact you shortly to confirm your puja details.
        </p>
      </div>

      {intentId && (
        <p className="text-[11px] text-[#999]">
          Reference: <span className="font-mono text-[#FF6A00]">{intentId}</span>
        </p>
      )}

      <div className="flex gap-3 flex-wrap justify-center">
        <Link href="/" className="rounded-lg bg-[#FF6A00] px-6 py-3 text-[14px] font-bold text-white hover:bg-[#e55f00] transition-colors">
          Back to Home
        </Link>
        <Link href="/puja-services/vedic-puja" className="rounded-lg border border-[#FF6A00] bg-white px-6 py-3 text-[14px] font-bold text-[#FF6A00] hover:bg-[#FFF0E6] transition-colors">
          Explore More Pujas
        </Link>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <main className="min-h-[70vh] w-full bg-[#FDF3EB] flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-[460px] bg-white rounded-2xl shadow-xl border border-[#F0E8DF] p-10">
        <Suspense fallback={
          <div className="flex justify-center">
            <RiLoader4Line className="text-[#FF6A00] text-[36px] animate-spin" />
          </div>
        }>
          <SuccessContent />
        </Suspense>
      </div>
    </main>
  );
}

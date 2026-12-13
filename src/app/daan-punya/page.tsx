import Image from "next/image";
import { DAAN_SERVICES } from "@/config/daanPunya";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import DaanPunyaSection from "./DaanPunyaSection";

export const metadata = {
  title: "Daan Punya | Pujavdhi",
  description: "Perform sacred acts of Daan Punya — Brahman Bhoj, Feed Unprivileged Children, Feed Cow, and Donate Blanket.",
};

export default function DaanPunyaPage() {
  return (
    <main className="w-full bg-white">

      {/* ── Hero ── */}
      <section className="relative w-full bg-[#FDF3EB] overflow-hidden py-14 lg:py-20">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -right-24 top-1/2 -translate-y-1/2">
            <Image src="/home/hero_bg.png" alt="" width={560} height={560} className="opacity-20 object-contain" />
          </div>
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-16 text-center">
          <AnimateOnScroll variant="fade-up">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#FF6A00]">Sacred Acts of Giving</p>
            <h1 className="text-[28px] sm:text-[34px] lg:text-[40px] font-bold leading-tight text-[#1a1a1a]">
              Daan <span className="text-[#FF6A00]">Punya</span>
            </h1>
            <div className="mt-4 flex justify-center">
              <Image src="/om_icon.png" alt="Om" width={60} height={26} className="object-contain" />
            </div>
            <p className="mt-4 max-w-[560px] mx-auto text-[15px] font-medium text-[#4b5563] leading-relaxed">
              Daan is the foundation of a righteous life. Every act of giving — feeding the hungry, clothing the cold, honouring the learned — earns divine merit and brings peace to the giver and receiver alike.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── All 4 Puja Sections ── */}
      <div className="mx-auto max-w-7xl px-6 lg:px-16 py-12 lg:py-16 flex flex-col gap-20">
        {DAAN_SERVICES.map((service, i) => (
          <DaanPunyaSection key={service.id} service={service} index={i} />
        ))}
      </div>

    </main>
  );
}

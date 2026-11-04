import Image from "next/image";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

export default function AboutPujavdhiSection() {
  return (
    <section className="w-full bg-white py-16 lg:py-24" aria-label="About Pujavdhi">
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-20">

          {/* LEFT: copy */}
          <div className="flex-1 text-center lg:text-left">
            <AnimateOnScroll variant="fade-up" delay={0}>
              <p className="mb-2 text-[14px] font-bold uppercase tracking-[0.1em] text-[#FF6A00]">
                About Pujavdhi
              </p>
              <h2 className="text-[26px] sm:text-[26px] lg:text-[28px] font-semibold leading-tight text-[#1a1a1a]">
                Bringing Divine Blessings{" "}
                <span className="text-[#FF6A00]">Closer to You</span>
              </h2>
              <div className="mt-3 mb-5 flex items-center gap-2 justify-center lg:justify-start">
                <Image src="/om_icon.png" alt="Om" width={65} height={29} className="object-contain" />
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll variant="fade-up" delay={120}>
              <p className="text-[14px] font-medium leading-relaxed text-[#4b5563] max-w-[560px] mx-auto lg:mx-0">
                At Pujavdhi, we believe that devotion has no boundaries. Whether you are at home, away from your family, or living across the world, your connection with the divine can always remain close.
              </p>
              <p className="mt-4 text-[14px] font-medium leading-relaxed text-[#4b5563] max-w-[560px] mx-auto lg:mx-0">
                Pujavdhi is a dedicated platform that makes traditional Indian Puja and spiritual services accessible, convenient, and meaningful for devotees across India and around the world.
              </p>
              <p className="mt-4 text-[14px] font-medium leading-relaxed text-[#4b5563] max-w-[560px] mx-auto lg:mx-0">
                From sacred rituals and special occasions to personalized Puja services, we help you experience the essence of Indian traditions with trust, authenticity, and devotion.
              </p>
            </AnimateOnScroll>
          </div>

          {/* RIGHT: purpose card */}
          <AnimateOnScroll variant="fade-left" delay={100} className="flex-shrink-0 w-full max-w-[380px] lg:max-w-[420px]">
            <div className="bg-[#FDF3EB] rounded-2xl p-8 border border-[#F0E0CF]">
              <p className="mb-3 text-[14px] font-bold uppercase tracking-[0.1em] text-[#FF6A00]">
                Our Purpose
              </p>
              <h3 className="text-[20px] font-semibold text-[#1a1a1a] leading-snug mb-4">
                Making Every Devotee Feel Connected to Their Faith
              </h3>
              <p className="text-[14px] font-medium leading-relaxed text-[#4b5563]">
                We understand that busy schedules, distance, and geographical boundaries can sometimes make it difficult to perform traditional rituals.
              </p>
              <p className="mt-3 text-[14px] font-medium leading-relaxed text-[#4b5563]">
                Pujavdhi bridges that gap by connecting devotees with authentic Puja services and traditional practices — wherever they are in the world.
              </p>

              {/* Decorative divider */}
              <div className="mt-6 flex items-center gap-3">
                <div className="flex-1 h-px bg-[#F0E0CF]" />
                <Image src="/om_icon.png" alt="Om" width={40} height={18} className="object-contain opacity-60" />
                <div className="flex-1 h-px bg-[#F0E0CF]" />
              </div>

              <p className="mt-4 text-[13px] font-semibold text-center text-[#FF6A00] italic leading-relaxed">
                "Your Faith. Your Tradition. Your Divine Connection."
              </p>
            </div>
          </AnimateOnScroll>

        </div>
      </div>
    </section>
  );
}

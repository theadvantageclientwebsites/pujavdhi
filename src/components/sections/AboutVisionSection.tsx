import Image from "next/image";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

export default function AboutVisionSection() {
  return (
    <section className="w-full bg-[#FDF3EB] py-16 lg:py-20" aria-label="Our Vision">
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        <AnimateOnScroll variant="zoom-in">
          <div className="flex flex-col items-center text-center gap-6 max-w-3xl mx-auto">

            {/* Eyebrow */}
            <p className="text-[14px] font-bold uppercase tracking-[0.1em] text-[#FF6A00]">
              Our Vision
            </p>

            {/* Om */}
            <Image src="/om_icon.png" alt="Om" width={65} height={29} className="object-contain" />

            {/* Heading */}
            <h2 className="text-[26px] sm:text-[28px] lg:text-[32px] font-semibold text-[#1a1a1a] leading-tight">
              Our{" "}
              <span className="text-[#FF6A00]">Vision</span>
            </h2>

            {/* Body */}
            <p className="text-[14px] font-medium leading-relaxed text-[#4b5563]">
              We envision a world where distance never comes between a devotee and their faith.
            </p>
            <p className="text-[14px] font-medium leading-relaxed text-[#4b5563]">
              Pujavdhi aims to become a trusted global platform for Indian Puja and spiritual services, helping people around the world reconnect with their roots, traditions, and divine blessings.
            </p>

            {/* Divider */}
            <div className="w-full h-px bg-[#F0E0CF]" />

            {/* Closing quote — no extra CTA button */}
            <div className="bg-white rounded-2xl border border-[#F0E0CF] px-8 py-6 w-full">
              <p className="text-[16px] sm:text-[18px] font-semibold text-[#1a1a1a] leading-relaxed italic">
                "Your Faith. Your Tradition. Your Divine Connection."
              </p>
              <p className="mt-3 text-[14px] font-medium text-[#4b5563]">
                With Pujavdhi, let every prayer find its way to the divine.
              </p>
            </div>

          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import {
  RiGroupLine,
  RiUserStarLine,
  RiStarLine,
  RiHeadphoneLine,
} from "react-icons/ri";
import StatsCard, { type StatItem } from "@/components/ui/StatsCard";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" className="flex-shrink-0 mt-[2px]">
      <circle cx="9" cy="9" r="9" fill="#FF6A00" />
      <path d="M5 9.5l3 3 5-5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export const HERO_STATS: StatItem[] = [
  { icon: <RiGroupLine />,     value: "1000+",    label: "Pooja Performed"  },
  { icon: <RiUserStarLine />,  value: "Verified", label: "Pandits"          },
  { icon: <RiStarLine />,      value: "5 Star",   label: "Customer Rating"  },
  { icon: <RiHeadphoneLine />, value: "Support",  label: "Always Available" },
];

const FEATURES = [
  "Experienced & Verified Pandits",
  "Convenient Online Booking",
];

export default function HeroSection() {
  return (
    <>
      <section className="relative w-full bg-[#FDF3EB]" aria-label="Hero" style={{ minHeight: "460px" }}>

        {/* Mandala */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="select-none absolute -right-20 top-1/2 -translate-y-1/2 z-10">
            <Image src="/home/hero_bg.png" alt="" width={620} height={620} className="opacity-50 object-contain" priority />
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-16 lg:px-24 pt-14 pb-32 md:pb-36">
          <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-0">

            {/* LEFT copy */}
            <div className="flex-1 text-center lg:text-left lg:pr-10">
              <AnimateOnScroll variant="fade-up" delay={0}>
                <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#FF6A00]">
                  Puja Beyond Borders
                </p>
                <h1 className="text-[26px] sm:text-[30px] lg:text-[34px] font-bold leading-tight text-[#1a1a1a]">
                  Divine Rituals for a Better<br />
                  <span className="text-[#FF6A00]">Tomorrow</span>
                </h1>
              </AnimateOnScroll>

              <AnimateOnScroll variant="fade-up" delay={120}>
                <p className="mt-4 max-w-[380px] mx-auto lg:mx-0 text-[14px] font-medium leading-relaxed text-[#4b5563]">
                  Experience the power of Vedic rituals, performed with devotion and authenticity — from the sacred land of India, for you, anywhere in the world.
                </p>
              </AnimateOnScroll>

              <AnimateOnScroll variant="fade-up" delay={220}>
                <ul className="mt-5 flex flex-col items-center lg:items-start gap-3">
                  {FEATURES.map((f, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-[14px] font-medium text-[#4b5563]">
                      <CheckIcon /><span>{f}</span>
                    </li>
                  ))}
                </ul>
              </AnimateOnScroll>

              <AnimateOnScroll variant="fade-up" delay={320}>
                <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                  <Link href="/puja-services" className="inline-flex items-center justify-center rounded-md bg-[#FF6A00] px-6 py-2.5 text-[14px] font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#e55f00]">
                    Book Pooja Now
                  </Link>
                  <Link href="/puja-services" className="inline-flex items-center justify-center rounded-md border border-[#FF6A00] bg-white px-6 py-2.5 text-[14px] font-semibold text-[#FF6A00] transition-colors duration-200 hover:bg-[#FFF0E6]">
                    Explore Services
                  </Link>
                </div>
              </AnimateOnScroll>
            </div>

            {/* RIGHT image */}
            <AnimateOnScroll variant="fade-left" delay={100} className="flex-shrink-0 flex items-center justify-center lg:w-[48%] relative z-20">
              <div className="relative w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[460px]" style={{ aspectRatio: "1 / 1.05" }}>

                {/* ── Outer decorative ring (dashed SVG circle) ── */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
                  <svg viewBox="0 0 400 400" className="w-full h-full opacity-20" fill="none">
                    <circle cx="200" cy="200" r="192" stroke="#FF6A00" strokeWidth="1.5" strokeDasharray="6 7" />
                    <circle cx="200" cy="200" r="170" stroke="#FF6A00" strokeWidth="0.8" strokeDasharray="3 9" />
                  </svg>
                </div>

                {/* ── Main image — clipped into a soft irregular shape ── */}
                <div
                  className="absolute inset-[8%] overflow-hidden shadow-2xl"
                  style={{ borderRadius: "42% 58% 55% 45% / 48% 44% 56% 52%", border: "3px solid rgba(255,106,0,0.2)" }}
                >
                  <Image
                    src="/home/home_hero_section.webp"
                    alt="Family performing Vedic puja online"
                    fill priority
                    sizes="(max-width: 640px) 300px, (max-width: 1024px) 380px, 460px"
                    className="object-fill object-center scale-100"
                  />
                  {/* inner vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2D1A0E]/30 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* ── Floating card — top left ── */}
                <div className="absolute top-[8%] -left-4 z-30 bg-white rounded-xl shadow-lg px-3 py-2.5 flex items-center gap-2.5 border border-[#F0E8DF]">
                  <span className="w-7 h-7 rounded-lg bg-[#FFF0E6] flex items-center justify-center text-[#FF6A00] text-[14px] flex-shrink-0">🕉️</span>
                  <div className="leading-tight">
                    <p className="text-[10px] font-bold text-[#FF6A00] uppercase tracking-wide">Vedic</p>
                    <p className="text-[12px] font-bold text-[#1a1a1a]">Rituals</p>
                  </div>
                </div>

                {/* ── Floating card — bottom right ── */}
                <div className="absolute bottom-[10%] -right-4 z-30 bg-white rounded-xl shadow-lg px-3 py-2.5 flex items-center gap-2.5 border border-[#F0E8DF]">
                  <span className="w-7 h-7 rounded-lg bg-[#FFF0E6] flex items-center justify-center text-[#FF6A00] text-[15px] flex-shrink-0">🪔</span>
                  <div className="leading-tight">
                    <p className="text-[10px] font-bold text-[#FF6A00] uppercase tracking-wide">1000+</p>
                    <p className="text-[12px] font-bold text-[#1a1a1a]">Pujas Done</p>
                  </div>
                </div>

                {/* ── Pulsing orange dot — top right ── */}
                <div className="absolute top-[14%] right-[8%] z-30" aria-hidden="true">
                  <span className="relative flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6A00] opacity-50" />
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-[#FF6A00]" />
                  </span>
                </div>

                {/* ── Small Om badge — bottom left ── */}
                <div className="absolute bottom-[12%] left-[4%] z-30 w-11 h-11 rounded-full bg-[#FF6A00] border-[2px] border-white shadow-md flex items-center justify-center" aria-hidden="true">
                  <Image src="/om_icon.png" alt="Om" width={22} height={22} className="object-contain brightness-[100] invert" />
                </div>

              </div>
            </AnimateOnScroll>

          </div>
        </div>

        {/* Floating StatsCard */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-[999]" style={{ width: "min(92%, 900px)" }}>
          <AnimateOnScroll variant="fade-up" delay={400}>
            <StatsCard stats={HERO_STATS} />
          </AnimateOnScroll>
        </div>
      </section>

      <div className="pt-20 sm:pt-24" />
    </>
  );
}

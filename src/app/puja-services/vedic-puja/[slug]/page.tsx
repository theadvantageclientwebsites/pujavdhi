import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  RiArrowRightSLine,
  RiCalendarCheckLine,
  RiFlowerLine,
  RiLeafLine,
  RiShieldLine,
  RiMentalHealthLine,
  RiSunLine,
  RiDropLine,
  RiShieldCheckLine,
  RiHeartLine,
  RiGroupLine,
  RiStarLine,
  RiHeartPulseLine,
  RiFireLine,
  RiMoonLine,
  RiMedalLine,
  RiHandHeartLine,
  RiUserHeartLine,
  RiCheckLine,
  RiBookOpenLine,
  RiSparkling2Line,
  RiListCheck2,
  RiMusicLine,
  RiArrowRightLine,
} from "react-icons/ri";
import { PUJA_SERVICES } from "@/config/services";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

/* ── Static params for all 10 services ─────────────────────── */
export function generateStaticParams() {
  return PUJA_SERVICES.map((s) => ({ slug: s.slug }));
}

/* ── Icon map ───────────────────────────────────────────────── */
const ICON_MAP: Record<string, React.ReactNode> = {
  RiShieldLine:       <RiShieldLine />,
  RiMentalHealthLine: <RiMentalHealthLine />,
  RiSunLine:          <RiSunLine />,
  RiDropLine:         <RiDropLine />,
  RiShieldCheckLine:  <RiShieldCheckLine />,
  RiHeartLine:        <RiHeartLine />,
  RiGroupLine:        <RiGroupLine />,
  RiStarLine:         <RiStarLine />,
  RiHeartPulseLine:   <RiHeartPulseLine />,
  RiLeafLine:         <RiLeafLine />,
  RiFireLine:         <RiFireLine />,
  RiMoonLine:         <RiMoonLine />,
  RiMedalLine:        <RiMedalLine />,
  RiHandHeartLine:    <RiHandHeartLine />,
  RiUserHeartLine:    <RiUserHeartLine />,
};

/* ── Page ───────────────────────────────────────────────────── */
export default async function PujaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = PUJA_SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const prevService = PUJA_SERVICES[service.id - 2] ?? null;
  const nextService = PUJA_SERVICES[service.id] ?? null;

  return (
    <main className="w-full bg-white">

      {/* ══════════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════════ */}
      <section className="relative w-full bg-[#FDF3EB] overflow-hidden" aria-label="Puja detail hero">

        {/* Mandala bg */}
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
            <Link href="/puja-services/vedic-puja" className="text-[#FF6A00] font-medium hover:underline">Vedic Puja</Link>
            <RiArrowRightSLine className="text-[#999]" />
            <span className="text-[#555] font-medium">{service.title}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-16">

            {/* LEFT — copy */}
            <div className="flex-1">
              <AnimateOnScroll variant="fade-up" delay={0}>
                <div className="flex items-center gap-2 mb-3">
                  <RiFlowerLine className="text-[#FF6A00] text-[14px]" />
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF6A00]">
                    {service.eyebrow}
                  </p>
                </div>

                <h1 className="text-[28px] sm:text-[32px] lg:text-[38px] font-bold leading-tight text-[#1a1a1a]">
                  {service.title}
                </h1>

                <p className="mt-1 text-[13px] font-semibold text-[#FF6A00]">
                  Deity: {service.deity}
                </p>

                <div className="mt-4 mb-5">
                  <Image src="/om_icon.png" alt="Om" width={60} height={26} className="object-contain" />
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll variant="fade-up" delay={120}>
                <p className="text-[14px] font-medium leading-relaxed text-[#4b5563] max-w-[520px]">
                  {service.description}
                </p>
              </AnimateOnScroll>

              {/* Benefit chips */}
              <AnimateOnScroll variant="fade-up" delay={200}>
                <div className="mt-6 flex flex-wrap gap-3">
                  {service.benefitChips.map((chip, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-2 rounded-full bg-white border border-[#F0E8DF] px-4 py-2 text-[12px] font-semibold text-[#1a1a1a] shadow-sm"
                    >
                      <span className="text-[#FF6A00] text-[15px]">
                        {ICON_MAP[chip.icon] ?? <RiShieldLine />}
                      </span>
                      {chip.label}
                    </span>
                  ))}
                </div>
              </AnimateOnScroll>

              {/* CTA */}
              <AnimateOnScroll variant="fade-up" delay={280}>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-md bg-[#FF6A00] px-7 py-3 text-[14px] font-semibold text-white shadow-sm hover:bg-[#e55f00] transition-colors"
                  >
                    Book This Puja
                    <RiArrowRightLine />
                  </Link>
                  <Link
                    href="/puja-services/vedic-puja"
                    className="inline-flex items-center gap-2 rounded-md border border-[#FF6A00] bg-white px-7 py-3 text-[14px] font-semibold text-[#FF6A00] hover:bg-[#FFF0E6] transition-colors"
                  >
                    View All Pujas
                  </Link>
                </div>
              </AnimateOnScroll>
            </div>

            {/* RIGHT — unique image showcase */}
            <AnimateOnScroll variant="fade-left" delay={100} className="flex-shrink-0 flex justify-center lg:w-[44%]">
              <div className="relative w-full max-w-[300px] sm:max-w-[370px] lg:max-w-[430px]" style={{ paddingBottom: "2.5rem", paddingRight: "2rem" }}>

                {/* Layer 1 — rotated orange card behind (gives depth) */}
                <div
                  className="absolute inset-0 rounded-[22px] bg-gradient-to-br from-[#FF6A00] to-[#ffb347]"
                  style={{ transform: "rotate(4deg) translate(10px, 10px)", zIndex: 0 }}
                  aria-hidden="true"
                />

                {/* Layer 2 — slightly rotated cream card */}
                <div
                  className="absolute inset-0 rounded-[22px] bg-[#FDF3EB] border border-[#F0E0C8]"
                  style={{ transform: "rotate(-2deg) translate(-4px, 4px)", zIndex: 1 }}
                  aria-hidden="true"
                />

                {/* Layer 3 — main image */}
                <div className="relative z-10 rounded-[18px] overflow-hidden shadow-xl border-[3px] border-white">
                  {/* Mandala SVG watermark inside image */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 opacity-[0.07]" aria-hidden="true">
                    <svg viewBox="0 0 200 200" className="w-[85%] h-[85%]" fill="none">
                      <circle cx="100" cy="100" r="90" stroke="#FF6A00" strokeWidth="1.2"/>
                      <circle cx="100" cy="100" r="70" stroke="#FF6A00" strokeWidth="1"/>
                      <circle cx="100" cy="100" r="50" stroke="#FF6A00" strokeWidth="1"/>
                      <circle cx="100" cy="100" r="30" stroke="#FF6A00" strokeWidth="1"/>
                      {Array.from({ length: 12 }).map((_, i) => {
                        const angle = (i * 30 * Math.PI) / 180;
                        return (
                          <line
                            key={i}
                            x1={100 + 30 * Math.cos(angle)}
                            y1={100 + 30 * Math.sin(angle)}
                            x2={100 + 90 * Math.cos(angle)}
                            y2={100 + 90 * Math.sin(angle)}
                            stroke="#FF6A00"
                            strokeWidth="0.8"
                          />
                        );
                      })}
                      {Array.from({ length: 8 }).map((_, i) => {
                        const angle = (i * 45 * Math.PI) / 180;
                        const x = 100 + 60 * Math.cos(angle);
                        const y = 100 + 60 * Math.sin(angle);
                        return <circle key={i} cx={x} cy={y} r="4" stroke="#FF6A00" strokeWidth="0.8" />;
                      })}
                    </svg>
                  </div>

                  <Image
                    src={service.image}
                    alt={service.title}
                    width={430} height={380}
                    className="w-full h-auto object-cover relative z-0"
                    priority
                  />

                  {/* Bottom gradient overlay */}
                  <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#2D1A0E]/50 to-transparent z-20 pointer-events-none" />

                  {/* Deity label at bottom */}
                  <div className="absolute bottom-4 left-4 z-30 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#FF6A00] flex items-center justify-center flex-shrink-0">
                      <RiFlowerLine className="text-white text-[11px]" />
                    </span>
                    <span className="text-[12px] font-bold text-white drop-shadow">{service.deity}</span>
                  </div>
                </div>

                {/* Floating badge — top right */}
                <div
                  className="absolute z-20 -top-3 -right-3 w-16 h-16 rounded-full bg-[#FF6A00] border-[3px] border-white shadow-lg flex flex-col items-center justify-center text-center"
                  aria-hidden="true"
                >
                  <RiFlowerLine className="text-white text-[16px]" />
                  <span className="text-white text-[8px] font-bold leading-tight mt-[2px]">VEDIC<br/>PUJA</span>
                </div>

                {/* Dot grid — bottom left */}
                <div className="absolute -bottom-3 -left-3 grid grid-cols-5 gap-[4px] z-0 opacity-50" aria-hidden="true">
                  {Array.from({ length: 25 }).map((_, i) => (
                    <span key={i} className="w-[4px] h-[4px] rounded-full bg-[#FF6A00]" />
                  ))}
                </div>

              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          CONTENT SECTIONS
      ══════════════════════════════════════════════════ */}
      <div className="mx-auto max-w-7xl px-6 lg:px-16 py-14 flex flex-col gap-12">

        {/* ── Benefits ── */}
        <AnimateOnScroll variant="fade-up">
          <div className="bg-[#FDF3EB] rounded-2xl p-8 lg:p-10">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-9 h-9 rounded-xl bg-[#FF6A00] flex items-center justify-center text-white text-[18px] flex-shrink-0">
                <RiSparkling2Line />
              </span>
              <h2 className="text-[20px] font-bold text-[#1a1a1a]">Benefits of this Puja</h2>
            </div>
            <ul className="flex flex-col gap-4">
              {service.benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#FF6A00] flex items-center justify-center mt-[1px]">
                    <RiCheckLine className="text-white text-[13px]" />
                  </span>
                  <span className="text-[14px] font-medium text-[#374151] leading-relaxed">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </AnimateOnScroll>

        {/* ── When to Perform + What Ceremony Involves — 2 col on desktop ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <AnimateOnScroll variant="fade-up" delay={0}>
            <div className="h-full bg-white border border-[#F0E8DF] rounded-2xl p-7 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-9 h-9 rounded-xl bg-[#FFF0E6] flex items-center justify-center text-[#FF6A00] text-[18px] flex-shrink-0">
                  <RiCalendarCheckLine />
                </span>
                <h2 className="text-[17px] font-bold text-[#1a1a1a]">When to Perform</h2>
              </div>
              <p className="text-[13px] font-medium text-[#4b5563] leading-relaxed">{service.whenToPerform}</p>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll variant="fade-up" delay={80}>
            <div className="h-full bg-white border border-[#F0E8DF] rounded-2xl p-7 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-9 h-9 rounded-xl bg-[#FFF0E6] flex items-center justify-center text-[#FF6A00] text-[18px] flex-shrink-0">
                  <RiBookOpenLine />
                </span>
                <h2 className="text-[17px] font-bold text-[#1a1a1a]">What the Ceremony Involves</h2>
              </div>
              <p className="text-[13px] font-medium text-[#4b5563] leading-relaxed">{service.ceremonyInvolves}</p>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll variant="fade-up" delay={120}>
            <div className="h-full bg-white border border-[#F0E8DF] rounded-2xl p-7 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-9 h-9 rounded-xl bg-[#FFF0E6] flex items-center justify-center text-[#FF6A00] text-[18px] flex-shrink-0">
                  <RiListCheck2 />
                </span>
                <h2 className="text-[17px] font-bold text-[#1a1a1a]">Puja Samagri</h2>
              </div>
              <p className="text-[13px] font-medium text-[#4b5563] leading-relaxed">{service.pujasamagri}</p>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll variant="fade-up" delay={160}>
            <div className="h-full bg-white border border-[#F0E8DF] rounded-2xl p-7 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-9 h-9 rounded-xl bg-[#FFF0E6] flex items-center justify-center text-[#FF6A00] text-[18px] flex-shrink-0">
                  <RiMusicLine />
                </span>
                <h2 className="text-[17px] font-bold text-[#1a1a1a]">Mantras Recited</h2>
              </div>
              <p className="text-[13px] font-medium text-[#4b5563] leading-relaxed italic">{service.mantras}</p>
            </div>
          </AnimateOnScroll>
        </div>

        {/* ── CTA Banner ── */}
        <AnimateOnScroll variant="fade-up">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#FF6A00] to-[#e55f00] p-8 lg:p-10 text-white text-center">
            <div className="absolute inset-0 opacity-10 pointer-events-none" aria-hidden="true">
              <Image src="/home/hero_bg.png" alt="" fill className="object-cover" />
            </div>
            <div className="relative z-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] mb-2 opacity-80">Ready to Begin?</p>
              <h3 className="text-[22px] sm:text-[26px] font-bold mb-2">Book your {service.title} today</h3>
              <p className="text-[13px] font-medium opacity-80 mb-6 max-w-[480px] mx-auto">
                Connect with our verified pandits and experience the power of authentic Vedic rituals from the sacred land of India.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-white text-[#FF6A00] px-7 py-3 text-[14px] font-bold hover:bg-[#FFF0E6] transition-colors"
              >
                Book Now <RiArrowRightLine />
              </Link>
            </div>
          </div>
        </AnimateOnScroll>

        {/* ── Prev / Next Navigation ── */}
        {(prevService || nextService) && (
          <AnimateOnScroll variant="fade-up">
            <div className="flex flex-col sm:flex-row gap-4">
              {prevService ? (
                <Link
                  href={`/puja-services/vedic-puja/${prevService.slug}`}
                  className="flex-1 flex items-center gap-4 rounded-xl border border-[#F0E8DF] bg-[#FAFAFA] hover:bg-[#FFF0E6] hover:border-[#FF6A00]/30 transition-colors p-5"
                >
                  <span className="text-[#FF6A00] text-[20px]">←</span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#999] mb-1">Previous</p>
                    <p className="text-[14px] font-semibold text-[#1a1a1a]">{prevService.title}</p>
                  </div>
                </Link>
              ) : <div className="flex-1" />}

              {nextService ? (
                <Link
                  href={`/puja-services/vedic-puja/${nextService.slug}`}
                  className="flex-1 flex items-center justify-end gap-4 rounded-xl border border-[#F0E8DF] bg-[#FAFAFA] hover:bg-[#FFF0E6] hover:border-[#FF6A00]/30 transition-colors p-5 text-right"
                >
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

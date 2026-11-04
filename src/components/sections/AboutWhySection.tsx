import Image from "next/image";
import {
  RiVerifiedBadgeLine,
  RiShieldCheckLine,
  RiCalendarCheckLine,
  RiFlowerLine,
  RiHeartLine,
} from "react-icons/ri";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const PILLARS = [
  {
    icon: <RiVerifiedBadgeLine />,
    title: "Authenticity",
    description:
      "We value traditional Vedic rituals and genuine spiritual practices — ensuring every ceremony is conducted with reverence and correctness.",
  },
  {
    icon: <RiShieldCheckLine />,
    title: "Trust",
    description:
      "Every service is designed with complete transparency and devotion. We take responsibility for making your spiritual experience meaningful and reliable.",
  },
  {
    icon: <RiCalendarCheckLine />,
    title: "Convenience",
    description:
      "Experience sacred Puja services without worrying about distance or busy schedules. We make traditional rituals accessible wherever you are.",
  },
  {
    icon: <RiFlowerLine />,
    title: "Tradition",
    description:
      "We aim to preserve the beauty and importance of India's timeless spiritual heritage, honouring the wisdom passed down through generations.",
  },
  {
    icon: <RiHeartLine />,
    title: "Care",
    description:
      "Every Puja is treated as a deeply personal and meaningful experience. Your devotion matters to us — we bring the same care and sincerity to each service.",
  },
];

export default function AboutWhySection() {
  return (
    <section className="w-full bg-white py-16 lg:py-20" aria-label="Why Pujavdhi">
      <div className="mx-auto max-w-7xl px-6 lg:px-16">

        {/* Header */}
        <AnimateOnScroll variant="fade-up">
          <div className="flex flex-col items-center text-center mb-12">
            <p className="mb-2 text-[14px] font-bold uppercase tracking-[0.1em] text-[#FF6A00]">
              Why Pujavdhi
            </p>
            <h2 className="text-[26px] sm:text-[26px] lg:text-[28px] font-semibold text-[#1a1a1a] leading-tight">
              Why{" "}
              <span className="text-[#FF6A00]">Pujavdhi?</span>
            </h2>
            <div className="mt-3">
              <Image src="/om_icon.png" alt="Om" width={65} height={29} className="object-contain" />
            </div>
          </div>
        </AnimateOnScroll>

        {/* Pillars — 3 top, 2 centred bottom */}
        <div className="flex flex-col gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PILLARS.slice(0, 3).map((p, i) => (
              <AnimateOnScroll key={i} variant="fade-up" delay={i * 80}>
                <PillarCard {...p} />
              </AnimateOnScroll>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:w-2/3 lg:mx-auto">
            {PILLARS.slice(3).map((p, i) => (
              <AnimateOnScroll key={i} variant="fade-up" delay={i * 80}>
                <PillarCard {...p} />
              </AnimateOnScroll>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

function PillarCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-[#FFF8F3] rounded-2xl border border-[#F0EBE3] p-6 flex gap-4 items-start h-full">
      <span className="flex-shrink-0 w-11 h-11 rounded-xl bg-[#FF6A00] flex items-center justify-center text-white text-[20px] mt-0.5">
        {icon}
      </span>
      <div>
        <h3 className="text-[15px] font-bold text-[#1a1a1a] leading-snug mb-1.5">{title}</h3>
        <p className="text-[13px] font-medium text-[#4b5563] leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

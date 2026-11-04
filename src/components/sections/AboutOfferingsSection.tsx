import Image from "next/image";
import {
  RiFireLine,
  RiCalendarEventLine,
  RiSparklingLine,
  RiEarthLine,
} from "react-icons/ri";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const OFFERINGS = [
  {
    icon: <RiFireLine />,
    
    title: "Traditional Puja Services",
    description:
      "Experience sacred rituals performed with devotion and according to traditional Vedic practices — from Ganesh Puja to Rudrabhishek and beyond.",
  },
  {
    icon: <RiCalendarEventLine />,
    title: "Puja for Special Occasions",
    description:
      "Celebrate festivals, birthdays, anniversaries, new beginnings, and important life milestones with divine blessings and authentic ceremonies.",
  },
  {
    icon: <RiSparklingLine />,
    title: "Personalized Spiritual Services",
    description:
      "Choose services tailored to your spiritual needs, occasion, and family traditions — making every puja meaningful and personal.",
  },
  {
    icon: <RiEarthLine />,
    title: "Services for Devotees Worldwide",
    description:
      "No matter where you live, Pujavdhi helps you stay connected with the spiritual traditions of India — serving devotees across the globe.",
  },
];

export default function AboutOfferingsSection() {
  return (
    <section className="w-full bg-[#FAFAFA] py-16 lg:py-20" aria-label="What We Offer">
      <div className="mx-auto max-w-7xl px-6 lg:px-16">

        {/* Header */}
        <AnimateOnScroll variant="fade-up">
          <div className="flex flex-col items-center text-center mb-12">
            <p className="mb-2 text-[14px] font-bold uppercase tracking-[0.1em] text-[#FF6A00]">
              What We Offer
            </p>
            <h2 className="text-[26px] sm:text-[26px] lg:text-[28px] font-semibold text-[#1a1a1a] leading-tight">
              What We{" "}
              <span className="text-[#FF6A00]">Offer</span>
            </h2>
            <div className="mt-3">
              <Image src="/om_icon.png" alt="Om" width={65} height={29} className="object-contain" />
            </div>
          </div>
        </AnimateOnScroll>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {OFFERINGS.map((item, i) => (
            <AnimateOnScroll key={i} variant="fade-up" delay={i * 80}>
              <div className="bg-white rounded-2xl border border-[#F0EBE3] p-6 h-full flex flex-col gap-4">
                {/* Icon circle */}
                <span className="w-12 h-12 rounded-xl bg-[#FFF0E6] flex items-center justify-center text-[#FF6A00] text-[22px]">
                  {item.icon}
                </span>
                <div>
                  <h3 className="mt-1 text-[15px] font-bold text-[#1a1a1a] leading-snug">
                    {item.title}
                  </h3>
                </div>
                {/* Description */}
                <p className="text-[13px] font-medium text-[#4b5563] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import {
  RiArrowRightLine,
  RiCalendarEventLine,
  RiShieldLine,
  RiMentalHealthLine,
  RiSunLine,
  RiDropLine,
  RiShieldCheckLine,
  RiHeartLine,
  RiGroupLine,
  RiStarLine,
  RiHeartPulseLine,
  RiLeafLine,
  RiFireLine,
  RiMoonLine,
  RiMedalLine,
  RiHandHeartLine,
  RiUserHeartLine,
  RiVoiceprintLine,
  RiFlowerLine,
} from "react-icons/ri";
import type { PujaService } from "@/config/services";
import dynamic from "next/dynamic";

const BookingModal = dynamic(() => import("@/components/ui/BookingModal"), { ssr: false });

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
  RiVoiceprintLine:   <RiVoiceprintLine />,
  RiMindMap:          <RiShieldLine />,
};

type ServiceCardProps = {
  service: PujaService;
  index?: number;
};

export default function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const imageRight = index % 2 !== 0;
  const [showModal, setShowModal] = useState(false);

  return (
    <article
      className="relative flex flex-col sm:flex-row overflow-hidden rounded-2xl min-h-[260px]"
      style={{ backgroundColor: "#FBF6F0" }}
    >

      {/* ── IMAGE ── */}
      <div
        className={`relative w-full sm:w-[44%] flex-shrink-0 min-h-[220px] sm:min-h-0 ${imageRight ? "sm:order-2" : "sm:order-1"}`}
      >
        <Image
          src={service.image}
          alt={service.title}
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, 44vw"
          className="object-cover object-center"
        />
        {/* Fade to card bg on the inner edge */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: imageRight
              ? `linear-gradient(to right, #FBF6F0 0%, #FBF6F010 35%)`
              : `linear-gradient(to left,  #FBF6F0 0%, #FBF6F010 35%)`,
          }}
          aria-hidden="true"
        />
      </div>

      {/* ── CONTENT ── */}
      <div
        className={`relative z-10 flex flex-col justify-center gap-3 px-8 py-7 flex-1 ${imageRight ? "sm:order-1" : "sm:order-2"}`}
      >

        {/* Eyebrow — lotus icon + text */}
        <div className="flex items-center gap-1.5">
          <RiFlowerLine className="text-[#FF6A00] text-[13px]" />
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FF6A00]">
            {service.eyebrow}
          </p>
        </div>

        {/* Title */}
        <h3 className="text-[28px] sm:text-[32px] font-bold leading-tight" style={{ color: "#2D1A0E" }}>
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-[13px] font-medium leading-relaxed text-[#5C4033] max-w-[420px] line-clamp-2">
          {service.description}
        </p>

        {/* Benefit chips — icon LEFT, label RIGHT, rounded-xl box */}
        <div className="flex flex-wrap items-center gap-3 mt-1">
          {service.benefitChips.map((chip, i) => (
            <div
              key={i}
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl border"
              style={{ backgroundColor: "#FFF0E6", borderColor: "#F5D5BB" }}
            >
              <span className="text-[#FF6A00] text-[18px] flex-shrink-0">
                {ICON_MAP[chip.icon] ?? <RiShieldLine />}
              </span>
              <span className="text-[12px] font-semibold leading-snug" style={{ color: "#2D1A0E" }}>
                {chip.label}
              </span>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px mt-1" style={{ backgroundColor: "#E8D5C4" }} />

        {/* Best for + Book Now */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-start gap-2">
            <RiCalendarEventLine className="text-[#FF6A00] text-[14px] flex-shrink-0 mt-[2px]" />
            <p className="text-[12px] leading-snug" style={{ color: "#5C4033" }}>
              <span className="font-bold" style={{ color: "#2D1A0E" }}>Best for: </span>
              {service.whenToPerform}
            </p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="flex-shrink-0 inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-[13px] font-semibold text-white whitespace-nowrap"
            style={{ backgroundColor: "#6B1F1F", boxShadow: "0 0 0 2px #C9914A" }}
          >
            Book Now
            <RiArrowRightLine className="text-[13px]" />
          </button>

          {showModal && <BookingModal service={service} onClose={() => setShowModal(false)} />}
        </div>

      </div>
    </article>
  );
}

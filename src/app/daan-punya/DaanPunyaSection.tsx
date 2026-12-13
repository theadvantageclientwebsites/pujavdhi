"use client";

import { useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { RiFlowerLine, RiCheckLine, RiArrowRightLine } from "react-icons/ri";
import type { DaanService, DaanPackage } from "@/config/daanPunya";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

// Same modal as vedic puja
const BookingModal = dynamic(() => import("@/components/ui/BookingModal"), { ssr: false });

function fmt(pence: number) {
  return `£${(pence / 100).toLocaleString("en-GB")}`;
}

// Adapt a DaanService + selected package into the PujaService shape BookingModal expects
function toServiceAdapter(service: DaanService, pkg: DaanPackage) {
  return {
    id:               service.id,
    slug:             service.slug,
    eyebrow:          service.eyebrow,
    title:            `${service.title} — ${pkg.label}`,
    deity:            service.eyebrow,
    description:      service.description,
    benefits:         service.benefits,
    benefitChips:     [] as [],
    whenToPerform:    "",
    ceremonyInvolves: "",
    pujasamagri:      "",
    mantras:          "",
    image:            service.image,
    amount:           pkg.amount,
  };
}

export default function DaanPunyaSection({ service, index }: { service: DaanService; index: number }) {
  const [selectedPkg, setSelectedPkg] = useState<DaanPackage>(service.packages[0]);
  const [showModal,   setShowModal]   = useState(false);
  const imageRight = index % 2 !== 0;

  const adapted = toServiceAdapter(service, selectedPkg);

  return (
    <section id={service.slug} className="scroll-mt-24">
      <AnimateOnScroll variant="fade-up">

        {/* Title */}
        <div className="flex items-center gap-2 mb-2">
          <RiFlowerLine className="text-[#FF6A00] text-[14px]" />
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF6A00]">{service.eyebrow}</p>
        </div>
        <h2 className="text-[26px] sm:text-[30px] font-bold leading-tight text-[#1a1a1a] mb-6">{service.title}</h2>

        {/* Image + content row */}
        <div className={`flex flex-col ${imageRight ? "lg:flex-row-reverse" : "lg:flex-row"} gap-10 lg:gap-14 items-start`}>

          {/* LEFT — image + benefits below */}
          <div className="flex-shrink-0 w-full lg:w-[42%] flex flex-col gap-5">
            <div className="relative rounded-2xl overflow-hidden border-2 border-[#FF6A00]/20 shadow-lg">
              <Image src={service.image} alt={service.title} width={500} height={380} unoptimized className="w-full h-auto object-cover" />
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#2D1A0E]/50 to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#FF6A00] flex items-center justify-center">
                  <RiFlowerLine className="text-white text-[11px]" />
                </span>
                <span className="text-[12px] font-bold text-white drop-shadow">{service.eyebrow}</span>
              </div>
            </div>

            {/* Benefits below image */}
            <ul className="flex flex-col gap-2.5">
              {service.benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#FF6A00] flex items-center justify-center mt-[2px]">
                    <RiCheckLine className="text-white text-[11px]" />
                  </span>
                  <span className="text-[13px] font-medium text-[#374151] leading-relaxed">{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT — description + package selector + book now */}
          <div className="flex-1 flex flex-col gap-5">

            <p className="text-[14px] font-medium leading-relaxed text-[#4b5563]">{service.description}</p>

            {/* Package selector */}
            <div className="bg-white rounded-xl border border-[#E8D5C4] p-5">
              <p className="text-[13px] font-bold text-[#1a1a1a] mb-4">Select Package</p>
              <div className="flex flex-col gap-3">
                {service.packages.map((pkg, i) => (
                  <label key={i}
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
                    <span className="text-[15px] font-bold text-[#FF6A00] flex-shrink-0">{fmt(pkg.amount)}</span>
                    <input type="radio" className="sr-only" checked={selectedPkg.label === pkg.label} onChange={() => setSelectedPkg(pkg)} />
                  </label>
                ))}
              </div>
            </div>

            {/* Book Now — opens same BookingModal as vedic puja */}
            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-[14px] font-semibold text-white whitespace-nowrap"
              style={{ backgroundColor: "#6B1F1F", boxShadow: "0 0 0 2px #C9914A" }}
            >
              Book Now — {fmt(selectedPkg.amount)} <RiArrowRightLine />
            </button>

          </div>
        </div>

        {/* Divider */}
        <div className="mt-16 h-px bg-[#E8D5C4]" />

      </AnimateOnScroll>

      {/* Same modal as vedic puja */}
      {showModal && <BookingModal service={adapted} onClose={() => setShowModal(false)} currency="gbp" />}
    </section>
  );
}

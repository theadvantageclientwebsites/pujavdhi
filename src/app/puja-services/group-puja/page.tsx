import Image from "next/image";
import Link from "next/link";
import { RiTimeLine, RiArrowRightLine } from "react-icons/ri";

export default function GroupPujaPage() {
  return (
    <main className="w-full min-h-[70vh] bg-[#FDF3EB] flex items-center justify-center px-6 py-20">

      {/* Mandala bg */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -right-20 top-1/2 -translate-y-1/2 opacity-20">
          <Image src="/home/hero_bg.png" alt="" width={500} height={500} className="object-contain" />
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-[480px]">

        {/* Om */}
        <Image src="/om_icon.png" alt="Om" width={55} height={24} className="object-contain mb-5 opacity-60" />

        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#FF6A00] mb-3">
          Coming Soon
        </p>

        <h1 className="text-[28px] sm:text-[32px] font-bold text-[#1a1a1a] leading-tight mb-4">
          Group Puja Services<br />
          <span className="text-[#FF6A00]">Are On Their Way</span>
        </h1>

        <p className="text-[14px] font-medium text-[#4b5563] leading-relaxed mb-8">
          We are working on bringing you authentic Group Puja experiences. Stay tuned — something truly divine is being prepared for you.
        </p>

        {/* Divider */}
        <div className="w-16 h-[2px] bg-[#FF6A00]/30 rounded-full mb-8" />

        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/puja-services/vedic-puja"
            className="inline-flex items-center gap-2 rounded-md bg-[#FF6A00] px-6 py-2.5 text-[14px] font-semibold text-white shadow-sm hover:bg-[#e55f00] transition-colors"
          >
            Explore Vedic Pujas <RiArrowRightLine />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md border border-[#FF6A00] bg-white px-6 py-2.5 text-[14px] font-semibold text-[#FF6A00] hover:bg-[#FFF0E6] transition-colors"
          >
            Back to Home
          </Link>
        </div>

      </div>
    </main>
  );
}

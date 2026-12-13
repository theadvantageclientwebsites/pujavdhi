import Image from "next/image";

export const metadata = {
  title: "Daan Punya | Pujavdhi",
  description: "Perform acts of Daan Punya — Brahman Bhoj, Feed Unprivileged Children, Feed Cow, and Donate Blanket.",
};

export default function DaanPunyaPage() {
  return (
    <main className="min-h-[70vh] w-full bg-[#FDF3EB] flex flex-col items-center justify-center px-6 py-20 text-center">
      <div className="mb-6">
        <Image src="/om_icon.png" alt="Om" width={60} height={26} className="object-contain mx-auto" />
      </div>

      <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#FF6A00] mb-3">
        Daan Punya
      </p>

      <h1 className="text-[28px] sm:text-[34px] font-bold text-[#1a1a1a] leading-tight mb-4">
        The Sacred Act of <span className="text-[#FF6A00]">Giving</span>
      </h1>

      <p className="max-w-[520px] text-[15px] font-medium text-[#4b5563] leading-relaxed">
        Daan (donation) and Punya (merit) are the cornerstones of a righteous life. 
        We are building this section to help you perform meaningful acts of charity — 
        Brahman Bhoj, feeding unprivileged children, feeding cows, and donating blankets 
        to those in need.
      </p>

      <p className="mt-4 text-[14px] font-medium text-[#FF6A00]">
        Coming Soon — stay tuned.
      </p>
    </main>
  );
}

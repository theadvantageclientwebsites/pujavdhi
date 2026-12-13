import Image from "next/image";
import Link from "next/link";
import { DAAN_SERVICES } from "@/config/daanPunya";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import { RiArrowRightLine, RiFlowerLine, RiCheckLine } from "react-icons/ri";

export const metadata = {
  title: "Daan Punya | Pujavdhi",
  description: "Perform sacred acts of Daan Punya — Brahman Bhoj, Feed Unprivileged Children, Feed Cow, and Donate Blanket.",
};

export default function DaanPunyaPage() {
  return (
    <main className="w-full bg-white">

      {/* ── Hero ── */}
      <section className="relative w-full bg-[#FDF3EB] overflow-hidden py-14 lg:py-20">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -right-24 top-1/2 -translate-y-1/2">
            <Image src="/home/hero_bg.png" alt="" width={560} height={560} className="opacity-20 object-contain" />
          </div>
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-16 text-center">
          <AnimateOnScroll variant="fade-up">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#FF6A00]">Sacred Acts of Giving</p>
            <h1 className="text-[28px] sm:text-[34px] lg:text-[40px] font-bold leading-tight text-[#1a1a1a]">
              Daan <span className="text-[#FF6A00]">Punya</span>
            </h1>
            <div className="mt-4 flex justify-center">
              <Image src="/om_icon.png" alt="Om" width={60} height={26} className="object-contain" />
            </div>
            <p className="mt-4 max-w-[560px] mx-auto text-[15px] font-medium text-[#4b5563] leading-relaxed">
              Daan is the foundation of a righteous life. Every act of giving — feeding the hungry, clothing the cold, honouring the learned — earns divine merit and brings peace to the giver and receiver alike.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── Service Cards ── */}
      <section className="w-full bg-[#FAFAFA] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-16 flex flex-col gap-6">
          {DAAN_SERVICES.map((service, i) => {
            const imageRight = i % 2 !== 0;
            return (
              <AnimateOnScroll key={service.id} variant="fade-up" delay={i * 80}>
                <article className="relative flex flex-col sm:flex-row overflow-hidden rounded-2xl min-h-[260px]" style={{ backgroundColor: "#FBF6F0" }}>

                  {/* Image */}
                  <div className={`relative w-full sm:w-[44%] flex-shrink-0 min-h-[220px] sm:min-h-0 ${imageRight ? "sm:order-2" : "sm:order-1"}`}>
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, 44vw"
                      className="object-cover object-center"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: imageRight
                          ? "linear-gradient(to right, #FBF6F0 0%, #FBF6F010 35%)"
                          : "linear-gradient(to left, #FBF6F0 0%, #FBF6F010 35%)",
                      }}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Content */}
                  <div className={`relative z-10 flex flex-col justify-center gap-3 px-8 py-7 flex-1 ${imageRight ? "sm:order-1" : "sm:order-2"}`}>
                    <div className="flex items-center gap-1.5">
                      <RiFlowerLine className="text-[#FF6A00] text-[13px]" />
                      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FF6A00]">{service.eyebrow}</p>
                    </div>
                    <h2 className="text-[26px] sm:text-[30px] font-bold leading-tight text-[#2D1A0E]">{service.title}</h2>
                    <p className="text-[13px] font-medium leading-relaxed text-[#5C4033] max-w-[420px] line-clamp-2">{service.description}</p>

                    {/* Package chips */}
                    <div className="flex flex-wrap items-center gap-3 mt-1">
                      {service.packages.map((pkg, j) => (
                        <div key={j} className="flex items-center gap-2 px-3 py-2 rounded-xl border" style={{ backgroundColor: "#FFF0E6", borderColor: "#F5D5BB" }}>
                          <RiCheckLine className="text-[#FF6A00] text-[14px] flex-shrink-0" />
                          <span className="text-[12px] font-semibold text-[#2D1A0E]">{pkg.label}</span>
                          <span className="text-[12px] font-bold text-[#FF6A00]">₹{(pkg.amount / 100).toLocaleString("en-IN")}</span>
                        </div>
                      ))}
                    </div>

                    <div className="h-px mt-1" style={{ backgroundColor: "#E8D5C4" }} />

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <ul className="flex flex-col gap-1">
                        {service.benefits.slice(0, 2).map((b, j) => (
                          <li key={j} className="flex items-start gap-2 text-[12px] text-[#5C4033]">
                            <RiCheckLine className="text-[#FF6A00] flex-shrink-0 mt-[2px]" />
                            {b}
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={`/daan-punya/${service.slug}`}
                        className="flex-shrink-0 inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-[13px] font-semibold text-white whitespace-nowrap"
                        style={{ backgroundColor: "#6B1F1F", boxShadow: "0 0 0 2px #C9914A" }}
                      >
                        Book Now <RiArrowRightLine />
                      </Link>
                    </div>
                  </div>
                </article>
              </AnimateOnScroll>
            );
          })}
        </div>
      </section>

    </main>
  );
}

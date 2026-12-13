import { DAAN_SERVICES } from "@/config/daanPunya";
import DaanPunyaSection from "./DaanPunyaSection";

export const metadata = {
  title: "Daan Punya | Pujavdhi",
  description: "Perform sacred acts of Daan Punya — Brahman Bhoj, Feed Unprivileged Children, Feed Cow, and Donate Blanket.",
};

export default function DaanPunyaPage() {
  return (
    <main className="w-full bg-white">

      {/* ── All 4 Puja Sections ── */}
      <div className="mx-auto max-w-7xl px-6 lg:px-16 py-12 lg:py-16 flex flex-col gap-20">
        {DAAN_SERVICES.map((service, i) => (
          <DaanPunyaSection key={service.id} service={service} index={i} />
        ))}
      </div>

    </main>
  );
}

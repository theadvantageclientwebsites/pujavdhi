import { notFound } from "next/navigation";
import { DAAN_SERVICES } from "@/config/daanPunya";
import DaanPunyaDetailClient from "./DaanPunyaDetailClient";

export function generateStaticParams() {
  return DAAN_SERVICES.map((s) => ({ slug: s.slug }));
}

export default async function DaanPunyaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = DAAN_SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const prevService = DAAN_SERVICES[service.id - 2] ?? null;
  const nextService = DAAN_SERVICES[service.id] ?? null;

  return (
    <DaanPunyaDetailClient
      service={service}
      prevService={prevService}
      nextService={nextService}
    />
  );
}

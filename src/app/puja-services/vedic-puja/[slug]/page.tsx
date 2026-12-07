// Server Component — only exports generateStaticParams + passes props to client
import { notFound } from "next/navigation";
import { PUJA_SERVICES } from "@/config/services";
import PujaDetailClient from "./PujaDetailClient";

export function generateStaticParams() {
  return PUJA_SERVICES.map((s) => ({ slug: s.slug }));
}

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
    <PujaDetailClient
      service={service}
      prevService={prevService}
      nextService={nextService}
    />
  );
}

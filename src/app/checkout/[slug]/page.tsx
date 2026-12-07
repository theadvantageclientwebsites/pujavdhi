// Server Component — handles generateStaticParams and passes service to client
import { notFound } from "next/navigation";
import { PUJA_SERVICES } from "@/config/services";
import CheckoutClient from "./CheckoutClient";

export function generateStaticParams() {
  return PUJA_SERVICES.map((s) => ({ slug: s.slug }));
}

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = PUJA_SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  return <CheckoutClient service={service} />;
}

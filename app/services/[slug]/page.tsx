import React from "react";
import { notFound } from "next/navigation";
import { DEMO_SERVICES } from "@/lib/data/demo-data";
import { ServiceDetailAnimated } from "@/components/services/ServiceDetailAnimated";

export function generateStaticParams() {
  return DEMO_SERVICES.map((s) => ({ slug: s.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = DEMO_SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailAnimated service={service} />;
}

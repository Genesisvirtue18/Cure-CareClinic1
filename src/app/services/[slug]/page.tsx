import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_SERVICES, getServiceBySlug } from "@/data/services-data";
import ServiceDetailClient from "@/components/ServiceDetailClient";

export function generateStaticParams() {
  return ALL_SERVICES.map((svc) => ({
    slug: svc.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found | Cure And Care Clinic",
    };
  }

  return {
    title: `${service.title} in Saharanpur | Cure And Care Clinic`,
    description: `${service.description} Consult ${service.doctor} on Delhi Road, Saharanpur.`,
  };
}

export default async function ServiceSubpage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailClient service={service} />;
}

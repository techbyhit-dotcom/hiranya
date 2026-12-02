import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services, getService } from "@/data/services";
import { buildServiceDetail } from "@/lib/servicePagesData";
import { buildMetadata } from "@/lib/metadata";
import { heroImage } from "@/lib/imageMap";
import { ServiceDetailView } from "@/components/ServiceDetailView";

/** 24h ISR — keep in sync with lib/seoConfig.ts REVALIDATE_SECONDS */
export const revalidate = 86400;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) {
    return { title: "Service not found", robots: { index: false, follow: false } };
  }
  const detail = buildServiceDetail(service);
  return buildMetadata({
    title: detail.title,
    description: detail.metaDescription,
    path: `/services/${service.slug}`,
    indexable: service.indexable,
    image: heroImage(service.imageGroup, `svc-${service.slug}`),
    imageAlt: `${service.name} by Hiranya Enterprises`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const detail = buildServiceDetail(service);
  return <ServiceDetailView detail={detail} />;
}

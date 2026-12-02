import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { primaryLocations, getPrimaryLocation } from "@/data/locations";
import { buildMetadata } from "@/lib/metadata";
import { heroImage } from "@/lib/imageMap";
import { LocationCityView } from "@/components/LocationCityView";

/** 24h ISR — keep in sync with lib/seoConfig.ts REVALIDATE_SECONDS */
export const revalidate = 86400;

export function generateStaticParams() {
  return primaryLocations.map((l) => ({ city: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const loc = getPrimaryLocation(city);
  if (!loc) {
    return { title: "Location not found", robots: { index: false, follow: false } };
  }
  return buildMetadata({
    title: loc.seoTitle,
    description: loc.metaDescription,
    path: `/locations/${loc.slug}`,
    image: heroImage("invisible-grills", `loc-hero-${loc.slug}`),
    imageAlt: `Safety nets and invisible grills in ${loc.displayName}`,
  });
}

export default async function LocationCityPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const loc = getPrimaryLocation(city);
  if (!loc) notFound();
  return <LocationCityView location={loc} />;
}

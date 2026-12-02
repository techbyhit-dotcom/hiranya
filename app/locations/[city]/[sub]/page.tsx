import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allLocationSubParams, resolveLocationSub } from "@/data/locations";
import { buildMetadata } from "@/lib/metadata";
import { heroImage } from "@/lib/imageMap";
import { siteConfig } from "@/lib/config";
import {
  LocationCityServiceView,
  LocationLocalityView,
} from "@/components/LocationSubView";

/** 24h ISR — keep in sync with lib/seoConfig.ts REVALIDATE_SECONDS */
export const revalidate = 86400;

export function generateStaticParams() {
  return allLocationSubParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string; sub: string }>;
}): Promise<Metadata> {
  const { city, sub } = await params;
  const resolved = resolveLocationSub(city, sub);
  if (!resolved) {
    return { title: "Location not found", robots: { index: false, follow: false } };
  }

  if (resolved.kind === "city-service") {
    const { city: c, cityService: cs } = resolved;
    return buildMetadata({
      title: cs.seoTitle,
      description: cs.metaDescription,
      path: `/locations/${c.slug}/${cs.serviceSlug}`,
      image: heroImage("safety-nets", `${c.slug}-${cs.serviceSlug}`),
      imageAlt: `${cs.serviceName} in ${c.displayName}`,
    });
  }

  const { city: c, locality: l } = resolved;
  return buildMetadata({
    title: `${l.headline} | ${siteConfig.name}`,
    description: l.metaDescription,
    path: `/locations/${c.slug}/${l.slug}`,
    image: heroImage("invisible-grills", `locality-${c.slug}-${l.slug}`),
    imageAlt: `${l.headline} by ${siteConfig.name}`,
  });
}

export default async function LocationSubPage({
  params,
}: {
  params: Promise<{ city: string; sub: string }>;
}) {
  const { city, sub } = await params;
  const resolved = resolveLocationSub(city, sub);
  if (!resolved) notFound();

  if (resolved.kind === "city-service") {
    return (
      <LocationCityServiceView
        city={resolved.city}
        cityService={resolved.cityService}
      />
    );
  }

  return (
    <LocationLocalityView
      city={resolved.city}
      locality={resolved.locality}
    />
  );
}

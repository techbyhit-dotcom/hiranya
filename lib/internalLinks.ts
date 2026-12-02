import { services, getService, Service, featuredServices } from "@/data/services";
import { cities, City } from "@/data/cities";
import { Area, areasByCity, nearbyAreas, areas } from "@/data/areas";
import { categories } from "@/data/categories";
import { ResolvedPage } from "./routes";

export interface LinkItem {
  label: string;
  href: string;
}

// Explicit priority cross-links from the SEO strategy.
const crossLinks: Record<string, string[]> = {
  "invisible-grills": [
    "balcony-safety-nets",
    "child-safety-nets",
    "pet-safety-nets",
    "bird-protection-nets",
    "pigeon-nets",
    "bird-spikes",
  ],
  "safety-nets": [
    "balcony-nets",
    "pigeon-nets",
    "kids-safety-nets",
    "terrace-safety-nets",
    "invisible-grills",
  ],
};

export function relatedServices(service: Service, count = 6): Service[] {
  const out = new Map<string, Service>();

  // 1) Explicit cross-links for this category
  for (const slug of crossLinks[service.categorySlug] ?? []) {
    const s = getService(slug);
    if (s && s.slug !== service.slug) out.set(s.slug, s);
  }

  // 2) Same-category siblings (featured first)
  const siblings = services
    .filter((s) => s.categorySlug === service.categorySlug && s.slug !== service.slug)
    .sort((a, b) => a.priority - b.priority);
  for (const s of siblings) {
    if (out.size >= count) break;
    out.set(s.slug, s);
  }

  // 3) Top featured services to fill
  for (const s of featuredServices) {
    if (out.size >= count) break;
    if (s.slug !== service.slug) out.set(s.slug, s);
  }

  return Array.from(out.values()).slice(0, count);
}

/** Build the href for a service in an optional location context. */
export function serviceHref(serviceSlug: string, locationSlug?: string): string {
  return locationSlug ? `/${serviceSlug}-${locationSlug}` : `/services/${serviceSlug}`;
}

export function buildInternalLinks(page: ResolvedPage) {
  const { service, city, area } = page;
  const locationSlug = area?.slug ?? city?.slug;

  // Related services (same location context if present)
  const related: LinkItem[] = relatedServices(service, 6).map((s) => ({
    label: locationSlug ? `${s.name} in ${page.locationName}` : s.name,
    href: serviceHref(s.slug, locationSlug),
  }));

  // Nearby areas (same service, other areas in the city)
  let nearby: LinkItem[] = [];
  if (area) {
    nearby = nearbyAreas(area, 8).map((a) => ({
      label: `${service.name} in ${a.name}`,
      href: serviceHref(service.slug, a.slug),
    }));
  } else if (city) {
    nearby = areasByCity(city.slug)
      .slice(0, 8)
      .map((a) => ({
        label: `${service.name} in ${a.name}`,
        href: serviceHref(service.slug, a.slug),
      }));
  }

  // Related cities (same service, other cities)
  const relatedCities: LinkItem[] = cities
    .filter((c) => c.slug !== city?.slug)
    .map((c) => ({
      label: `${service.name} in ${c.name}`,
      href: serviceHref(service.slug, c.slug),
    }));

  // Popular services (top featured)
  const popularServices: LinkItem[] = featuredServices.slice(0, 8).map((s) => ({
    label: s.name,
    href: serviceHref(s.slug, locationSlug),
  }));

  // Hub links
  const hubs: LinkItem[] = [];
  const category = categories.find((c) => c.slug === service.categorySlug);
  if (category) hubs.push({ label: category.name, href: `/categories/${category.slug}` });
  if (city) hubs.push({ label: `${city.name} Services`, href: `/cities/${city.slug}` });
  if (area) hubs.push({ label: `Services in ${area.name}`, href: `/areas/${area.slug}` });
  hubs.push({ label: "Karnataka", href: "/states/karnataka" });
  hubs.push({ label: "Contact", href: "/contact" });

  return { related, nearby, relatedCities, popularServices, hubs };
}

/** Popular Bengaluru + Mysuru areas for footer / hub linking. */
export function popularAreas(citySlug: string, count = 10): Area[] {
  return areasByCity(citySlug).slice(0, count);
}

export const allAreasCount = areas.length;

/**
 * "Available locations for {service}" — city + per-city area links pointing at
 * the relevant service-location pages. Every service-area page is generated, so
 * by default we surface ALL areas in both cities (Feather Guard style). Pass a
 * `perCity` limit only where a shorter list is needed.
 */
export function availableLocationLinks(service: Service, perCity?: number) {
  const cityLinks: LinkItem[] = cities.map((c) => ({
    label: `${service.name} in ${c.name}`,
    href: serviceHref(service.slug, c.slug),
  }));
  const groups = cities.map((c) => {
    const list = areasByCity(c.slug);
    const picked = perCity ? list.slice(0, perCity) : list;
    return {
      city: c,
      links: picked.map((a) => ({
        label: a.name,
        href: serviceHref(service.slug, a.slug),
      })),
    };
  });
  return { cityLinks, groups };
}

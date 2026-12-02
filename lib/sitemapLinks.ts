import { services, featuredServices, getService, servicesByCategory } from "@/data/services";
import { categories } from "@/data/categories";
import { cities } from "@/data/cities";
import { areasByCity, isAreaHubIndexable } from "@/data/areas";
import { primaryLocations, curatedLocalitiesForCity } from "@/data/locations";
import { blogPosts } from "@/data/blog";
import { isServiceAreaIndexable } from "@/lib/routes";
import type { LinkItem } from "./internalLinks";

export interface SitemapSection {
  title: string;
  links: LinkItem[];
}

const cityName = (slug: string) =>
  cities.find((c) => c.slug === slug)?.name ?? slug;

/** Every service in a given city, as service-city links (always indexable). */
function servicesInCity(citySlug: string): LinkItem[] {
  return services.map((s) => ({
    label: `${s.name} in ${cityName(citySlug)}`,
    href: `/${s.slug}-${citySlug}`,
  }));
}

/** One service across indexable areas of a city only. */
function serviceAcrossAreas(
  serviceSlug: string,
  serviceName: string,
  citySlug: string
): LinkItem[] {
  const service = getService(serviceSlug);
  if (!service) return [];
  return areasByCity(citySlug)
    .filter((a) => isServiceAreaIndexable(service, a))
    .map((a) => ({
      label: `${serviceName} in ${a.name}`,
      href: `/${serviceSlug}-${a.slug}`,
    }));
}

function categoryServicesInCity(
  categorySlug: string,
  citySlug: string
): LinkItem[] {
  return servicesByCategory(categorySlug).map((s) => ({
    label: `${s.name} in ${cityName(citySlug)}`,
    href: `/${s.slug}-${citySlug}`,
  }));
}

/** Grouped sections rendered on the user-facing /html-sitemap page. */
export function sitemapSections(): SitemapSection[] {
  const sections: SitemapSection[] = [];

  sections.push({
    title: "All Services",
    links: services
      .filter((s) => s.indexable)
      .map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
  });

  sections.push({
    title: "North & Central Karnataka Cities",
    links: primaryLocations.map((loc) => ({
      label: loc.displayName,
      href: `/locations/${loc.slug}`,
    })),
  });

  sections.push({
    title: "Regional City Service Pages",
    links: primaryLocations.flatMap((loc) =>
      loc.cityServices.map((cs) => ({
        label: `${cs.serviceName} in ${loc.name}`,
        href: `/locations/${loc.slug}/${cs.serviceSlug}`,
      }))
    ),
  });

  sections.push({
    title: "Regional Locality Pages",
    links: primaryLocations.flatMap((loc) =>
      curatedLocalitiesForCity(loc.slug).map((sub) => ({
        label: `${sub.name}, ${loc.name}`,
        href: `/locations/${loc.slug}/${sub.slug}`,
      }))
    ),
  });

  sections.push({
    title: "Categories",
    links: categories.map((c) => ({
      label: c.name,
      href: `/categories/${c.slug}`,
    })),
  });

  sections.push({
    title: "Cities & State",
    links: [
      ...cities.map((c) => ({ label: c.name, href: `/cities/${c.slug}` })),
      { label: "Karnataka", href: "/states/karnataka" },
    ],
  });

  sections.push({
    title: "Bengaluru Service Pages",
    links: servicesInCity("bengaluru"),
  });

  sections.push({
    title: "Mysuru Service Pages",
    links: servicesInCity("mysuru"),
  });

  sections.push({
    title: "Bengaluru Area Pages",
    links: areasByCity("bengaluru")
      .filter(isAreaHubIndexable)
      .map((a) => ({ label: a.name, href: `/areas/${a.slug}` })),
  });

  sections.push({
    title: "Mysuru Area Pages",
    links: areasByCity("mysuru")
      .filter(isAreaHubIndexable)
      .map((a) => ({ label: a.name, href: `/areas/${a.slug}` })),
  });

  sections.push({
    title: "Popular Invisible Grill Pages",
    links: [
      ...serviceAcrossAreas("invisible-grills", "Invisible Grills", "bengaluru"),
      ...serviceAcrossAreas("invisible-grills", "Invisible Grills", "mysuru"),
    ],
  });

  sections.push({
    title: "Safety Net Pages",
    links: categoryServicesInCity("safety-nets", "bengaluru"),
  });

  sections.push({
    title: "Bird & Pigeon Net Pages",
    links: [
      ...categoryServicesInCity("bird-nets", "bengaluru"),
      ...categoryServicesInCity("pigeon-nets", "bengaluru"),
    ],
  });

  sections.push({
    title: "Cloth Hanger Pages",
    links: categoryServicesInCity("cloth-hangers", "bengaluru"),
  });

  sections.push({
    title: "Sports Net Pages",
    links: categoryServicesInCity("sports-nets", "bengaluru"),
  });

  sections.push({
    title: "Bird Spike Pages",
    links: categoryServicesInCity("bird-spikes", "bengaluru"),
  });

  if (blogPosts.length) {
    sections.push({
      title: "Blog",
      links: blogPosts.map((p) => ({
        label: p.title,
        href: `/blog/${p.slug}`,
      })),
    });
  }

  return sections;
}

/** Quick top-of-page anchors for the sitemap. */
export const sitemapTopServices: LinkItem[] = featuredServices
  .slice(0, 8)
  .map((s) => ({ label: s.name, href: `/services/${s.slug}` }));

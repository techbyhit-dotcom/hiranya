import { categories } from "@/data/categories";
import { servicesByCategory } from "@/data/services";
import { cities } from "@/data/cities";
import { areasByCity } from "@/data/areas";
import { primaryLocations } from "@/data/locations";

export interface MegaServiceColumn {
  category: { slug: string; name: string; tagline: string };
  services: { slug: string; name: string }[];
}

/** Services mega menu: category columns with their services. */
export function servicesMega(): MegaServiceColumn[] {
  return [...categories]
    .sort((a, b) => a.priority - b.priority)
    .map((c) => ({
      category: { slug: c.slug, name: c.name, tagline: c.tagline },
      services: servicesByCategory(c.slug).map((s) => ({
        slug: s.slug,
        name: s.name,
      })),
    }));
}

export interface MegaAreaColumn {
  city: { slug: string; name: string; href: string };
  areas: { slug: string; name: string; href: string }[];
}

/** Areas mega menu: primary Karnataka regions plus Bengaluru & Mysuru areas. */
export function areasMega(topPerCity = 12): MegaAreaColumn[] {
  const regionalCol: MegaAreaColumn = {
    city: {
      slug: "karnataka-regions",
      name: "North & Central Karnataka",
      href: "/locations",
    },
    areas: primaryLocations.map((loc) => ({
      slug: loc.slug,
      name: loc.displayName,
      href: `/locations/${loc.slug}`,
    })),
  };

  const cityCols: MegaAreaColumn[] = cities.map((c) => ({
    city: { slug: c.slug, name: c.name, href: `/cities/${c.slug}` },
    areas: areasByCity(c.slug)
      .slice(0, topPerCity)
      .map((a) => ({
        slug: a.slug,
        name: a.name,
        href: `/areas/${a.slug}`,
      })),
  }));

  return [regionalCol, ...cityCols];
}

export const mainNav: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Locations", href: "/locations" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

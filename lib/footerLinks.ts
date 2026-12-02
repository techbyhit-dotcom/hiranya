import { featuredServices, getService } from "@/data/services";
import { areasByCity, getArea } from "@/data/areas";
import { primaryLocations } from "@/data/locations";
import type { LinkItem } from "./internalLinks";

export interface FooterColumn {
  title: string;
  links: LinkItem[];
}

/** A service-in-location link, skipped silently if the service slug is unknown. */
function svcLoc(serviceSlug: string, locationSlug: string, label: string): LinkItem | null {
  if (!getService(serviceSlug)) return null;
  return { label, href: `/${serviceSlug}-${locationSlug}` };
}

function compact(items: (LinkItem | null)[]): LinkItem[] {
  return items.filter((x): x is LinkItem => x !== null);
}

/** Column 2: top main services pointing to canonical /services/{slug}. */
export function mainServicesColumn(): FooterColumn {
  return {
    title: "Main Services",
    links: featuredServices.slice(0, 8).map((s) => ({
      label: s.name,
      href: `/services/${s.slug}`,
    })),
  };
}

/** Column 3: Regional City Hubs across North & Central Karnataka. */
export function regionalCitiesColumn(): FooterColumn {
  return {
    title: "Karnataka Cities",
    links: [
      ...primaryLocations.map((loc) => ({
        label: loc.displayName,
        href: `/locations/${loc.slug}`,
      })),
      { label: "Bengaluru", href: "/cities/bengaluru" },
      { label: "Mysuru", href: "/cities/mysuru" },
    ],
  };
}

/** Column 4: Popular City-Service Pages. */
export function popularSolutionsColumn(): FooterColumn {
  const links = compact([
    { label: "Safety Nets in Hosapete", href: "/locations/hosapete/safety-nets" },
    { label: "Invisible Grills in Hubballi", href: "/locations/hubballi/invisible-grills" },
    { label: "Balcony Safety Nets in Hubli", href: "/locations/hubballi/balcony-safety-nets" },
    { label: "Safety Nets in Ballari", href: "/locations/ballari/safety-nets" },
    { label: "Invisible Grills in Dharwad", href: "/locations/dharwad/invisible-grills" },
    svcLoc("invisible-grills", "bengaluru", "Invisible Grills in Bengaluru"),
    svcLoc("balcony-safety-nets", "bengaluru", "Balcony Safety Nets in Bengaluru"),
    (() => {
      const a = getArea("whitefield");
      return a ? svcLoc("invisible-grills", a.slug, `Invisible Grills in ${a.name}`) : null;
    })(),
  ]);
  return { title: "Popular Pages", links };
}

/** Columns 5 & 6: area hub links per city. */
export function areaColumn(citySlug: string, title: string, count: number): FooterColumn {
  return {
    title,
    links: areasByCity(citySlug)
      .slice(0, count)
      .map((a) => ({ label: a.name, href: `/areas/${a.slug}` })),
  };
}

export function footerColumns(): FooterColumn[] {
  return [
    mainServicesColumn(),
    regionalCitiesColumn(),
    popularSolutionsColumn(),
    areaColumn("bengaluru", "Bengaluru Areas", 8),
    areaColumn("mysuru", "Mysuru Areas", 7),
  ];
}

/** Utility / policy links shown in the footer bottom rows. */
export const footerUtilityLinks: LinkItem[] = [
  { label: "All Services", href: "/services" },
  { label: "Karnataka Locations", href: "/locations" },
  { label: "All Areas", href: "/areas" },
  { label: "Sitemap", href: "/html-sitemap" },
  { label: "Cities", href: "/cities" },
  { label: "Karnataka", href: "/states/karnataka" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

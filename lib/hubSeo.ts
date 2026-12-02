import type { Metadata } from "next";
import { buildMetadata } from "./metadata";
import { siteConfig } from "./config";
import type { City } from "@/data/cities";
import type { Area } from "@/data/areas";
import type { Category } from "@/data/categories";
import type { BlogPost } from "@/data/blog";

/** Shared SEO metadata for city hub pages (`/cities/[city]`). */
export function cityHubMetadata(city: City): Metadata {
  if (city.slug === "bengaluru") {
    return buildMetadata({
      title: `Invisible Grills & Safety Nets in Bengaluru (Bangalore) | ${siteConfig.name}`,
      description: `Premium invisible grills, balcony safety nets, child & pet nets, bird & pigeon nets and cloth hangers across every area in Bengaluru (Bangalore). Free inspection & warranty. Call ${siteConfig.phoneDisplay}.`,
      path: `/cities/${city.slug}`,
    });
  }
  return buildMetadata({
    title: `Invisible Grills & Safety Nets in ${city.name} | ${siteConfig.name}`,
    description: `Premium invisible grills, safety nets, bird & pigeon nets and cloth hangers in ${city.name}. Free inspection & honest pricing. Call ${siteConfig.phoneDisplay}.`,
    path: `/cities/${city.slug}`,
  });
}

/** Shared SEO metadata for area hub pages (`/areas/[area]`). */
export function areaHubMetadata(area: Area, indexable: boolean): Metadata {
  if (area.citySlug === "bengaluru") {
    return buildMetadata({
      title: `Invisible Grills & Safety Nets in ${area.name}, Bangalore | ${siteConfig.name}`,
      description: `Top-rated invisible grills, balcony safety nets, child safety nets, pigeon nets & cloth hangers in ${area.name}, Bengaluru (Bangalore). Free site inspection & warranty. Call ${siteConfig.phoneDisplay}.`,
      path: `/areas/${area.slug}`,
      indexable,
    });
  }
  return buildMetadata({
    title: `Invisible Grills & Safety Nets in ${area.name}, ${area.cityName} | ${siteConfig.name}`,
    description: `Premium invisible grills, safety nets & bird protection in ${area.name}, ${area.cityName}. Free inspection & honest pricing. Call ${siteConfig.phoneDisplay}.`,
    path: `/areas/${area.slug}`,
    indexable,
  });
}

/** Shared SEO metadata for category hub pages (`/categories/[category]`). */
export function categoryHubMetadata(category: Category): Metadata {
  return buildMetadata({
    title: `${category.name} in Karnataka | ${siteConfig.name}`,
    description: `${category.description} Available across Bengaluru & Mysuru with free inspection. Call ${siteConfig.phoneDisplay}.`,
    path: `/categories/${category.slug}`,
  });
}

/** Shared SEO metadata for state hub pages (`/states/[state]`). */
export function stateHubMetadata(stateName: string, stateSlug: string): Metadata {
  return buildMetadata({
    title: `Invisible Grills & Safety Nets in ${stateName} | ${siteConfig.name}`,
    description: `Premium invisible grills, safety nets, bird & pigeon nets and cloth hangers across ${stateName} - Bengaluru, Mysuru and surrounding areas. Call ${siteConfig.phoneDisplay}.`,
    path: `/states/${stateSlug}`,
  });
}

/** Shared SEO metadata for blog posts (`/blog/[slug]`). */
export function blogPostMetadata(post: BlogPost, image?: string): Metadata {
  return buildMetadata({
    title: `${post.title} | ${siteConfig.name}`,
    description: post.description,
    path: `/blog/${post.slug}`,
    image,
  });
}

/** Breadcrumb items for hub pages (Home → section → current). */
export function hubBreadcrumbs(
  section: { name: string; url: string },
  current: { name: string; url: string }
) {
  return [
    { name: "Home", url: "/" },
    section,
    current,
  ];
}

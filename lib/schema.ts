import { siteConfig, realSocialLinks } from "./config";
import { aggregateRating, testimonials } from "@/data/testimonials";
import { cities } from "@/data/cities";
import { areas } from "@/data/areas";
import { FAQ } from "@/data/faqs";

const SITE = siteConfig.url;

export function organizationSchema() {
  const sameAs = [
    ...realSocialLinks(),
    ...(siteConfig.googleBusinessProfileUrl ? [siteConfig.googleBusinessProfileUrl] : []),
  ];
  return {
    "@type": "Organization",
    "@id": `${SITE}/#organization`,
    name: siteConfig.name,
    url: SITE,
    email: siteConfig.email,
    telephone: siteConfig.phoneIntl,
    logo: `${SITE}/logo.png`,
    image: `${SITE}/og-image.jpg`,
    description: siteConfig.description,
    areaServed: areaServedList(),
    sameAs,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phoneIntl,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["en", "kn", "hi"],
    },
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${SITE}/#website`,
    url: SITE,
    name: siteConfig.name,
    description: siteConfig.description,
    publisher: { "@id": `${SITE}/#organization` },
  };
}

export function localBusinessSchema(opts?: {
  name?: string;
  url?: string;
  areaName?: string;
  geo?: { latitude: number; longitude: number };
  includeRating?: boolean;
}) {
  return {
    "@type": "LocalBusiness",
    "@id": `${opts?.url ?? SITE}/#localbusiness`,
    name: opts?.name ?? siteConfig.name,
    image: `${SITE}/og-image.jpg`,
    url: opts?.url ?? SITE,
    telephone: siteConfig.phoneIntl,
    email: siteConfig.email,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      ...(siteConfig.address.streetAddress
        ? { streetAddress: siteConfig.address.streetAddress }
        : {}),
      addressLocality:
        opts?.areaName ?? siteConfig.address.locality ?? "Bengaluru",
      addressRegion: siteConfig.state,
      ...(siteConfig.address.postalCode
        ? { postalCode: siteConfig.address.postalCode }
        : {}),
      addressCountry: siteConfig.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: opts?.geo?.latitude ?? siteConfig.geo.latitude,
      longitude: opts?.geo?.longitude ?? siteConfig.geo.longitude,
    },
    areaServed: areaServedList(),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "08:00",
      closes: "20:00",
    },
    ...(opts?.includeRating
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: aggregateRating.ratingValue,
            reviewCount: aggregateRating.reviewCount,
            bestRating: aggregateRating.bestRating,
            worstRating: aggregateRating.worstRating,
          },
        }
      : {}),
  };
}

export function serviceSchema(opts: {
  name: string;
  description: string;
  url: string;
  areaName: string | string[];
  serviceType: string;
}) {
  const areaServed = Array.isArray(opts.areaName)
    ? opts.areaName.map((name) => ({ "@type": "Place", name }))
    : opts.areaName
      ? { "@type": "Place", name: opts.areaName }
      : areaServedList();
  return {
    "@type": "Service",
    "@id": `${opts.url}#service`,
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: opts.url,
    provider: { "@id": `${SITE}/#organization` },
    areaServed,
    audience: { "@type": "Audience", audienceType: "Homeowners, Apartments, Commercial" },
  };
}

export function faqSchema(faqs: FAQ[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${SITE}${item.url}`,
    })),
  };
}

export function webPageSchema(opts: {
  url: string;
  name: string;
  description: string;
}) {
  return {
    "@type": "WebPage",
    "@id": `${opts.url}#webpage`,
    url: opts.url,
    name: opts.name,
    description: opts.description,
    isPartOf: { "@id": `${SITE}/#website` },
    about: { "@id": `${SITE}/#organization` },
  };
}

export function reviewSchema(count = 3) {
  return testimonials.slice(0, count).map((t) => ({
    "@type": "Review",
    author: { "@type": "Person", name: t.name },
    reviewRating: {
      "@type": "Rating",
      ratingValue: t.rating,
      bestRating: 5,
    },
    reviewBody: t.text,
    itemReviewed: { "@id": `${SITE}/#organization` },
  }));
}

/** BlogPosting schema for `/blog/[slug]` pages. */
export function blogPostingSchema(opts: {
  title: string;
  description: string;
  slug: string;
  date: string;
  image: string;
}) {
  return {
    "@type": "BlogPosting",
    headline: opts.title,
    description: opts.description,
    datePublished: opts.date,
    dateModified: opts.date,
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: { "@type": "ImageObject", url: `${SITE}/logo.png` },
    },
    mainEntityOfPage: `${SITE}/blog/${opts.slug}`,
    image: opts.image.startsWith("http") ? opts.image : `${SITE}${opts.image}`,
  };
}

/**
 * Flat, deduped list of served locations as plain strings (State + cities + all
 * Bengaluru & Mysuru areas). Per schema.org best practice, location relevance
 * lives in `areaServed` (not in the `address`, which stays city-level). The
 * dedicated programmatic pages (e.g. /invisible-grills-whitefield) carry the
 * real per-area ranking signal.
 */
export function areaServedList(): string[] {
  return Array.from(
    new Set<string>([
      siteConfig.state,
      "Bangalore",
      "Hosapete",
      "Hospet",
      "Hubballi",
      "Hubli",
      "Dharwad",
      "Ballari",
      "Bellary",
      "Koppal",
      "Gangavathi",
      "Sandur",
      "Hampi",
      "Kamalapura",
      ...cities.map((c) => c.name),
      ...areas.map((a) => a.name),
    ])
  );
}

/** Wrap multiple schema nodes into a single @graph document. */
export function graph(...nodes: object[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}

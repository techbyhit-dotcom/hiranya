import { services, getService, Service, featuredServices } from "@/data/services";
import { cities, getCity, City } from "@/data/cities";
import { areas, getArea, Area, areasByCity } from "@/data/areas";
import {
  intents,
  getIntent,
  Intent,
  intentsByLength,
  indexableIntents,
} from "@/data/intents";
import { WARM_STATIC, INDEXABILITY } from "@/lib/seoConfig";

export type PageType =
  | "service"
  | "service-city"
  | "service-area"
  | "service-location-intent";

export interface ResolvedPage {
  type: PageType;
  slug: string;
  service: Service;
  city?: City;
  area?: Area;
  intent?: Intent;
  /** human-readable location name, "" for plain service page */
  locationName: string;
  indexable: boolean;
}

// Sort services longest-slug-first so the most specific service wins prefix matching.
const servicesByLength = [...services].sort(
  (a, b) => b.slug.length - a.slug.length
);

function resolveLocation(rest: string):
  | { kind: "city"; city: City }
  | { kind: "area"; area: Area }
  | null {
  const city = getCity(rest);
  if (city) return { kind: "city", city };
  const area = getArea(rest);
  if (area) return { kind: "area", area };
  return null;
}

/** Slugs that must never be handled by the programmatic [slug] route. */
const RESERVED_SLUGS = new Set([
  "sitemap.xml",
  "robots.txt",
  "favicon.ico",
  "icon.png",
]);

export function isReservedSlug(slug: string): boolean {
  if (RESERVED_SLUGS.has(slug)) return true;
  if (slug.includes(".")) return true;
  return false;
}

export function parseSlug(slug: string): ResolvedPage | null {
  if (isReservedSlug(slug)) return null;
  // 1) Exact service match
  const exact = getService(slug);
  if (exact) {
    return {
      type: "service",
      slug,
      service: exact,
      locationName: "",
      indexable: exact.indexable,
    };
  }

  // 2) Service prefix + remainder
  for (const service of servicesByLength) {
    const prefix = service.slug + "-";
    if (!slug.startsWith(prefix)) continue;
    const rest = slug.slice(prefix.length);

    // 2a) remainder is a city or area
    const loc = resolveLocation(rest);
    if (loc) {
      if (loc.kind === "city") {
        return {
          type: "service-city",
          slug,
          service,
          city: loc.city,
          locationName: loc.city.name,
          indexable: service.indexable,
        };
      }
      return {
        type: "service-area",
        slug,
        service,
        area: loc.area,
        city: getCity(loc.area.citySlug),
        locationName: loc.area.name,
        indexable: isServiceAreaIndexable(service, loc.area),
      };
    }

    // 2b) remainder is location + intent
    for (const intent of intentsByLength) {
      const suffix = "-" + intent.slug;
      if (!rest.endsWith(suffix)) continue;
      const locPart = rest.slice(0, rest.length - suffix.length);
      const locResolved = resolveLocation(locPart);
      if (!locResolved) continue;

      const city =
        locResolved.kind === "city"
          ? locResolved.city
          : getCity(locResolved.area.citySlug);
      const area = locResolved.kind === "area" ? locResolved.area : undefined;
      const locationName =
        locResolved.kind === "city"
          ? locResolved.city.name
          : locResolved.area.name;

      return {
        type: "service-location-intent",
        slug,
        service,
        city,
        area,
        intent,
        locationName,
        indexable: isIntentIndexable(service, intent, area),
      };
    }
  }

  return null;
}

// ---------------- Indexability rules (thin-content protection) ----------------

export function isServiceAreaIndexable(service: Service, area: Area): boolean {
  if (!service.indexable) return false;
  if (!INDEXABILITY.serviceAreaAllServices && !service.featured) return false;
  const cap =
    INDEXABILITY.serviceAreaRankCap[
      area.citySlug as keyof typeof INDEXABILITY.serviceAreaRankCap
    ];
  return area.rank <= cap;
}

export function isIntentIndexable(
  service: Service,
  intent: Intent,
  area?: Area
): boolean {
  if (!intent.indexable || !service.indexable) return false;
  if (!INDEXABILITY.intentAllServices && !service.featured) return false;
  if (!area) return true;
  const cap =
    INDEXABILITY.intentAreaRankCap[
      area.citySlug as keyof typeof INDEXABILITY.intentAreaRankCap
    ];
  return area.rank <= cap;
}

// ---------------- Static params generation (warm subset only — ISR for long tail) ----------------

/**
 * URLs to pre-render at build time. Intentionally bounded: never the full
 * service × area cross product. Long-tail pages render on first request and
 * cache via ISR (`revalidate` on dynamic routes).
 */
export function buildStaticSlugs(): string[] {
  const set = new Set<string>();

  // 1) Service + city (high-value, small footprint) for legacy matrix services
  for (const s of services) {
    if (!s.legacyMatrix) continue;
    for (const c of cities) set.add(`${s.slug}-${c.slug}`);
  }

  // 2) Warm service + area: featured services in top-ranked areas only
  for (const s of featuredServices) {
    if (!s.featured || !s.legacyMatrix) continue;
    for (const a of areas) {
      const cap = WARM_STATIC.areaRankCap[a.citySlug as keyof typeof WARM_STATIC.areaRankCap];
      if (!cap || a.rank > cap) continue;
      set.add(`${s.slug}-${a.slug}`);
    }
  }

  // 3) Warm intent pages: priority-1 featured services, top locations only
  const intentServices = featuredServices.filter(
    (s) => s.priority === WARM_STATIC.intentServicePriority && s.legacyMatrix
  );
  for (const s of intentServices) {
    for (const c of cities) {
      for (const intent of indexableIntents) {
        set.add(`${s.slug}-${c.slug}-${intent.slug}`);
      }
    }
    for (const c of cities) {
      const cap =
        WARM_STATIC.intentAreaRankCap[
          c.slug as keyof typeof WARM_STATIC.intentAreaRankCap
        ];
      if (!cap) continue;
      for (const a of areasByCity(c.slug)) {
        if (a.rank > cap) continue;
        for (const intent of indexableIntents) {
          set.add(`${s.slug}-${a.slug}-${intent.slug}`);
        }
      }
    }
  }

  return Array.from(set);
}

/** Total addressable programmatic URL space (for reporting / sitemaps). */
export function totalUrlSpace(): number {
  const intentCount = intents.length;
  const locCount = cities.length + areas.length;
  // service + service-location + service-location-intent
  return (
    services.length +
    services.length * locCount +
    services.length * locCount * intentCount
  );
}

/** Every indexable programmatic slug, for the sitemap (must match robots meta). */
export function allIndexableSlugs(): string[] {
  const set = new Set<string>();

  for (const s of services) {
    if (!s.indexable || !s.legacyMatrix) continue;
    for (const c of cities) set.add(`${s.slug}-${c.slug}`);
  }

  for (const s of services) {
    if (!s.indexable || !s.legacyMatrix) continue;
    for (const a of areas) {
      if (isServiceAreaIndexable(s, a)) set.add(`${s.slug}-${a.slug}`);
    }
  }

  for (const s of services) {
    if (!s.indexable || !s.legacyMatrix) continue;
    for (const intent of intents) {
      if (!intent.indexable) continue;
      for (const c of cities) {
        if (isIntentIndexable(s, intent, undefined)) {
          set.add(`${s.slug}-${c.slug}-${intent.slug}`);
        }
      }
      for (const a of areas) {
        if (isIntentIndexable(s, intent, a)) {
          set.add(`${s.slug}-${a.slug}-${intent.slug}`);
        }
      }
    }
  }

  return Array.from(set);
}

/**
 * Safety check: every sitemap slug must resolve and be indexable.
 * Returns mismatch slugs (should be empty).
 */
export function validateSitemapIndexability(slugs: string[] = allIndexableSlugs()): string[] {
  const bad: string[] = [];
  for (const slug of slugs) {
    const page = parseSlug(slug);
    if (!page || !page.indexable) bad.push(slug);
  }
  return bad;
}

import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { services } from "@/data/services";
import { categories } from "@/data/categories";
import { cities } from "@/data/cities";
import { areas, isAreaHubIndexable } from "@/data/areas";
import { primaryLocations, allLocationSubParams } from "@/data/locations";
import { blogPosts } from "@/data/blog";
import { allIndexableSlugs } from "@/lib/routes";
import { SITEMAP_CHUNK_SIZE } from "@/lib/seoConfig";

export type SitemapEntry = MetadataRoute.Sitemap[number];

const BASE = siteConfig.url.replace(/\/$/, "");

/** Hub/static paths that exist as real Next.js pages (never redirects). */
const STATIC_PATHS: [string, number, NonNullable<SitemapEntry["changeFrequency"]>][] = [
  ["/", 1, "weekly"],
  ["/services", 0.9, "weekly"],
  ["/locations", 0.9, "weekly"],
  ["/categories", 0.8, "monthly"],
  ["/cities", 0.8, "monthly"],
  ["/areas", 0.8, "monthly"],
  ["/states/karnataka", 0.8, "monthly"],
  ["/gallery", 0.6, "monthly"],
  ["/blog", 0.7, "weekly"],
  ["/about", 0.5, "yearly"],
  ["/contact", 0.6, "yearly"],
  ["/faq", 0.6, "monthly"],
  ["/html-sitemap", 0.4, "monthly"],
  ["/privacy", 0.3, "yearly"],
  ["/terms", 0.3, "yearly"],
];

function entry(
  path: string,
  priority: number,
  changeFrequency: NonNullable<SitemapEntry["changeFrequency"]>,
  lastModified: Date = new Date()
): SitemapEntry {
  const url = path === "/" ? `${BASE}/` : `${BASE}${path}`;
  return { url, lastModified, changeFrequency, priority };
}

function staticSiteEntries(): SitemapEntry[] {
  const entries: SitemapEntry[] = [];

  for (const [path, priority, changeFrequency] of STATIC_PATHS) {
    entries.push(entry(path, priority, changeFrequency));
  }

  for (const s of services) {
    if (!s.indexable) continue;
    entries.push(entry(`/services/${s.slug}`, 0.85, "monthly"));
  }

  for (const loc of primaryLocations) {
    entries.push(entry(`/locations/${loc.slug}`, 0.9, "weekly"));
  }

  for (const sub of allLocationSubParams()) {
    entries.push(entry(`/locations/${sub.city}/${sub.sub}`, 0.8, "monthly"));
  }

  for (const c of categories) {
    entries.push(entry(`/categories/${c.slug}`, 0.8, "monthly"));
  }

  for (const c of cities) {
    entries.push(entry(`/cities/${c.slug}`, 0.8, "weekly"));
  }

  for (const a of areas) {
    if (!isAreaHubIndexable(a)) continue;
    entries.push(entry(`/areas/${a.slug}`, 0.6, "monthly"));
  }

  for (const p of blogPosts) {
    entries.push(
      entry(`/blog/${p.slug}`, 0.6, "monthly", new Date(p.date))
    );
  }

  return entries;
}

function programmaticSiteEntries(): SitemapEntry[] {
  return allIndexableSlugs().map((slug) =>
    entry(`/${slug}`, 0.7, "monthly")
  );
}

function normalizeAndDedupe(entries: SitemapEntry[]): SitemapEntry[] {
  const seen = new Set<string>();
  const out: SitemapEntry[] = [];

  for (const e of entries) {
    let url = e.url.trim();
    // Force absolute https origin
    if (!url.startsWith("http")) {
      url = `${BASE}${url.startsWith("/") ? url : `/${url}`}`;
    }
    // Prefer apex domain from config (avoid www duplicates)
    url = url.replace(/^https?:\/\/www\./i, "https://");
    if (!url.startsWith(BASE)) continue;
    // No trailing slash except homepage
    if (url !== `${BASE}/` && url.endsWith("/")) {
      url = url.replace(/\/+$/, "");
    }
    if (seen.has(url)) continue;
    seen.add(url);
    out.push({ ...e, url });
  }

  out.sort((a, b) => a.url.localeCompare(b.url));
  return out;
}

let cachedEntries: SitemapEntry[] | null = null;

/** All indexable URLs for sitemap generation (deduped, sorted, valid). */
export function allSitemapEntries(): SitemapEntry[] {
  if (cachedEntries) return cachedEntries;
  cachedEntries = normalizeAndDedupe([
    ...staticSiteEntries(),
    ...programmaticSiteEntries(),
  ]);
  return cachedEntries;
}

/** Clear cache (tests / regenerate). */
export function clearSitemapCache(): void {
  cachedEntries = null;
}

export function sitemapSegmentCount(): number {
  const total = allSitemapEntries().length;
  return Math.max(1, Math.ceil(total / SITEMAP_CHUNK_SIZE));
}

export function sitemapEntriesForSegment(id: number): SitemapEntry[] {
  const all = allSitemapEntries();
  const start = id * SITEMAP_CHUNK_SIZE;
  return all.slice(start, start + SITEMAP_CHUNK_SIZE);
}

export type SitemapValidationIssue = {
  url: string;
  reason: string;
};

/**
 * Full sitemap quality check for GSC:
 * - no duplicates
 * - correct host
 * - no noindex programmatic pages
 * - no known redirect paths
 */
export function validateSitemapEntries(
  entries: SitemapEntry[] = allSitemapEntries()
): SitemapValidationIssue[] {
  const issues: SitemapValidationIssue[] = [];
  const seen = new Set<string>();
  const indexableSlugs = new Set(allIndexableSlugs());

  // Known redirect — must NEVER be in sitemap
  const forbiddenPaths = new Set(["/states"]);
  const staticRoots = new Set(
    STATIC_PATHS.map(([p]) => p).concat(["/privacy", "/terms"])
  );

  for (const e of entries) {
    const { url } = e;
    if (seen.has(url)) {
      issues.push({ url, reason: "duplicate" });
      continue;
    }
    seen.add(url);

    if (!url.startsWith(BASE)) {
      issues.push({ url, reason: "wrong_host" });
      continue;
    }

    if (url.includes(" ")) {
      issues.push({ url, reason: "invalid_chars" });
      continue;
    }

    const path = url.slice(BASE.length) || "/";
    if (forbiddenPaths.has(path)) {
      issues.push({ url, reason: "redirect_path" });
      continue;
    }

    // Programmatic /{slug} — O(1) set lookup (avoid 235k× parseSlug on VPS)
    if (path !== "/" && !path.slice(1).includes("/") && !staticRoots.has(path)) {
      const slug = path.slice(1);
      if (!indexableSlugs.has(slug)) {
        issues.push({ url, reason: "not_indexable_or_unresolved" });
      }
    }
  }

  return issues;
}

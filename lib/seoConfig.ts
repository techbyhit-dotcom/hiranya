/** Central SEO + caching constants for programmatic pages. */

/** Number of top-ranked areas shown in the global footer "Areas We Serve" strip. */
export const AREAS_SERVED_PREVIEW = 15;

/** ISR revalidation interval for dynamic programmatic routes (24 hours). */
export const REVALIDATE_SECONDS = 86400;

/**
 * Page routes must use the literal `export const revalidate = 86400` — Next.js
 * rejects imported constants in segment config. Keep in sync with REVALIDATE_SECONDS.
 */

/** Max URLs per sitemap file (Google limit 50,000). Smaller = faster Google fetch. */
export const SITEMAP_CHUNK_SIZE = 4_000;

/**
 * Which pages are indexable (sitemap + robots meta). Sitemap MUST only list
 * pages that render with robots index:true — keep rules in sync with parseSlug.
 */
export const INDEXABILITY = {
  /** When true, every service gets service×area pages (not only featured). */
  serviceAreaAllServices: true,
  /** Max area rank per city for service×area pages (999 = all areas). */
  serviceAreaRankCap: { bengaluru: 999, mysuru: 999 } as const,
  /**
   * When true, every indexable service gets service×location×intent pages
   * (not only featured). Fixes GSC "Excluded by noindex" for discovered URLs.
   */
  intentAllServices: true,
  /** Intent pages: max area rank per city (999 = all). */
  intentAreaRankCap: { bengaluru: 999, mysuru: 999 } as const,
  /** Area hub pages (/areas/{slug}) — max rank per city (999 = all). */
  areaHubRankCap: { bengaluru: 999, mysuru: 999 } as const,
} as const;

/**
 * Build-time pre-render caps. Long-tail pages render on first request and
 * cache via ISR — never pre-render the full service × area matrix at build.
 */
export const WARM_STATIC = {
  /** Pre-render service-area only for featured services in top-ranked areas. */
  areaRankCap: { bengaluru: 5, mysuru: 3 } as const,
  /** Pre-render intent pages only for priority-1 featured services. */
  intentServicePriority: 1,
  /** Pre-render area-intent combos only in top areas (per city). */
  intentAreaRankCap: { bengaluru: 3, mysuru: 2 } as const,
} as const;

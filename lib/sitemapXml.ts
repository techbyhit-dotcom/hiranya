import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import type { MetadataRoute } from "next";
import {
  allSitemapEntries,
  sitemapEntriesForSegment,
  sitemapSegmentCount,
} from "@/lib/sitemapBuilder";
import { siteConfig } from "@/lib/config";
import { SITEMAP_CHUNK_SIZE } from "@/lib/seoConfig";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** Build sitemap urlset XML from indexable URLs only. */
export function buildSitemapXml(
  entries: MetadataRoute.Sitemap = allSitemapEntries()
): string {
  const body = entries
    .map((entry) => {
      let url = `<url><loc>${escapeXml(entry.url)}</loc>`;
      if (entry.lastModified) {
        url += `<lastmod>${new Date(entry.lastModified).toISOString().slice(0, 10)}</lastmod>`;
      }
      if (entry.changeFrequency) {
        url += `<changefreq>${entry.changeFrequency}</changefreq>`;
      }
      if (entry.priority != null) {
        url += `<priority>${Number(entry.priority).toFixed(1)}</priority>`;
      }
      return `${url}</url>`;
    })
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`;
}

/** Sitemap index pointing at chunk files (required when URL count > 50k). */
export function buildSitemapIndexXml(
  segmentCount: number = sitemapSegmentCount(),
  lastModified: Date = new Date()
): string {
  const base = siteConfig.url.replace(/\/$/, "");
  const lastmod = lastModified.toISOString().slice(0, 10);
  const body = Array.from({ length: segmentCount }, (_, id) => {
    return `<sitemap><loc>${escapeXml(`${base}/sitemaps/sitemap-${id}.xml`)}</loc><lastmod>${lastmod}</lastmod></sitemap>`;
  }).join("");

  return `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</sitemapindex>`;
}

function readPublic(relativePath: string): string | null {
  const filePath = join(process.cwd(), "public", relativePath);
  if (existsSync(filePath)) return readFileSync(filePath, "utf8");
  return null;
}

/** Prefer pre-built public/sitemap.xml; fall back to runtime generation. */
export function getSitemapXml(): string {
  const fromDisk = readPublic("sitemap.xml");
  if (fromDisk) return fromDisk;

  const total = allSitemapEntries().length;
  if (total > SITEMAP_CHUNK_SIZE) {
    return buildSitemapIndexXml();
  }
  return buildSitemapXml();
}

/** Prefer pre-built chunk only (no slow runtime rebuild — avoids GSC timeouts). */
export function getSitemapChunkXml(id: number): string | null {
  if (!Number.isInteger(id) || id < 0) return null;
  const fromDisk = readPublic(`sitemaps/sitemap-${id}.xml`);
  if (fromDisk) return fromDisk;
  // Lightweight fallback only if disk missing (dev)
  const segments = sitemapSegmentCount();
  if (id >= segments) return null;
  return buildSitemapXml(sitemapEntriesForSegment(id));
}

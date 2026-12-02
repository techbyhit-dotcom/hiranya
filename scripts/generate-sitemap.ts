import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  allSitemapEntries,
  clearSitemapCache,
  sitemapEntriesForSegment,
  sitemapSegmentCount,
  validateSitemapEntries,
} from "../lib/sitemapBuilder";
import { allIndexableSlugs } from "../lib/routes";
import { buildSitemapXml, buildSitemapIndexXml } from "../lib/sitemapXml";
import { SITEMAP_CHUNK_SIZE } from "../lib/seoConfig";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
const chunksDir = path.join(publicDir, "sitemaps");

clearSitemapCache();

const entries = allSitemapEntries();
const segments = sitemapSegmentCount();
const indexableCount = allIndexableSlugs().length;

// Sitemap quality (fast set checks — no 235k× parseSlug)
const issues = validateSitemapEntries(entries);
if (issues.length > 0) {
  console.error(
    `generate-sitemap ERROR: ${issues.length} sitemap issues (sample):`,
    issues.slice(0, 15)
  );
  process.exit(1);
}

// 3) Size / Google limits
if (entries.length === 0) {
  console.error("generate-sitemap ERROR: sitemap is empty");
  process.exit(1);
}
for (let id = 0; id < segments; id++) {
  const chunk = sitemapEntriesForSegment(id);
  if (chunk.length > 50_000) {
    console.error(`generate-sitemap ERROR: chunk ${id} exceeds Google 50k limit`);
    process.exit(1);
  }
}

fs.mkdirSync(chunksDir, { recursive: true });

for (const name of fs.readdirSync(chunksDir)) {
  if (name.startsWith("sitemap-") && name.endsWith(".xml")) {
    fs.unlinkSync(path.join(chunksDir, name));
  }
}

const now = new Date();

if (segments <= 1 && entries.length <= SITEMAP_CHUNK_SIZE) {
  fs.writeFileSync(
    path.join(publicDir, "sitemap.xml"),
    buildSitemapXml(entries),
    "utf8"
  );
  console.log(
    `generate-sitemap OK: ${entries.length} URLs → public/sitemap.xml (${indexableCount} programmatic, 0 errors)`
  );
} else {
  for (let id = 0; id < segments; id++) {
    const chunk = sitemapEntriesForSegment(id);
    fs.writeFileSync(
      path.join(chunksDir, `sitemap-${id}.xml`),
      buildSitemapXml(chunk),
      "utf8"
    );
  }
  fs.writeFileSync(
    path.join(publicDir, "sitemap.xml"),
    buildSitemapIndexXml(segments, now),
    "utf8"
  );
  console.log(
    `generate-sitemap OK: INDEX + ${segments} chunks → ${entries.length} URLs (${indexableCount} programmatic, chunk ${SITEMAP_CHUNK_SIZE}, 0 errors)`
  );
}

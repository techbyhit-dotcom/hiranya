import manifest from "./generated/images.json";
import { hashString } from "./slugify";
import { services } from "@/data/services";

type Manifest = Record<string, string[]>;
const images = manifest as Manifest;

// Fallback chain for groups that have no dedicated photos yet.
const fallbacks: Record<string, string[]> = {
  "balcony-nets": ["safety-nets", "invisible-grills"],
  "bird-nets": ["safety-nets", "duct-area-nets"],
  "pigeon-nets": ["safety-nets", "bird-spikes", "duct-area-nets"],
  "invisible-grills-window": ["invisible-grills"],
  "mosquito-nets": ["safety-nets"],
  "children-safety-nets": ["safety-nets"],
  "pet-safety-nets": ["safety-nets"],
  "duct-area-nets": ["safety-nets"],
};

const DEFAULT_GROUP = "invisible-grills";

/** Returns the key whose photo set actually backs a (possibly fallback) group. */
function resolveGroupKey(group: string): string {
  if (images[group]?.length) return group;
  for (const fb of fallbacks[group] ?? []) {
    if (images[fb]?.length) return fb;
  }
  return DEFAULT_GROUP;
}

export function groupImages(group: string): string[] {
  return images[resolveGroupKey(group)] ?? [];
}

/**
 * Pre-computed, distinct card image per service. Services that resolve to the
 * same photo set are assigned different images round-robin (in data order) so
 * the services grid never shows the same picture twice until a set is exhausted.
 */
const cardImageBySlug: Record<string, string> = (() => {
  const counters: Record<string, number> = {};
  const map: Record<string, string> = {};
  for (const s of services) {
    const key = resolveGroupKey(s.imageGroup);
    const list = images[key] ?? [];
    if (!list.length) {
      map[s.slug] = "";
      continue;
    }
    const i = counters[key] ?? 0;
    counters[key] = i + 1;
    map[s.slug] = list[i % list.length];
  }
  return map;
})();

/** Distinct, stable thumbnail for a service card. */
export function serviceCardImage(service: { slug: string; imageGroup: string }): string {
  return cardImageBySlug[service.slug] ?? heroImage(service.imageGroup, service.slug);
}

/** Stable hero image for a page based on a seed string. */
export function heroImage(group: string, seed: string): string {
  const list = groupImages(group);
  if (!list.length) return "";
  return list[hashString(seed) % list.length];
}

/** Returns `count` stable images for a group, offset by a seed for variety. */
export function galleryImages(
  group: string,
  seed: string,
  count = 6
): string[] {
  const list = groupImages(group);
  if (!list.length) return [];
  const start = hashString(seed) % list.length;
  const out: string[] = [];
  for (let i = 0; i < count; i++) {
    out.push(list[(start + i) % list.length]);
  }
  return out;
}

export function firstImage(group: string): string {
  const list = groupImages(group);
  return list[0] ?? "";
}

export const galleryCaptions = [
  "Before & after installation",
  "On-site installation work",
  "Premium material closeup",
  "Balcony & window application",
  "Clean finished view",
  "Family safety result",
];

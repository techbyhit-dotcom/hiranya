export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function titleCase(input: string): string {
  return input
    .split(" ")
    .map((w) => (w.length ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}

// Deterministic pseudo-random index based on a string seed.
// Used to create stable content variations per page without randomness at build time.
export function hashString(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function pickVariant<T>(items: T[], seed: string): T {
  return items[hashString(seed) % items.length];
}

export function pickMany<T>(items: T[], seed: string, count: number): T[] {
  if (count >= items.length) return [...items];
  const start = hashString(seed) % items.length;
  const out: T[] = [];
  for (let i = 0; i < count; i++) {
    out.push(items[(start + i) % items.length]);
  }
  return out;
}

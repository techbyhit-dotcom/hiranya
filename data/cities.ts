import { slugify } from "@/lib/slugify";

export interface City {
  slug: string;
  name: string;
  state: string;
  stateSlug: string;
  priority: number; // 1 = strongest internal linking
  intro: string;
  geo: { latitude: number; longitude: number };
}

const raw = [
  {
    name: "Bengaluru",
    priority: 1,
    geo: { latitude: 12.9716, longitude: 77.5946 },
    intro:
      "Bengaluru's high-rise apartments, gated communities and independent homes need reliable safety solutions. Hiranya Enterprises installs premium invisible grills, safety nets and bird protection across the city.",
  },
  {
    name: "Mysuru",
    priority: 2,
    geo: { latitude: 12.2958, longitude: 76.6394 },
    intro:
      "From heritage neighbourhoods to modern layouts, Mysuru homes trust Hiranya Enterprises for invisible grills, balcony safety nets and bird protection that blend safety with clean aesthetics.",
  },
];

export const cities: City[] = raw.map((c) => ({
  slug: slugify(c.name),
  name: c.name,
  state: "Karnataka",
  stateSlug: "karnataka",
  priority: c.priority,
  intro: c.intro,
  geo: c.geo,
}));

export const cityBySlug = new Map(cities.map((c) => [c.slug, c]));

export function getCity(slug: string): City | undefined {
  return cityBySlug.get(slug);
}

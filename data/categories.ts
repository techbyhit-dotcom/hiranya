export interface Category {
  slug: string;
  name: string;
  shortName: string;
  priority: number; // lower = higher priority
  tagline: string;
  description: string;
  imageGroup: string; // key into imageMap groups for fallback
}

export const categories: Category[] = [
  {
    slug: "invisible-grills",
    name: "Invisible Grills",
    shortName: "Invisible Grills",
    priority: 1,
    tagline: "Crystal-clear protection without blocking your view",
    description:
      "Premium stainless steel invisible grills for balconies, windows and high-rise apartments. Child-safe, pet-safe and rust-resistant with an uninterrupted view.",
    imageGroup: "invisible-grills",
  },
  {
    slug: "safety-nets",
    name: "Safety Nets",
    shortName: "Safety Nets",
    priority: 2,
    tagline: "Durable safety nets for every home and building",
    description:
      "UV-stabilized HDPE and nylon safety nets for balconies, terraces, duct areas, staircases and open spaces. Trusted protection for children, pets and property.",
    imageGroup: "safety-nets",
  },
  {
    slug: "balcony-nets",
    name: "Balcony Nets",
    shortName: "Balcony Nets",
    priority: 3,
    tagline: "Invisible balcony protection that blends in",
    description:
      "Near-invisible balcony safety nets and protection systems that keep your family safe while preserving the look of your home.",
    imageGroup: "balcony-nets",
  },
  {
    slug: "bird-nets",
    name: "Bird Nets",
    shortName: "Bird Nets",
    priority: 4,
    tagline: "Keep birds out, keep balconies clean",
    description:
      "Anti-bird nets and protection nets that stop birds, droppings and nesting while remaining barely visible from a distance.",
    imageGroup: "bird-nets",
  },
  {
    slug: "pigeon-nets",
    name: "Pigeon Nets",
    shortName: "Pigeon Nets",
    priority: 5,
    tagline: "Stop pigeons from nesting on your balcony",
    description:
      "Strong, transparent pigeon nets for balconies, windows and ducts that prevent pigeons, droppings and disease without harming the birds.",
    imageGroup: "pigeon-nets",
  },
  {
    slug: "cloth-hangers",
    name: "Cloth Hangers",
    shortName: "Cloth Hangers",
    priority: 7,
    tagline: "Smart ceiling and wall drying solutions",
    description:
      "Ceiling-mounted pulley cloth hangers, wall-mounted hangers and stainless steel drying systems for apartments, balconies and utility areas.",
    imageGroup: "cloth-hangers",
  },
  {
    slug: "sports-nets",
    name: "Sports Nets",
    shortName: "Sports Nets",
    priority: 6,
    tagline: "Heavy-duty nets for grounds and practice areas",
    description:
      "Cricket practice nets, football, golf and playground nets built with heavy-duty HDPE and weather-resistant rope for indoor and outdoor sports.",
    imageGroup: "sports-nets",
  },
  {
    slug: "bird-spikes",
    name: "Bird Spikes",
    shortName: "Bird Spikes",
    priority: 8,
    tagline: "Humane bird deterrent spikes that last",
    description:
      "Stainless steel and polycarbonate bird and pigeon spikes that deter birds from ledges, parapets and sunshades without harming them.",
    imageGroup: "bird-spikes",
  },
];

export const categoryBySlug = new Map(categories.map((c) => [c.slug, c]));

export function getCategory(slug: string): Category | undefined {
  return categoryBySlug.get(slug);
}

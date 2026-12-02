export interface Intent {
  slug: string;
  /** word(s) inserted into titles/H1, e.g. "Price" */
  label: string;
  /** inline phrase for sentences, e.g. "price" */
  phrase: string;
  /** whether this intent should be indexed by default (high commercial value) */
  indexable: boolean;
  /** title pattern position: "{service} {label} in {location}" vs "{service} {label} {location}" */
  metaAngle: string;
}

export const intents: Intent[] = [
  {
    slug: "price",
    label: "Price",
    phrase: "price",
    indexable: true,
    metaAngle:
      "Compare transparent pricing for {service} in {location} and request a free, no-obligation quote after site inspection.",
  },
  {
    slug: "cost",
    label: "Cost",
    phrase: "cost",
    indexable: true,
    metaAngle:
      "Understand what affects the cost of {service} in {location} and get an accurate estimate from Hiranya Enterprises.",
  },
  {
    slug: "installation",
    label: "Installation",
    phrase: "installation",
    indexable: true,
    metaAngle:
      "Book professional {service} installation in {location} with certified technicians and clean, precise fixing.",
  },
  {
    slug: "near-me",
    label: "Near Me",
    phrase: "near me",
    indexable: true,
    metaAngle:
      "Looking for {service} near me in {location}? Hiranya Enterprises offers fast local service and free inspection.",
  },
  {
    slug: "company",
    label: "Company",
    phrase: "company",
    indexable: true,
    metaAngle:
      "Hiranya Enterprises is a trusted {service} company in {location} offering premium materials and warranty support.",
  },
  {
    slug: "contractors",
    label: "Contractors",
    phrase: "contractors",
    indexable: true,
    metaAngle:
      "Experienced {service} contractors in {location} for homes, apartments, villas and commercial buildings.",
  },
  {
    slug: "services",
    label: "Services",
    phrase: "services",
    indexable: true,
    metaAngle:
      "Complete {service} services in {location} including supply, installation, repair and maintenance.",
  },
  {
    slug: "dealers",
    label: "Dealers",
    phrase: "dealers",
    indexable: true,
    metaAngle:
      "Find reliable {service} dealers in {location} with quality materials and professional fitting.",
  },
  {
    slug: "manufacturers",
    label: "Manufacturers",
    phrase: "manufacturers",
    indexable: true,
    metaAngle:
      "Source quality {service} in {location} backed by trusted manufacturers and premium materials.",
  },
  {
    slug: "suppliers",
    label: "Suppliers",
    phrase: "suppliers",
    indexable: true,
    metaAngle:
      "Dependable {service} suppliers in {location} for residential and commercial projects.",
  },
  {
    slug: "best",
    label: "Best",
    phrase: "best",
    indexable: true,
    metaAngle:
      "Discover the best {service} in {location} with premium materials, expert installation and warranty support.",
  },
  {
    slug: "premium",
    label: "Premium",
    phrase: "premium",
    indexable: true,
    metaAngle:
      "Premium {service} in {location} crafted with marine-grade materials and an elegant finish.",
  },
  {
    slug: "commercial",
    label: "Commercial",
    phrase: "commercial",
    indexable: true,
    metaAngle:
      "Commercial {service} in {location} for offices, malls, factories and institutions.",
  },
  {
    slug: "residential",
    label: "Residential",
    phrase: "residential",
    indexable: true,
    metaAngle:
      "Residential {service} in {location} for apartments, villas and independent homes.",
  },
  {
    slug: "repair",
    label: "Repair",
    phrase: "repair",
    indexable: true,
    metaAngle:
      "Fast {service} repair in {location} to restore safety, tension and finish.",
  },
  {
    slug: "maintenance",
    label: "Maintenance",
    phrase: "maintenance",
    indexable: true,
    metaAngle:
      "Reliable {service} maintenance in {location} with periodic checks and servicing.",
  },
];

export const intentBySlug = new Map(intents.map((i) => [i.slug, i]));

export function getIntent(slug: string): Intent | undefined {
  return intentBySlug.get(slug);
}

// Sorted longest-first so multi-word slugs (e.g. "near-me") are matched before short ones.
export const intentsByLength = [...intents].sort(
  (a, b) => b.slug.length - a.slug.length
);

export const indexableIntents = intents.filter((i) => i.indexable);

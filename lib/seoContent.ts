import { ResolvedPage } from "./routes";
import { getMaterials } from "@/data/materials";
import { getCategory } from "@/data/categories";
import { generateFaqs, FAQ } from "@/data/faqs";
import { siteConfig } from "./config";
import { pickVariant, pickMany, titleCase } from "./slugify";
import {
  buildBangaloreAreaParagraphs,
  buildBangaloreAreaHighlights,
  buildBangaloreAreaFaqs,
} from "./bangaloreSeo";

export interface Benefit {
  title: string;
  description: string;
}

export interface PageContent {
  title: string; // <title>
  metaDescription: string;
  h1: string;
  heroIntro: string;
  introParagraphs: string[];
  whatIsHeading: string;
  whatIsParagraphs: string[];
  localSeoHeading?: string;
  localSeoParagraphs?: string[];
  localHighlights?: { title: string; detail: string }[];
  benefits: Benefit[];
  whereInstall: string[];
  materials: string[];
  installSteps: { title: string; description: string }[];
  priceHeading: string;
  priceParagraphs: string[];
  warrantyParagraph: string;
  faqs: FAQ[];
  serviceTitle: string;
  serviceKeyword: string;
  locationName: string;
  intentLabel?: string;
}

const introVariants = [
  (s: string, l: string) =>
    `Get professional ${s} installation${l} for homes, apartments, balconies, windows, terraces, villas and commercial spaces. Hiranya Enterprises delivers safe, durable and clean installation using premium materials suited to modern buildings and family safety.`,
  (s: string, l: string) =>
    `Looking for reliable ${s}${l}? Hiranya Enterprises offers expert measurement, premium materials and neat, professional fixing for apartments, villas and commercial properties - with a free inspection and transparent pricing.`,
  (s: string, l: string) =>
    `Protect your family with premium ${s}${l}. Our certified technicians handle everything from site inspection to final handover, using rust-resistant materials built to last in local weather.`,
  (s: string, l: string) =>
    `Upgrade your home's safety with high-quality ${s}${l}. Hiranya Enterprises combines durable materials, precise installation and a clean finish for balconies, windows, terraces and open areas.`,
];

const heroIntroVariants = [
  (s: string, l: string) =>
    `Premium ${s}${l} with certified installation, durable materials and a free site inspection.`,
  (s: string, l: string) =>
    `Safe, durable and clean ${s}${l} for homes, apartments and commercial spaces.`,
  (s: string, l: string) =>
    `Trusted ${s}${l} with transparent pricing, warranty support and fast installation.`,
];

const benefitPool: Benefit[] = [
  { title: "Premium Materials", description: "Marine-grade and UV-stabilized materials chosen for long life and corrosion resistance." },
  { title: "Certified Installation", description: "Trained, experienced technicians ensure precise, gap-free and safe fixing." },
  { title: "Child & Pet Safety", description: "Designed to keep children and pets safe on balconies, windows and open areas." },
  { title: "Clear, Clean Finish", description: "Neat finishing that blends with your home and preserves the view." },
  { title: "Free Site Inspection", description: "On-site measurement and honest advice before any commitment." },
  { title: "Transparent Pricing", description: "Fair, itemised quotes with no hidden charges after inspection." },
  { title: "Fast Installation", description: "Most residential jobs are completed quickly with minimal disruption." },
  { title: "Warranty Support", description: "After-sales support and maintenance based on selected materials." },
  { title: "Weather Resistant", description: "Built to withstand sun, rain and humidity all year round." },
  { title: "Customised Solutions", description: "Every installation is tailored to your exact space and requirement." },
];

const whereInstallList = [
  "Balconies",
  "Windows",
  "Terraces",
  "Apartments",
  "Villas & independent homes",
  "High-rise buildings",
  "Commercial spaces",
  "Play areas",
  "Staircases",
  "Duct areas",
];

const installSteps = [
  { title: "Site Inspection", description: "We visit your location to understand the space, risks and requirements." },
  { title: "Measurement", description: "Accurate measurement of every opening for a perfect, gap-free fit." },
  { title: "Material Selection", description: "We help you choose the right material grade for safety and budget." },
  { title: "Professional Fixing", description: "Certified technicians install with precise tension and secure fixing." },
  { title: "Safety Check", description: "A thorough quality and safety inspection of the finished installation." },
  { title: "Cleaning & Handover", description: "We clean the area and hand over a neat, ready-to-use installation." },
];

function whatIs(serviceTitle: string, keyword: string, seed: string): string[] {
  const variants = [
    [
      `${serviceTitle} is a modern safety solution designed to protect open areas like balconies, windows and terraces without compromising on light, air or your view. It combines strong materials with a discreet design that suits contemporary homes.`,
      `Unlike bulky traditional grills, ${keyword} offer a clean, premium look while still providing dependable protection for children, pets and property. The system is custom-fitted to your space for a seamless finish.`,
      `Hiranya Enterprises installs ${keyword} using carefully selected materials and proven fixing methods, ensuring long-lasting performance even in demanding weather.`,
    ],
    [
      `${serviceTitle} provide a reliable barrier for homes and buildings, balancing safety with aesthetics. They are widely used across apartments, villas and commercial properties.`,
      `The design of ${keyword} focuses on strength, durability and a near-invisible appearance, so your space stays bright and open while remaining secure.`,
      `Every ${keyword} project from Hiranya Enterprises is measured and fitted by professionals, with materials selected for corrosion resistance and a long service life.`,
    ],
  ];
  return pickVariant(variants, seed);
}

function pricingParagraphs(
  keyword: string,
  locationName: string,
  seed: string
): string[] {
  const l = locationName ? ` in ${locationName}` : "";
  const base = `The price of ${keyword}${l} depends on the area size, material type, installation height, fixing method and the level of customisation required. For an accurate, transparent quote, Hiranya Enterprises offers a free site inspection - we measure your space and recommend the right material for your budget.`;
  const tail = pickVariant(
    [
      `We never quote blindly over the phone; an honest estimate always follows a proper inspection.`,
      `This ensures you only pay for what your space actually needs, with no hidden charges.`,
      `You receive an itemised quote so you know exactly what is included before you decide.`,
    ],
    seed
  );
  return [
    base + " " + tail,
    `Call ${siteConfig.phoneDisplay} for a free price estimate after site inspection.`,
  ];
}

export function buildPageContent(page: ResolvedPage): PageContent {
  const { service, intent, locationName, slug, city, area } = page;
  const category = getCategory(service.categorySlug);
  const keyword = service.keyword;
  const serviceTitle = service.name;
  const materials = getMaterials(service.categorySlug);
  const l = locationName ? ` in ${locationName}` : "";
  const isBengaluru = city?.slug === "bengaluru";
  const bangalorePlaceLabel =
    area && isBengaluru
      ? area.name.toLowerCase().includes("bengaluru")
        ? `${area.name.replace(/\s+bengaluru$/i, "")}, Bangalore`
        : `${area.name}, Bangalore`
      : isBengaluru
        ? "Bengaluru (Bangalore)"
        : locationName;

  // ---- Title & meta ----
  let title: string;
  let metaDescription: string;
  let h1: string;

  if (page.type === "service-location-intent" && intent) {
    title = isBengaluru
      ? `${serviceTitle} ${intent.label} in ${bangalorePlaceLabel} | ${siteConfig.name}`
      : `${serviceTitle} ${intent.label} in ${locationName} | ${siteConfig.name}`;
    h1 = `${serviceTitle} ${intent.label} in ${locationName}`;
    metaDescription = clamp(
      isBengaluru
        ? `${serviceTitle} ${intent.phrase} in ${locationName}, Bengaluru (Bangalore). Free site inspection, SS 316 & UV materials, certified installation & warranty. Call ${siteConfig.phoneDisplay}.`
        : `${serviceTitle} ${intent.phrase} in ${locationName}. Premium materials, certified installation, free inspection & warranty support for homes and apartments. Call ${siteConfig.phoneDisplay}.`
    );
  } else if (locationName) {
    title = isBengaluru
      ? `${serviceTitle} in ${bangalorePlaceLabel} | ${siteConfig.name}`
      : `${serviceTitle} in ${locationName} | ${siteConfig.name}`;
    h1 = `${serviceTitle} in ${locationName}`;
    metaDescription = clamp(
      isBengaluru
        ? `Top-rated ${keyword} in ${locationName}, Bengaluru (Bangalore) for apartments, balconies & villas. Free site inspection, warranty & clean finish. Call ${siteConfig.phoneDisplay}.`
        : `Premium ${keyword} in ${locationName} for homes, apartments & balconies. Safe, durable installation with free inspection. Call ${siteConfig.phoneDisplay} for a quote.`
    );
  } else {
    title = `${serviceTitle} in ${siteConfig.state} | ${siteConfig.name}`;
    h1 = serviceTitle;
    metaDescription = clamp(
      `${service.shortDescription} Free inspection across Bengaluru (Bangalore) & Mysuru. Call ${siteConfig.phoneDisplay}.`
    );
  }

  const heroIntro = pickVariant(heroIntroVariants, slug)(keyword, l);
  const introParagraphs = [pickVariant(introVariants, slug)(keyword, l)];

  // Add an intent-flavoured paragraph
  if (intent) {
    introParagraphs.push(
      intent.metaAngle
        .replace(/\{service\}/g, keyword)
        .replace(/\{location\}/g, locationName || siteConfig.state)
    );
  } else if (category) {
    introParagraphs.push(
      `As part of our ${category.name} range, ${keyword}${l} are installed by Hiranya Enterprises with the same focus on safety, durability and clean finishing that our customers trust across ${siteConfig.state}.`
    );
  }

  // Hyper-local Bengaluru / Bangalore SEO section
  let localSeoHeading: string | undefined;
  let localSeoParagraphs: string[] | undefined;
  let localHighlights: { title: string; detail: string }[] | undefined;
  let localFaqs: FAQ[] = [];

  if (isBengaluru && area) {
    localSeoHeading = `${serviceTitle} in ${area.name}, Bengaluru (Bangalore)`;
    localSeoParagraphs = buildBangaloreAreaParagraphs(area.slug, area.name, keyword);
    localHighlights = buildBangaloreAreaHighlights(area.slug, area.name);
    localFaqs = buildBangaloreAreaFaqs(area.slug, area.name, keyword).slice(0, 2);
  } else if (isBengaluru) {
    localSeoHeading = `${serviceTitle} Across Every Area in Bengaluru (Bangalore)`;
    localSeoParagraphs = [
      `Hiranya Enterprises serves all residential, IT-corridor, and commercial neighbourhoods across Bengaluru (Bangalore) — including Whitefield, Marathahalli, Bellandur, Sarjapur Road, HSR Layout, Koramangala, Indiranagar, Electronic City, Hebbal, Yelahanka, JP Nagar, Jayanagar, Banashankari, Rajajinagar, Malleshwaram, RR Nagar, Thanisandra, and Hennur.`,
      `Whether you live in a high-rise apartment tower, a gated villa community, or an independent house in Bangalore, our certified team uses marine-grade SS 316 cables and UV-stabilized HDPE/nylon nets engineered for monsoon rain, cross-winds, and long-term child, pet, and bird protection.`,
    ];
    localHighlights = [
      {
        title: "90+ Bangalore Areas Covered",
        detail: "Dedicated local installation teams across East, South, North, West, and Central Bengaluru.",
      },
      {
        title: "Free On-Site Measurement",
        detail: "Zero-obligation balcony, window, duct, and terrace inspection with clear sq. ft. estimates.",
      },
      {
        title: "Monsoon & UV Tested Materials",
        detail: "Marine-grade SS 316 steel cables and UV-stabilized nets built for Bangalore weather.",
      },
      {
        title: "Apartment Association Friendly",
        detail: "Neat, near-invisible finishes that preserve exterior aesthetics and natural views.",
      },
    ];
  }

  const baseFaqs = generateFaqs(
    {
      service: keyword,
      serviceTitle,
      location: locationName,
      materialLine: materials[0],
      seed: slug,
    },
    localFaqs.length ? 12 : 14
  );

  const benefits = pickMany(benefitPool, slug, 8);

  return {
    title,
    metaDescription,
    h1,
    heroIntro,
    introParagraphs,
    whatIsHeading: `What are ${serviceTitle}?`,
    whatIsParagraphs: whatIs(serviceTitle, keyword, slug),
    localSeoHeading,
    localSeoParagraphs,
    localHighlights,
    benefits,
    whereInstall: whereInstallList,
    materials,
    installSteps,
    priceHeading: `${serviceTitle} Price${l ? ` in ${locationName}` : ""}`,
    priceParagraphs: pricingParagraphs(keyword, locationName, slug),
    warrantyParagraph: `Warranty and support for ${keyword} depend on the selected material and installation type. Hiranya Enterprises explains the exact coverage in writing before installation, so there are no surprises later.`,
    faqs: [...baseFaqs, ...localFaqs],
    serviceTitle,
    serviceKeyword: keyword,
    locationName,
    intentLabel: intent?.label,
  };
}

function clamp(text: string, max = 160): string {
  if (text.length <= max) return text;
  return text.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
}

export function imageAlt(serviceTitle: string, locationName: string): string {
  const l = locationName ? ` in ${locationName}` : "";
  return `${serviceTitle}${l} by ${siteConfig.name}`;
}

export { titleCase };

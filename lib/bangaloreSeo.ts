import type { FAQ } from "@/data/faqs";
import { siteConfig } from "./config";
import { pickVariant } from "./slugify";

export interface BangaloreZone {
  id: string;
  name: string;
  summary: string;
  corridors: string;
  propertyMix: string;
  climateNote: string;
  topAreaSlugs: string[];
}

export interface BangaloreAreaProfile {
  zone: BangaloreZone;
  corridors: string;
  propertyMix: string;
  localNeed: string;
}

export const BANGALORE_ZONES: BangaloreZone[] = [
  {
    id: "east",
    name: "East Bengaluru (Whitefield – ORR – KR Puram Belt)",
    summary:
      "High-rise IT corridor apartments, gated communities, and tech-park residential enclaves across East Bangalore.",
    corridors:
      "Outer Ring Road (ORR), ITPL Main Road, Old Madras Road, Varthur Road, and Brookefield",
    propertyMix:
      "10 to 30+ floor high-rise apartments, sky villas, gated townships, and corporate offices",
    climateNote:
      "strong upper-floor cross-winds, monsoon rain, and urban dust around construction and lake belts",
    topAreaSlugs: [
      "whitefield",
      "marathahalli",
      "mahadevapura",
      "kr-puram",
      "brookefield",
      "kundalahalli",
      "varthur",
      "hoodi",
      "kadugodi",
    ],
  },
  {
    id: "southeast",
    name: "South-East Bengaluru (HSR – Sarjapur – Electronic City Belt)",
    summary:
      "Rapidly growing residential and IT hub linking Koramangala, HSR Layout, Bellandur, Sarjapur Road, and Electronic City.",
    corridors:
      "Hosur Road, Sarjapur Main Road, Outer Ring Road, Elevated Expressway, and NICE Ring Road",
    propertyMix:
      "modern apartment complexes, duplex balconies, builder floors, and row-house gated layouts",
    climateNote:
      "heavy pigeon activity near lake zones, monsoon gusts on open balconies, and year-round family balcony usage",
    topAreaSlugs: [
      "hsr-layout",
      "koramangala",
      "sarjapur-road",
      "bellandur",
      "electronic-city",
      "electronic-city-phase-1",
      "electronic-city-phase-2",
      "bommanahalli",
      "begur",
    ],
  },
  {
    id: "south",
    name: "South Bengaluru (Jayanagar – JP Nagar – Kanakapura – Bannerghatta Belt)",
    summary:
      "Established tree-lined neighbourhoods alongside tall residential towers along Bannerghatta Road and Kanakapura Road.",
    corridors:
      "Bannerghatta Road, Kanakapura Road, Outer Ring Road South, and NICE Road",
    propertyMix:
      "independent homes, boutique apartment blocks, multi-storey gated communities, and villa layouts",
    climateNote:
      "tree cover attracting birds and monkeys on terraces, plus sunny open balconies needing UV-stabilized protection",
    topAreaSlugs: [
      "jp-nagar",
      "jayanagar",
      "btm-layout",
      "bannerghatta-road",
      "banashankari",
      "basavanagudi",
      "kanakapura-road",
      "hulimavu",
      "arekere",
    ],
  },
  {
    id: "north",
    name: "North Bengaluru (Hebbal – Yelahanka – Thanisandra – Airport Corridor)",
    summary:
      "Fast-expanding North Bangalore residential belt around Hebbal, Manyata Tech Park, Yelahanka, and Devanahalli.",
    corridors:
      "Bellary Road (NH 44), Thanisandra Main Road, Hennur Road, Outer Ring Road North, and Doddaballapur Road",
    propertyMix:
      "high-rise lake-view apartments, integrated townships, independent villas, and commercial parks",
    climateNote:
      "open-sky wind exposure on high floors, lake-side bird activity, and bright UV exposure requiring marine-grade cables",
    topAreaSlugs: [
      "hebbal",
      "yelahanka",
      "thanisandra",
      "nagawara",
      "hennur",
      "kalyan-nagar",
      "sahakar-nagar",
      "jakkur",
      "devanahalli",
    ],
  },
  {
    id: "west",
    name: "West Bengaluru (Malleshwaram – Rajajinagar – Vijayanagar – RR Nagar Belt)",
    summary:
      "Prime residential and industrial-adjacent neighbourhoods spanning West Bangalore from Malleshwaram to Kengeri and RR Nagar.",
    corridors:
      "Mysuru Road, Magadi Road, Tumkur Road, Chord Road, and West Outer Ring Road",
    propertyMix:
      "family apartments, independent houses, heritage residential layouts, and mid-to-high-rise gated communities",
    climateNote:
      "dense urban pigeon nesting on AC ledges and ducts, plus terrace and staircase child-safety needs",
    topAreaSlugs: [
      "malleshwaram",
      "rajajinagar",
      "yeshwanthpur",
      "vijayanagar",
      "rr-nagar",
      "rajarajeshwari-nagar",
      "nagarbhavi",
      "kengeri",
      "peenya",
    ],
  },
  {
    id: "central",
    name: "Central Bengaluru (Indiranagar – Ulsoor – Richmond Town – Sadashivanagar)",
    summary:
      "Premium central Bangalore neighbourhoods featuring luxury flats, heritage bungalows, and commercial spaces.",
    corridors:
      "MG Road, 100 Feet Road Indiranagar, Old Airport Road, Cunningham Road, and Sankey Road",
    propertyMix:
      "luxury apartments, penthouse terraces, boutique residences, and commercial offices",
    climateNote:
      "strict apartment-association aesthetics requiring near-invisible finishes that preserve views and natural light",
    topAreaSlugs: [
      "indiranagar",
      "domlur",
      "ulsoor",
      "frazer-town",
      "cooke-town",
      "richmond-town",
      "sadashivanagar",
      "vasanth-nagar",
      "shivajinagar",
    ],
  },
];

const zoneById = new Map(BANGALORE_ZONES.map((z) => [z.id, z]));

const areaZoneMap: Record<string, string> = {
  // East
  whitefield: "east",
  marathahalli: "east",
  mahadevapura: "east",
  "kr-puram": "east",
  brookefield: "east",
  kundalahalli: "east",
  varthur: "east",
  hoodi: "east",
  kadugodi: "east",
  "whitefield-hope-farm": "east",
  kaggadasapura: "east",
  "cv-raman-nagar": "east",
  "marathahalli-outer-ring-road": "east",
  hoskote: "east",
  carmelaram: "east",
  "old-airport-road": "east",

  // South-East
  "hsr-layout": "southeast",
  koramangala: "southeast",
  "sarjapur-road": "southeast",
  sarjapur: "southeast",
  bellandur: "southeast",
  kasavanahalli: "southeast",
  "electronic-city": "southeast",
  "electronic-city-phase-1": "southeast",
  "electronics-city-phase-1": "southeast",
  "electronic-city-phase-2": "southeast",
  bommanahalli: "southeast",
  begur: "southeast",
  "hosur-road": "southeast",
  "silk-board": "southeast",
  "hosa-road": "southeast",
  singasandra: "southeast",
  bommasandra: "southeast",
  attibele: "southeast",
  chandapura: "southeast",
  anekal: "southeast",
  jigani: "southeast",

  // South
  "jp-nagar": "south",
  jayanagar: "south",
  "btm-layout": "south",
  "bannerghatta-road": "south",
  banashankari: "south",
  basavanagudi: "south",
  "kanakapura-road": "south",
  uttarahalli: "south",
  hulimavu: "south",
  arekere: "south",
  gottigere: "south",
  bilekahalli: "south",
  konanakunte: "south",
  talaghattapura: "south",
  subramanyapura: "south",

  // North
  hebbal: "north",
  yelahanka: "north",
  thanisandra: "north",
  nagawara: "north",
  "rt-nagar": "north",
  "kalyan-nagar": "north",
  hennur: "north",
  "hennur-road": "north",
  horamavu: "north",
  "manyata-tech-park": "north",
  vidyaranyapura: "north",
  "sahakar-nagar": "north",
  devanahalli: "north",
  "sanjay-nagar": "north",
  jakkur: "north",
  "ramamurthy-nagar": "north",
  kammanahalli: "north",
  "kasturi-nagar": "north",
  banaswadi: "north",
  "doddaballapur-road": "north",

  // West
  "rr-nagar": "west",
  "rajarajeshwari-nagar": "west",
  rajajinagar: "west",
  malleshwaram: "west",
  yeshwanthpur: "west",
  nagarbhavi: "west",
  vijayanagar: "west",
  "vijayanagar-bengaluru": "west",
  kengeri: "west",
  peenya: "west",

  // Central
  indiranagar: "central",
  domlur: "central",
  ulsoor: "central",
  "frazer-town": "central",
  "cooke-town": "central",
  "richmond-town": "central",
  shivajinagar: "central",
  sadashivanagar: "central",
  "vasanth-nagar": "central",
};

const customAreaDetails: Record<
  string,
  { corridors?: string; propertyMix?: string; localNeed?: string }
> = {
  whitefield: {
    corridors: "ITPL Main Road, Hope Farm Junction, Varthur Road, and Brookefield",
    propertyMix:
      "high-rise gated communities, 15 to 30+ floor apartment towers, and villa enclaves",
    localNeed:
      "child-safe balcony barriers, cat and dog protection, and pigeon-free utility balconies that meet apartment association facade norms",
  },
  marathahalli: {
    corridors: "Outer Ring Road, Spice Garden, Kundalahalli Gate, and HAL Old Airport Road",
    localNeed:
      "wind-resistant invisible grills, balcony safety nets, and anti-pigeon nets for busy apartment blocks and PG/co-living buildings",
  },
  "electronic-city": {
    corridors: "Hosur Road, Neeladri Road, Infosys Avenue, and NICE Road Junction",
    localNeed:
      "durable SS 316 invisible grills, balcony safety nets, and ceiling cloth hangers for high-density apartments and tech-corridor residences",
  },
  "hsr-layout": {
    corridors: "27th Main Road, 19th Main, Agara Lake Belt, and Outer Ring Road (Sectors 1 to 7)",
    propertyMix: "modern multi-storey apartments, builder floors, and independent family homes",
    localNeed:
      "near-invisible balcony grills, pet safety nets, and humane bird/pigeon netting near Agara parks and lake-facing balconies",
  },
  koramangala: {
    corridors: "80 Feet Road, 100 Feet Road, Sony Signal, and Blocks 1 to 8",
    propertyMix: "upscale apartments, independent bungalows, rooftop cafes, and office buildings",
    localNeed:
      "aesthetically clean invisible grills, bird spikes for ledges and AC units, and transparent balcony nets",
  },
  indiranagar: {
    corridors: "100 Feet Road, 12th Main, CMH Road, and HAL 2nd & 3rd Stage",
    propertyMix: "luxury low-to-mid-rise flats, duplexes, and boutique residences",
    localNeed:
      "discreet SS 316 invisible grills, window safety solutions, and pigeon control that preserve open ventilation and modern facades",
  },
  "sarjapur-road": {
    corridors: "Bellandur Gate, Kaikondrahalli, Kasavanahalli, Carmelaram, and Wipro SEZ Belt",
    propertyMix: "large residential townships, high-rise apartments, and gated villa communities",
    localNeed:
      "high-tension balcony invisible grills, children safety nets, duct area pigeon nets, and pulley cloth hangers",
  },
  bellandur: {
    corridors: "Outer Ring Road, Ecospace Junction, Green Glen Layout, and Bellandur Lake Road",
    localNeed:
      "lake-wind-resistant invisible grills, anti-bird nets, and rust-proof balcony safety nets built for humid monsoon seasons",
  },
  hebbal: {
    corridors: "Bellary Road (NH 44), Hebbal Flyover, Kempapura, and Nagawara Ring Road",
    localNeed:
      "lake-view invisible grills that keep views uninterrupted while securing high-rise balconies against falls and pigeons",
  },
  yelahanka: {
    corridors: "Yelahanka New Town, Doddaballapur Road, Allalasandra, and Airport Highway",
    propertyMix: "spacious gated apartments, independent houses, and campus residences",
    localNeed:
      "child & pet balcony safety nets, SS 316 invisible grills, terrace cricket nets, and monkey/bird protection",
  },
  "jp-nagar": {
    corridors: "JP Nagar Phases 1 to 9, Bannerghatta Main Road, and Kanakapura Road Link",
    localNeed:
      "balcony invisible grills, pigeon nets for open shafts, and ceiling cloth hangers for apartments and independent homes",
  },
  jayanagar: {
    corridors: "Jayanagar 1st to 9th Block, 4th Block Shopping Complex, and South End Circle",
    propertyMix: "tree-lined independent houses, heritage bungalows, and modern apartment redevelopments",
    localNeed:
      "bird and monkey protection nets, invisible window grills, and clean balcony safety installations",
  },
  "bannerghatta-road": {
    corridors: "Bilekahalli, Arekere, Hulimavu, Gottigere, and Meenakshi Mall Belt",
    localNeed:
      "high-rise balcony invisible grills, child safety nets, and anti-bird netting for residential towers and villas",
  },
  "btm-layout": {
    corridors: "BTM Stages 1 to 4, Silk Board, Madiwala Lake Belt, and Outer Ring Road",
    localNeed:
      "affordable balcony safety nets, pigeon nets for ducts and windows, and space-saving cloth hangers",
  },
  rajajinagar: {
    corridors: "Dr. Rajkumar Road, Chord Road, Orion Mall Belt, and Industrial Suburb",
    localNeed:
      "high-rise luxury balcony invisible grills, window grills, and durable anti-pigeon nets",
  },
  malleshwaram: {
    corridors: "Sampige Road, Margosa Road, 8th & 18th Cross, and Sankey Tank Road",
    localNeed:
      "tree-cover bird protection, discreet invisible grills for renovated flats, and stainless steel bird spikes",
  },
  "rr-nagar": {
    corridors: "BEML Layout, Ideal Homes Township, Mysuru Road, and NICE Corridor",
    localNeed:
      "apartment balcony safety nets, invisible grills, and monkey/pigeon nets near green-belt layouts",
  },
  "kanakapura-road": {
    corridors: "Konanakunte, Thalaghattapura, Doddakallasandra, and Metro Green Line Corridor",
    localNeed:
      "high-rise invisible grills, child safety nets, and UV-stabilized pigeon nets for new apartment townships",
  },
};

export function getBangaloreAreaProfile(
  areaSlug: string,
  areaName: string
): BangaloreAreaProfile {
  const zoneId = areaZoneMap[areaSlug] ?? "east";
  const zone = zoneById.get(zoneId) ?? BANGALORE_ZONES[0];
  const custom = customAreaDetails[areaSlug];

  return {
    zone,
    corridors: custom?.corridors ?? zone.corridors,
    propertyMix: custom?.propertyMix ?? zone.propertyMix,
    localNeed:
      custom?.localNeed ??
      `child-safe balcony barriers, pet protection, and pigeon control tailored to ${areaName}'s apartments and homes`,
  };
}

export function buildBangaloreAreaParagraphs(
  areaSlug: string,
  areaName: string,
  serviceKeyword?: string
): string[] {
  const profile = getBangaloreAreaProfile(areaSlug, areaName);
  const servicePhrase = serviceKeyword || "invisible grills, safety nets, and bird protection";

  const p1Variants = [
    `Across ${areaName}, Bengaluru (${profile.zone.name}), homeowners and apartment residents near ${profile.corridors} rely on Hiranya Enterprises for professionally engineered ${servicePhrase}. Because properties in ${areaName} include ${profile.propertyMix}, our team custom-measures every balcony, window, duct shaft, and terrace for a clean, gap-free fit.`,
    `Looking for dependable ${servicePhrase} in ${areaName}, Bangalore? Serving residential communities and commercial buildings along ${profile.corridors}, Hiranya Enterprises delivers custom-fitted safety systems suited to ${areaName}'s ${profile.propertyMix}.`,
  ];

  const p2Variants = [
    `Buildings in ${areaName} frequently face ${profile.zone.climateNote}. That is why we install marine-grade SS 316 stainless steel cables, UV-stabilized HDPE/nylon nets, and corrosion-free anchors designed specifically for Bangalore weather — solving ${profile.localNeed} without blocking daylight or airflow.`,
    `Designed for Bangalore's monsoon humidity and intense summer sun, our installations in ${areaName} use SS 316 marine-grade cables, UV-treated high-strength netting, and rust-proof fasteners. Every setup addresses ${profile.localNeed} while keeping your balcony facade neat and apartment-association friendly.`,
  ];

  const p3 = `Our local Bangalore technicians offer free on-site inspection, sample material demonstration, and transparent per-square-foot pricing across ${areaName} and nearby ${profile.zone.name.split("(")[0].trim()} neighbourhoods. Call ${siteConfig.phoneDisplay} for fast scheduling and written warranty support.`;

  return [
    pickVariant(p1Variants, `bgl-p1-${areaSlug}-${serviceKeyword ?? "hub"}`),
    pickVariant(p2Variants, `bgl-p2-${areaSlug}-${serviceKeyword ?? "hub"}`),
    p3,
  ];
}

export function buildBangaloreAreaHighlights(
  areaSlug: string,
  areaName: string
): { title: string; detail: string }[] {
  const profile = getBangaloreAreaProfile(areaSlug, areaName);
  return [
    {
      title: `Free Site Visit in ${areaName}`,
      detail: `Local Bangalore technicians cover ${areaName} and surrounding ${profile.corridors} with zero inspection fee.`,
    },
    {
      title: "Apartment Association Friendly",
      detail: "Ultra-slim cables and transparent UV nets preserve exterior building aesthetics and natural views.",
    },
    {
      title: "Built for Bangalore Weather",
      detail: "Marine-grade SS 316 steel cables and UV-stabilized HDPE/nylon resist monsoon rust and sun damage.",
    },
    {
      title: "Fast Same-Day / Next-Day Slots",
      detail: "Quick measurement and tidy installation for high-rise balconies, windows, ducts, and villas.",
    },
  ];
}

export function buildBangaloreAreaFaqs(
  areaSlug: string,
  areaName: string,
  serviceKeyword: string
): FAQ[] {
  const profile = getBangaloreAreaProfile(areaSlug, areaName);
  return [
    {
      q: `Do you cover all apartments and villas in ${areaName}, Bangalore?`,
      a: `Yes. Our local Bangalore installation team serves every gated community, high-rise apartment, independent home, and commercial building across ${areaName} (including streets and layouts near ${profile.corridors}).`,
    },
    {
      q: `Are your invisible grills and safety nets approved by apartment associations in ${areaName}?`,
      a: `Yes. Our invisible grills use slim, near-invisible SS 316 cables and transparent safety nets use fine UV-stabilized mesh that blend cleanly with exterior facades, making them widely accepted by RWAs and apartment associations in ${areaName}, Bengaluru.`,
    },
    {
      q: `Which material works best for ${serviceKeyword} in ${areaName}, Bengaluru weather?`,
      a: `For Bangalore's monsoon rain and bright sun, we recommend marine-grade SS 316 cables for invisible grills and UV-stabilized HDPE or nylon mesh with stainless steel hooks for safety and pigeon nets so there is no rusting or early sagging.`,
    },
    {
      q: `How quickly can I get a free inspection for ${serviceKeyword} in ${areaName}?`,
      a: `We offer free site inspections across ${areaName}, Bangalore with same-day or next-day technician availability in most slots. Call or WhatsApp ${siteConfig.phoneDisplay} with your apartment or street name to book.`,
    },
  ];
}

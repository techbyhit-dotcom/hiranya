import { Service, services, getService } from "@/data/services";
import { getCategory } from "@/data/categories";
import { getMaterials } from "@/data/materials";
import type { FAQ } from "@/data/faqs";
import { siteConfig } from "./config";

export interface ComparisonRow {
  feature: string;
  safetyNets: string;
  invisibleGrills: string;
}

export const SAFETY_NETS_VS_INVISIBLE_GRILLS: ComparisonRow[] = [
  {
    feature: "Intended Purpose",
    safetyNets:
      "Flexible mesh barrier suited for balconies, utility areas, bird/pigeon deterrence, pets, ducts, and open terraces.",
    invisibleGrills:
      "Rigid tensioned stainless steel cable barrier designed to protect balconies and windows while preserving an open architectural look.",
  },
  {
    feature: "Primary Materials",
    safetyNets:
      "UV-stabilized Virgin HDPE or Nylon twine (various mesh gauges) mounted with stainless steel J-hooks and nylon perimeter rope.",
    invisibleGrills:
      "Marine-grade SS 316 or SS 304 stainless steel cables (commonly nylon-coated) anchored inside powder-coated aluminium tracks.",
  },
  {
    feature: "Visibility & Aesthetics",
    safetyNets:
      "Fine mesh softens at a distance, though visible close up; widely used on service balconies, shafts, and rented homes.",
    invisibleGrills:
      "Slim 2.0mm–2.5mm cables are nearly invisible from across a room and widely accepted by apartment associations.",
  },
  {
    feature: "Maintenance Requirements",
    safetyNets:
      "Periodic visual check of perimeter rope and hooks; simple dust rinsing with water.",
    invisibleGrills:
      "Wipe cables with a damp cloth; occasional tension and fastener inspection over the years.",
  },
  {
    feature: "Suitable Applications",
    safetyNets:
      "Balcony bird control, pigeon blocking, pet enclosures, staircase gaps, duct shafts, terraces, warehouses, and sports courts.",
    invisibleGrills:
      "Main residential balconies, high-rise apartment railings, French windows, sliding windows, and villa facades.",
  },
  {
    feature: "Installation Considerations",
    safetyNets:
      "Light anchoring across concrete, parapet, or ceiling slabs; reversible if moving out of a rented flat.",
    invisibleGrills:
      "Requires solid concrete, masonry, or heavy metal framing to hold high cable tension securely.",
  },
  {
    feature: "Cost Factors",
    safetyNets:
      "Generally lower upfront investment; depends on twine thickness, mesh size, area, and fixing points.",
    invisibleGrills:
      "Higher upfront investment due to SS 316 steel cables, aluminium tracks, and precision tensioning hardware.",
  },
];

export const FOUR_STEP_PROCESS = [
  {
    step: "01",
    title: "Contact the Team",
    description:
      "Call, WhatsApp, or submit the enquiry form with your location, requirement, and optional balcony or window photos.",
  },
  {
    step: "02",
    title: "Site Inspection & Measurement",
    description:
      "Our local team visits your site to inspect concrete/wall anchor points and take accurate measurements.",
  },
  {
    step: "03",
    title: "Product Selection & Quotation",
    description:
      "Review real SS 316 cable or UV-stabilized net samples and receive a transparent, itemised quotation before work begins.",
  },
  {
    step: "04",
    title: "Professional Installation",
    description:
      "Experienced technicians install with even tension, clean alignment, final inspection, and post-work cleanup.",
  },
];

export const PRICING_FACTORS = [
  {
    title: "Material Grade & Mesh / Cable Gauge",
    detail:
      "Marine-grade SS 316 vs SS 304 cables for invisible grills, or UV-stabilized HDPE vs Nylon thickness and mesh aperture for safety nets.",
  },
  {
    title: "Balcony, Window or Shaft Dimensions",
    detail:
      "Total running area in square feet and whether openings are straight spans, L-shaped, U-shaped, or multi-panel.",
  },
  {
    title: "Mounting Surface & Hardware",
    detail:
      "Anchor requirements across RCC beams, parapet walls, granite ledges, metal frames, or ceiling slabs.",
  },
  {
    title: "Floor Height & Site Accessibility",
    detail:
      "Ground-floor villas vs upper high-rise balconies, shaft access, or warehouse ceiling height.",
  },
  {
    title: "Customization & Special Fittings",
    detail:
      "Horizontal vs vertical cable orientation, openable access sections, stiffener bars, or pleated mosquito frames.",
  },
  {
    title: "Labour & Local Travel Coverage",
    detail:
      "Crew effort, safety equipment, and travel across Karnataka cities, industrial zones, and surrounding towns.",
  },
];

export interface ServiceDetailContent {
  service: Service;
  categoryName: string;
  title: string;
  metaDescription: string;
  h1: string;
  heroSubtitle: string;
  overviewParagraphs: string[];
  applications: string[];
  specs: { label: string; value: string }[];
  safetyNote: string;
  showComparison: boolean;
  faqs: FAQ[];
}

function specsForCategory(categorySlug: string, service: Service): { label: string; value: string }[] {
  if (categorySlug === "invisible-grills") {
    const orientation = service.slug.includes("vertical")
      ? "Vertical cables (recommended where horizontal foothold climbing must be avoided)"
      : service.slug.includes("horizontal")
        ? "Horizontal tensioned cables (wide open-view alignment)"
        : "Horizontal or vertical orientation customised to window/balcony design";
    return [
      { label: "Cable Material", value: "SS 316 marine-grade (recommended) or SS 304 stainless steel" },
      { label: "Cable Construction", value: "Multi-strand braided steel core with optional protective nylon sleeve" },
      { label: "Cable Spacing", value: "Custom-configured (typically 2-inch to 4-inch centre-to-centre)" },
      { label: "Orientation", value: orientation },
      { label: "Track & Fasteners", value: "Powder-coated aluminium mounting tracks with stainless steel anchors" },
      { label: "Stiffener Support", value: "Cross-stiffener rods added on tall spans to limit cable deflection" },
    ];
  }
  if (categorySlug === "bird-spikes") {
    return [
      { label: "Spike Rods", value: "Corrosion-resistant SS 304 stainless steel blunt-tip wires" },
      { label: "Base Strip", value: "UV-stabilized transparent polycarbonate base" },
      { label: "Installation Method", value: "Outdoor weatherproof adhesive, screws, or cable ties depending on ledge" },
      { label: "Bird Safety", value: "Humane deterrent that prevents perching without harming birds" },
    ];
  }
  if (categorySlug === "cloth-hangers") {
    return [
      { label: "Rods", value: "Rust-resistant stainless steel drying pipes" },
      { label: "Mechanism", value: "Individual pulley drop-down system with wall cleat lock" },
      { label: "Cordage", value: "High-strength braided nylon rope" },
      { label: "Mounting", value: "Ceiling slab or wall brackets suited to balcony width" },
    ];
  }
  if (categorySlug === "sports-nets") {
    return [
      { label: "Netting", value: "Heavy-duty UV-stabilized HDPE knotted or braided twine" },
      { label: "Impact Rating", value: "Custom twine thickness matched to cricket balls, footballs, or golf practice" },
      { label: "Border & Supports", value: "Reinforced perimeter rope with galvanised poles or existing frame anchors" },
      { label: "Weathering", value: "Engineered for continuous outdoor sun and monsoon rain" },
    ];
  }
  return [
    { label: "Netting Material", value: "UV-stabilized Virgin HDPE or high-tenacity Nylon monofilament/twine" },
    { label: "Mesh Options", value: "Fine transparent bird/cat mesh or heavy-duty balcony/monkey/industrial mesh" },
    { label: "Fixing Hardware", value: "Stainless steel J-hooks, wall anchors, and braided perimeter tension rope" },
    { label: "Air & Light", value: "Open mesh structure allows natural airflow and daylight into balconies" },
  ];
}

function applicationsForService(service: Service): string[] {
  const s = service.slug;
  if (s.includes("warehouse") || s.includes("industrial") || s.includes("commercial")) {
    return [
      "Warehouse bays, grain godowns, and loading docks",
      "Factory trusses, skylights, and ventilation louvers",
      "Commercial building facades and glass atriums",
      "Hospital corridors, institutions, and campus buildings",
      "Open multi-storey shafts and utility ducts",
    ];
  }
  if (s.includes("cricket") || s.includes("football") || s.includes("sports") || s.includes("golf")) {
    return [
      "School and college cricket practice nets",
      "Box cricket turfs and rooftop practice enclosures",
      "Football grounds, turf perimeters, and goal posts",
      "Apartment clubhouse play areas and multi-sport courts",
      "Residential terrace and backyard sports enclosures",
    ];
  }
  if (s.includes("mosquito")) {
    return [
      "Bedroom and living room sliding or casement windows",
      "Balcony French doors and utility entry doors",
      "Kitchen and bathroom ventilators",
      "Student hostels, hospitals, and ground-floor residences",
    ];
  }
  return [
    "Apartment balconies (main, corner, and utility balconies)",
    "Sliding, casement, and French windows",
    "Independent houses, duplex villas, and terrace parapets",
    "Open ventilation ducts, shafts, and AC outdoor ledges",
    "Staircase railings, hostels, and gated community blocks",
  ];
}

export function buildServiceDetail(service: Service): ServiceDetailContent {
  const cat = getCategory(service.categorySlug);
  const categoryName = cat?.name ?? "Safety Solutions";
  const materials = getMaterials(service.categorySlug);
  const kw = service.keyword;
  const isGrill = service.categorySlug === "invisible-grills";
  const isNet = ["safety-nets", "balcony-nets", "bird-nets", "pigeon-nets"].includes(
    service.categorySlug
  );

  const title = `${service.name} in Karnataka | ${siteConfig.name}`;
  const metaDescription = clamp(
    `Professional ${kw} across Hosapete (Hospet), Hubballi (Hubli), Dharwad, Ballari (Bellary), Bengaluru & Mysuru. Custom measurement, quality materials & quotation. Call ${siteConfig.phoneDisplay}.`
  );

  const overviewParagraphs = [
    `${service.name} by ${siteConfig.name} provides a custom-measured protective solution for homes, apartments, hostels, offices, and commercial properties across Karnataka — including Hosapete, Hubballi, Dharwad, Ballari, Koppal, Gangavathi, Sandur, Bengaluru, and Mysuru.`,
    `Every building has different balcony heights, parapet materials, wind exposure, and aesthetic rules. Rather than offering one-size-fits-all kits, our installation team inspects the mounting surface first and recommends suitable ${materials[0]?.toLowerCase() ?? "durable"} options matched to your exact opening.`,
    isGrill
      ? `Invisible grills use tightly tensioned stainless steel cables fixed inside powder-coated aluminium channels. Because the cables remain slim and unobtrusive, they help protect open balconies and windows while preserving natural sunlight, ventilation, and outside views.`
      : `Each installation is tensioned cleanly along perimeter anchors to close off unwanted gaps without blocking daylight or fresh air. Depending on whether you need child/pet balcony protection, humane pigeon deterrence, monkey barriers, or commercial coverage, we help you pick the right mesh gauge and hardware.`,
  ];

  const safetyNote =
    "Important safety note: Safety nets and invisible grills act as protective physical barriers that help reduce fall and intrusion risks when properly anchored and maintained. No safety barrier replaces active adult supervision for young children or regular periodic checks of fasteners, tension, and masonry/railing integrity.";

  const faqs: FAQ[] = [
    {
      q: `What factors determine the cost of ${kw}?`,
      a: `Pricing depends on the total installation area (sq. ft.), selected material grade (${materials[0]}), wall or slab mounting requirements, floor height/accessibility, customisation (such as vertical vs horizontal alignment or access panels), and local travel. We share a clear, itemised quotation after site inspection rather than guessing rates without measuring.`,
    },
    {
      q: `Which cities and areas do you cover for ${kw}?`,
      a: `Hiranya Enterprises serves Hosapete (Hospet), Hubballi (Hubli), Dharwad, Ballari (Bellary), Koppal, Gangavathi, Sandur, Bengaluru, and Mysuru along with surrounding towns and residential localities.`,
    },
    {
      q: `Can ${kw} be installed on existing occupied apartment balconies?`,
      a: `Yes. Most installations are fitted cleanly onto existing concrete beams, parapet walls, or window frames with minimal disruption to occupied homes.`,
    },
    {
      q: `How long does ${kw} installation usually take?`,
      a: `A typical apartment balcony or set of windows takes a few hours once measurements and materials are finalised. Larger terraces, multi-flat projects, or warehouse enclosures are scheduled with a clear timeline.`,
    },
    {
      q: `Do you offer a site inspection before confirming the order?`,
      a: `Yes, you can request a site inspection and measurement visit so our technician can assess the mounting structure, show material samples, and provide an accurate quote.`,
    },
    {
      q: `How should I maintain ${kw} after installation?`,
      a: `Routine care involves occasional wiping or gentle water rinsing to clear dust, along with periodic visual checks of hooks, anchors, and cable or rope tension.`,
    },
    {
      q: `What warranty coverage is provided?`,
      a: `Warranty terms depend on the selected material grade (such as SS 316 cables or UV-stabilized HDPE/nylon nets) and application environment, and are explained clearly before work begins.`,
    },
    {
      q: `Should I choose safety nets or invisible grills for my balcony?`,
      a: `Invisible grills are ideal if you want a rigid, permanent architectural finish on an owned flat, whereas safety nets offer lighter anchoring, flexibility for birds/pets/utility shafts, and reversibility for rentals.`,
    },
  ];

  return {
    service,
    categoryName,
    title,
    metaDescription,
    h1: service.name,
    heroSubtitle: `${service.shortDescription} Available with custom measurement across Hosapete, Hubballi, Dharwad, Ballari, Bengaluru & Mysuru.`,
    overviewParagraphs,
    applications: applicationsForService(service),
    specs: specsForCategory(service.categorySlug, service),
    safetyNote,
    showComparison: isGrill || isNet,
    faqs,
  };
}

export function getRelatedServicesForDetail(service: Service, count = 6): Service[] {
  const sameCat = services.filter(
    (s) => s.categorySlug === service.categorySlug && s.slug !== service.slug
  );
  const others = services.filter(
    (s) => s.categorySlug !== service.categorySlug && s.featured
  );
  return [...sameCat, ...others].slice(0, count);
}

function clamp(text: string, max = 160): string {
  if (text.length <= max) return text;
  return text.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
}

export { getService };

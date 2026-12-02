import type { FAQ } from "./faqs";
import { siteConfig } from "@/lib/config";
import {
  curatedLocalitiesForCity,
  getCuratedLocality,
  type LocalityProfile,
} from "./locationLocalities";

export interface CityServiceConfig {
  serviceSlug: string;
  serviceName: string;
  headline: string;
  seoTitle: string;
  metaDescription: string;
  introParagraphs: string[];
  applications: string[];
  materialRecommendation: string;
}

export interface PrimaryLocation {
  slug: string;
  name: string;
  altSpellings: string[];
  displayName: string;
  district: string;
  regionLabel: string;
  pinCodes: string[];
  seoTitle: string;
  metaDescription: string;
  h1: string;
  heroSubtitle: string;
  kannadaNote: string;
  introParagraphs: string[];
  propertyHighlights: string[];
  featuredServiceSlugs: string[];
  allCandidateLocalities: string[];
  nearbyTowns: { name: string; linkSlug?: string }[];
  cityServices: CityServiceConfig[];
  faqs: FAQ[];
}

export const primaryLocations: PrimaryLocation[] = [
  {
    slug: "hosapete",
    name: "Hosapete",
    altSpellings: ["Hospet"],
    displayName: "Hosapete (Hospet)",
    district: "Vijayanagara",
    regionLabel: "Vijayanagara & Tungabhadra Region",
    pinCodes: ["583201", "583203"],
    seoTitle: `Safety Nets & Invisible Grills in Hospet | ${siteConfig.name}`,
    metaDescription:
      "Looking for balcony safety nets, pigeon nets or invisible grills in Hospet (Hosapete)? Explore custom installation across Vijayanagara, Hampi & nearby towns. Request a quote.",
    h1: "Safety Nets & Invisible Grills in Hosapete (Hospet)",
    heroSubtitle:
      "Custom-measured balcony safety nets, SS 316 invisible grills, pigeon protection and mosquito mesh for apartments, independent houses, hostels and commercial buildings across Hosapete (Hospet) & Vijayanagara district.",
    kannadaNote:
      "Serving Karnataka families searching for ಹೊಸಪೇಟೆ ಸೇಫ್ಟಿ ನೆಟ್ಸ್ (Hosapete Safety Nets), ಬಾಲ್ಕನಿ ಸೇಫ್ಟಿ ನೆಟ್, ಪಾರಿವಾಳ ತಡೆ ನೆಟ್ & ಇನ್ವಿಸಿಬಲ್ ಗ್ರಿಲ್ಸ್.",
    introParagraphs: [
      "Hosapete (commonly searched as Hospet), the headquarters of Vijayanagara district, has grown rapidly with multi-storey residential apartments, plotted layouts around JP Nagar and Vivekananda Nagar, hostels along College Road, and commercial complexes around Station Road and Main Bazaar. With open balconies, warm summer winds, and active pigeon and monkey populations near Hampi Road and the Tungabhadra Dam area, dependable balcony and window protection has become a practical necessity.",
      "Hiranya Enterprises provides site inspection, accurate measurement, and clean installation of UV-stabilized safety nets and marine-grade SS 316 stainless steel invisible grills across Hosapete (Hospet) and surrounding towns. Whether you want child- and pet-friendly balcony protection without blocking natural light, pigeon nets for utility shafts, or monkey protection nets for terraces, our team helps you pick materials suited to local conditions.",
      "Because concrete lintels, parapet walls, and window frames vary from building to building, we measure every site first and provide an itemised quotation based on exact area, material grade, mounting surface, and accessibility — with no hidden surprises.",
    ],
    propertyHighlights: [
      "High-rise and mid-rise apartments in JP Nagar, Patel Nagar & Basaveshwara Extension",
      "Independent family homes & duplex terraces in Vivekananda Nagar & Jain Colony",
      "Hostels, lodges & commercial buildings along College Road, Station Road & Main Bazaar",
      "Open-wind villas & hillside homes near Hampi Road and Tungabhadra Dam Area",
    ],
    featuredServiceSlugs: [
      "balcony-safety-nets",
      "invisible-grills",
      "pigeon-safety-nets",
      "children-safety-nets",
      "monkey-protection-nets",
      "window-invisible-grills",
      "anti-bird-protection-nets",
      "mosquito-mesh-installation",
      "bird-spikes-installation",
    ],
    allCandidateLocalities: [
      "JP Nagar",
      "Vivekananda Nagar",
      "Jain Colony",
      "Bharathi Nagar",
      "Rajeev Nagar",
      "Nehru Colony",
      "Basaveshwara Extension",
      "MVS Area",
      "Patel Nagar",
      "Station Road",
      "College Road",
      "Hampi Road",
      "Cowlpet",
      "Chapparadahalli",
      "Jambunathanahalli",
      "Nagenahalli",
      "Tungabhadra Dam Area",
      "Main Bazaar",
      "Malapanagudi",
      "Papinayakanahalli",
      "Kariganuru",
    ],
    nearbyTowns: [
      { name: "Hampi" },
      { name: "Kamalapura" },
      { name: "Kaddirampura" },
      { name: "Koppal", linkSlug: "koppal" },
      { name: "Gangavathi", linkSlug: "gangavathi" },
      { name: "Kampli" },
      { name: "Anegundi" },
      { name: "Sanapur" },
      { name: "Munirabad" },
      { name: "Mariyammanahalli" },
      { name: "Kudligi" },
      { name: "Kotturu" },
      { name: "Hagaribommanahalli" },
      { name: "Hoovina Hadagali" },
      { name: "Harapanahalli" },
    ],
    cityServices: [
      {
        serviceSlug: "safety-nets",
        serviceName: "Safety Nets",
        headline: "Safety Nets Installation in Hosapete (Hospet)",
        seoTitle: `Safety Nets in Hosapete (Hospet) | ${siteConfig.name}`,
        metaDescription:
          "Balcony safety nets, children safety nets, monkey nets & pigeon nets in Hosapete (Hospet). Custom site measurement across Vijayanagara district. Call +91 94831 43997.",
        introParagraphs: [
          "Hiranya Enterprises installs UV-stabilized HDPE and nylon safety nets across Hosapete (Hospet) for apartment balconies, independent house terraces, staircases, ventilation ducts, and open areas.",
          "Our installation covers JP Nagar, Vivekananda Nagar, Patel Nagar, College Road, Hampi Road, Tungabhadra Dam Area, and nearby towns including Hampi, Kamalapura, and Munirabad.",
        ],
        applications: [
          "Balcony & parapet protection for children and pets",
          "Monkey protection nets near Hampi Road and TB Dam",
          "Staircase & open duct netting in residential blocks",
          "Pigeon & anti-bird netting for utility spaces",
        ],
        materialRecommendation:
          "UV-stabilized Virgin HDPE or high-tenacity braided nylon twine anchored with stainless steel J-hooks.",
      },
      {
        serviceSlug: "invisible-grills",
        serviceName: "Invisible Grills",
        headline: "Invisible Grills in Hosapete (Hospet)",
        seoTitle: `Invisible Grills in Hosapete (Hospet) | ${siteConfig.name}`,
        metaDescription:
          "SS 316 stainless steel invisible grills for balconies & windows in Hosapete (Hospet). Preserve views with clean tensioned cables. Request a quote.",
        introParagraphs: [
          "Modern apartment owners and duplex homeowners in Hosapete (Hospet) increasingly prefer SS 316 invisible grills over bulky iron bars so balconies remain bright, airy, and visually open.",
          "Available in horizontal or vertical cable layouts with aluminium tracks and cross-stiffeners for wide spans across JP Nagar, Patel Nagar, Bharathi Nagar, and Hampi Road.",
        ],
        applications: [
          "Main apartment & duplex balconies",
          "Wide sliding & French windows",
          "Villa sit-outs overlooking gardens or hills",
          "Horizontal or vertical child-friendly cable layouts",
        ],
        materialRecommendation:
          "Marine-grade SS 316 nylon-coated steel cables with powder-coated aluminium channels and SS fasteners.",
      },
      {
        serviceSlug: "pigeon-safety-nets",
        serviceName: "Pigeon Safety Nets",
        headline: "Pigeon Safety Nets in Hosapete (Hospet)",
        seoTitle: `Pigeon Safety Nets in Hosapete (Hospet) | ${siteConfig.name}`,
        metaDescription:
          "Stop pigeons from nesting on balconies, AC units & ducts in Hosapete (Hospet). UV-treated transparent pigeon nets & bird spikes. Call +91 94831 43997.",
        introParagraphs: [
          "Pigeon droppings and nesting inside utility balconies, AC outdoor bays, and building ducts create hygiene issues across Station Road, Main Bazaar, Patel Nagar, and residential colonies in Hosapete.",
          "We fit fine transparent nylon and UV-stabilized HDPE pigeon safety nets alongside SS 304 bird spikes on ledges to deter roosting humanely without blocking daylight.",
        ],
        applications: [
          "Utility balconies & cloth-drying areas",
          "AC outdoor unit alcoves & window sunshades",
          "Multi-floor duct & ventilation shafts",
          "Commercial complex ledges & signage",
        ],
        materialRecommendation:
          "UV-treated transparent nylon monofilament or fine HDPE bird mesh paired with stainless steel hooks.",
      },
      {
        serviceSlug: "balcony-safety-nets",
        serviceName: "Balcony Safety Nets",
        headline: "Balcony Safety Nets in Hosapete (Hospet)",
        seoTitle: `Balcony Safety Nets in Hosapete (Hospet) | ${siteConfig.name}`,
        metaDescription:
          "Custom-measured balcony safety nets in Hosapete (Hospet) for apartments and independent homes. Transparent UV mesh with neat anchor fixing.",
        introParagraphs: [
          "Balcony safety nets offer a versatile, reversible barrier for rented flats and owned residences across Hosapete (Hospet). They help protect pets, children, and balcony items while keeping birds out.",
          "Every installation is custom-measured on site across JP Nagar, Vivekananda Nagar, Nehru Colony, and surrounding Vijayanagara neighbourhoods.",
        ],
        applications: [
          "Apartment main and utility balconies",
          "Cat and dog balcony enclosures",
          "Glass railing height extensions",
          "Rented flats where reversible fixing is preferred",
        ],
        materialRecommendation:
          "UV-stabilized knotless or knotted HDPE/Nylon netting with rust-free eye bolts and tensioned border rope.",
      },
    ],
    faqs: [
      {
        q: "What is the cost of balcony safety nets in Hosapete (Hospet)?",
        a: "Pricing depends on total square feet, net material (UV-stabilized HDPE vs transparent nylon), wall or ceiling mounting requirements, and site accessibility. We inspect your balcony in Hosapete first and share a clear itemised quote.",
      },
      {
        q: "Are invisible grills suitable for apartments in JP Nagar & Patel Nagar, Hosapete?",
        a: "Yes. Stainless steel invisible grills use slim tensioned cables fixed inside neat aluminium tracks, keeping external facades uniform and preserving daylight and outside views.",
      },
      {
        q: "Do you provide installation in nearby towns like Hampi, Kamalapura, Koppal & Gangavathi?",
        a: "Yes. Alongside Hosapete localities, our team schedules site visits and installations in Hampi, Kamalapura, Kaddirampura, Munirabad, Kampli, Koppal, Gangavathi, and nearby taluk towns.",
      },
      {
        q: "How do pigeon safety nets work on balconies?",
        a: "Fine UV-treated nylon or HDPE mesh is stretched tightly across the balcony opening from slab to parapet with perimeter anchors, blocking pigeons humanely while letting air and light pass freely.",
      },
      {
        q: "Can you install monkey protection nets near Hampi Road and Tungabhadra Dam?",
        a: "Yes. For areas experiencing monkey visits, we use thicker heavy-duty braided HDPE netting and closer-spaced wall anchors so the barrier stays firm.",
      },
      {
        q: "How long does installation take in Hosapete?",
        a: "Most residential balconies or window sets are fitted within a few hours once measurements and materials are finalised.",
      },
      {
        q: "What is the difference between safety nets and invisible grills?",
        a: "Invisible grills use rigid, high-tension SS 316 cables in aluminium tracks for a permanent architectural finish; safety nets use flexible UV-stabilized mesh suited for bird control, pets, shafts, and reversible rental setups.",
      },
      {
        q: "Can I request a site inspection before confirming my order?",
        a: `Yes. Call or WhatsApp ${siteConfig.phoneDisplay} with your locality in Hosapete to schedule a measurement visit and material sample check.`,
      },
    ],
  },
  {
    slug: "hubballi",
    name: "Hubballi",
    altSpellings: ["Hubli"],
    displayName: "Hubballi (Hubli)",
    district: "Dharwad",
    regionLabel: "Hubballi–Dharwad Twin City Region",
    pinCodes: ["580020", "580021", "580023", "580024", "580030"],
    seoTitle: `Safety Nets & Invisible Grills in Hubli | ${siteConfig.name}`,
    metaDescription:
      "Looking for balcony safety nets, pigeon nets or invisible grills in Hubli? Explore installation services across Hubballi and nearby areas. Request a quote today.",
    h1: "Safety Nets & Invisible Grills in Hubballi (Hubli)",
    heroSubtitle:
      "Protect your home, balcony and commercial premises with custom-fitted safety nets and SS 316 invisible grills across Vidyanagar, Gokul Road, Keshwapur, Deshpande Nagar, Unkal, Navanagar and all Hubballi–Dharwad localities.",
    kannadaNote:
      "Serving North Karnataka residents searching for ಹುಬ್ಬಳ್ಳಿ ಸೇಫ್ಟಿ ನೆಟ್ಸ್ (Hubballi Safety Nets), ಬಾಲ್ಕನಿ ಸೇಫ್ಟಿ ನೆಟ್, ಪಾರಿವಾಳ ತಡೆ ನೆಟ್ & ಇನ್ವಿಸಿಬಲ್ ಗ್ರಿಲ್ಸ್.",
    introParagraphs: [
      "As North Karnataka's largest commercial, educational, and residential hub, Hubballi (Hubli) has seen steady growth in multi-storey apartments, gated communities along Gokul Road and Kusugal Road, student accommodations in Vidyanagar, established bungalows in Keshwapur and Deshpande Nagar, and warehouses across Tarihal Industrial Area.",
      "Hiranya Enterprises delivers tailored safety net and stainless steel invisible grill installations across every residential and commercial corridor in Hubballi (Hubli). From SS 316 balcony invisible grills that satisfy apartment association aesthetics to UV-stabilized pigeon nets, pet enclosures, and large-span warehouse bird protection nets, our crew custom-measures every opening before quoting.",
      "Whether you are moving into a newly handed-over flat near Unkal or Airport Road, managing pigeon droppings in an occupied apartment in Keshwapur, or securing an industrial bay in Tarihal, you can request a transparent quotation based on verified site dimensions and material specifications.",
    ],
    propertyHighlights: [
      "Gated communities & high-rise apartments along Gokul Road, Kusugal Road & Unkal",
      "Prime residential blocks & villas in Keshwapur, Deshpande Nagar, Shirur Park & Rajendra Nagar",
      "Student hostels, clinics & flats in Vidyanagar, Akshay Colony & Navanagar",
      "Warehouses, godowns & factories in Tarihal Industrial Area, Amargol & Gabbur",
    ],
    featuredServiceSlugs: [
      "balcony-safety-nets",
      "invisible-grills",
      "pigeon-safety-nets",
      "apartment-invisible-grills",
      "children-safety-nets",
      "pet-safety-nets",
      "warehouse-bird-protection-nets",
      "mosquito-mesh-installation",
      "cricket-practice-nets",
    ],
    allCandidateLocalities: [
      "Vidyanagar",
      "Gokul Road",
      "Keshwapur",
      "Deshpande Nagar",
      "Akshay Colony",
      "Shirur Park",
      "Unkal",
      "Unkal Cross",
      "Navanagar",
      "Old Hubballi",
      "New Hubballi",
      "Gokul",
      "Airport Road",
      "Tarihal",
      "Tarihal Industrial Area",
      "Amargol",
      "Rayapur",
      "Kusugal Road",
      "Bairidevarkoppa",
      "Gandhi Nagar",
      "Anand Nagar",
      "Lingaraj Nagar",
      "Bhavani Nagar",
      "Vikas Nagar",
      "Rajendra Nagar",
      "Mayuri Estate",
      "Adarsh Nagar",
      "Kalyan Nagar",
      "Station Road",
      "Dajiban Peth",
      "CBT Area",
      "Mantur Road",
      "Karwar Road",
      "Gadag Road",
      "Kamaripeth",
      "Hosur",
      "Gabbur",
      "Sattur",
    ],
    nearbyTowns: [
      { name: "Dharwad", linkSlug: "dharwad" },
      { name: "Kundgol" },
      { name: "Kalghatgi" },
      { name: "Navalgund" },
      { name: "Annigeri" },
      { name: "Gadag" },
      { name: "Betageri" },
      { name: "Alnavar" },
      { name: "Hebsur" },
      { name: "Kusugal" },
      { name: "Shiggaon" },
      { name: "Savanur" },
      { name: "Haveri" },
      { name: "Lakshmeshwar" },
      { name: "Shirahatti" },
      { name: "Nargund" },
    ],
    cityServices: [
      {
        serviceSlug: "safety-nets",
        serviceName: "Safety Nets",
        headline: "Safety Nets Installation in Hubballi (Hubli)",
        seoTitle: `Safety Nets in Hubli (Hubballi) | ${siteConfig.name}`,
        metaDescription:
          "Balcony safety nets, child & pet nets, pigeon nets & warehouse nets across Vidyanagar, Keshwapur, Gokul Road & Hubballi (Hubli). Request a quote.",
        introParagraphs: [
          "From occupied family flats in Keshwapur and Shirur Park to gated communities along Gokul Road and commercial godowns in Tarihal, Hiranya Enterprises installs custom-measured safety nets across Hubballi (Hubli).",
          "Choose from UV-stabilized HDPE or high-strength nylon mesh suited to balconies, windows, staircases, ducts, and industrial trusses.",
        ],
        applications: [
          "Apartment balcony & utility enclosures",
          "Children & pet protective netting",
          "Pigeon & anti-bird control in residential shafts",
          "Warehouse & factory roof bird netting in Tarihal",
        ],
        materialRecommendation:
          "UV-stabilized HDPE or Nylon netting paired with stainless steel J-hooks and heavy perimeter binding rope.",
      },
      {
        serviceSlug: "invisible-grills",
        serviceName: "Invisible Grills",
        headline: "Invisible Grills in Hubballi (Hubli)",
        seoTitle: `Invisible Grills in Hubli (Hubballi) | ${siteConfig.name}`,
        metaDescription:
          "SS 316 stainless steel invisible grills in Hubli (Hubballi) for apartments, balconies & windows across Vidyanagar, Gokul Road & Keshwapur.",
        introParagraphs: [
          "Apartment associations and modern homeowners in Hubballi (Hubli) prefer invisible grills to keep building facades clean while adding a rigid barrier across open balconies and tall French windows.",
          "We supply marine-grade SS 316 tensioned cables mounted in powder-coated aluminium channels with horizontal or vertical orientation and stiffeners where needed.",
        ],
        applications: [
          "High-rise & gated community balconies",
          "Sliding, casement & French windows",
          "Duplex terraces and staircase voids",
          "Apartment association-compliant front elevations",
        ],
        materialRecommendation:
          "SS 316 marine-grade nylon-coated stainless steel wire in powder-coated aluminium tracks.",
      },
      {
        serviceSlug: "balcony-safety-nets",
        serviceName: "Balcony Safety Nets",
        headline: "Balcony Safety Nets in Hubballi (Hubli)",
        seoTitle: `Balcony Safety Nets in Hubli (Hubballi) | ${siteConfig.name}`,
        metaDescription:
          "Professional balcony safety net installation in Hubli (Hubballi) for apartments, hostels & independent homes. Transparent UV mesh & clean fixing.",
        introParagraphs: [
          "Balcony safety nets are a practical, quick-to-install solution for Hubli apartments, hostels in Vidyanagar, and rented flats across Keshwapur, Akshay Colony, and Navanagar.",
          "Our technicians tension the mesh evenly across slab and parapet anchors so there is minimal sag while maintaining open ventilation.",
        ],
        applications: [
          "Main & utility balconies in apartments",
          "Cat & dog balcony enclosures",
          "Pigeon & bird exclusion on drying balconies",
          "Reversible setups for rented residences",
        ],
        materialRecommendation:
          "UV-stabilized knotless or knotted HDPE/nylon netting with stainless steel anchors.",
      },
      {
        serviceSlug: "pigeon-safety-nets",
        serviceName: "Pigeon Safety Nets",
        headline: "Pigeon Safety Nets in Hubballi (Hubli)",
        seoTitle: `Pigeon Safety Nets in Hubli (Hubballi) | ${siteConfig.name}`,
        metaDescription:
          "Pigeon safety nets and anti-bird netting across Vidyanagar, Keshwapur, Gokul Road & Hubballi (Hubli). Humane protection for balconies & ducts.",
        introParagraphs: [
          "Pigeon roosting and droppings on balconies, AC compressors, and utility shafts are among the top maintenance complaints in Hubballi apartments and commercial complexes.",
          "We fit subtle transparent nylon and HDPE pigeon safety nets along with SS 304 bird spikes on ledges across old and new Hubli neighbourhoods.",
        ],
        applications: [
          "Residential balconies & utility rooms",
          "Open ventilation ducts and shaft tops",
          "AC outdoor ledges & window chajjas",
          "Commercial building overhangs in CBT & Station Road",
        ],
        materialRecommendation:
          "Fine UV-treated nylon monofilament or Virgin HDPE pigeon netting with stainless steel wall hooks.",
      },
    ],
    faqs: [
      {
        q: "What is the cost of balcony safety nets in Hubli (Hubballi)?",
        a: "Cost depends on total square footage, chosen net grade (UV-stabilized HDPE or nylon), balcony layout, mounting structure, and accessibility. We provide an itemised quote after on-site measurement in Hubballi.",
      },
      {
        q: "Are invisible grills suitable for apartments on Gokul Road and Keshwapur?",
        a: "Yes. Because SS 316 invisible grills use slim cables inside compact aluminium tracks, they preserve exterior building aesthetics and pass most Hubballi apartment association rules.",
      },
      {
        q: "How do pigeon safety nets work in apartment utility areas?",
        a: "Transparent UV-treated netting is tensioned neatly across the balcony or duct opening with stainless steel hooks so pigeons cannot enter or nest while light and airflow remain unobstructed.",
      },
      {
        q: "Do you serve Tarihal Industrial Area and commercial warehouses in Hubli?",
        a: "Yes. We provide warehouse bird protection nets, industrial safety nets, and commercial facade netting for units across Tarihal, Gokul Road, and Gabbur.",
      },
      {
        q: "Can safety nets be installed on already occupied balconies without mess?",
        a: "Yes. Most occupied residential flats are measured and fitted cleanly within a single visit with post-installation dust cleanup.",
      },
      {
        q: "How long does installation take in Hubballi?",
        a: "Standard apartment balconies typically take a few hours; multi-balcony villas or industrial bays are scheduled with an upfront time estimate.",
      },
      {
        q: "Do you cover surrounding towns like Dharwad, Gadag, Haveri & Kundgol?",
        a: "Yes. We cover twin-city Hubballi–Dharwad plus nearby towns including Kundgol, Kalghatgi, Navalgund, Annigeri, Gadag, Shiggaon, and Haveri upon enquiry.",
      },
      {
        q: "What is the difference between invisible grills and safety nets?",
        a: "Invisible grills use rigid tensioned stainless steel wires for an architectural look; safety nets use flexible UV-stabilized mesh ideal for birds, pets, shafts, and reversible rental needs.",
      },
    ],
  },
  {
    slug: "dharwad",
    name: "Dharwad",
    altSpellings: [],
    displayName: "Dharwad",
    district: "Dharwad",
    regionLabel: "Hubballi–Dharwad Educational & Residential Belt",
    pinCodes: ["580001", "580002", "580007", "580008"],
    seoTitle: `Safety Nets & Invisible Grills in Dharwad | ${siteConfig.name}`,
    metaDescription:
      "Balcony safety nets, hostel & institutional safety nets, invisible grills and pigeon protection in Dharwad (Saptapur, Malmaddi, Vidyagiri, Sattur). Request a quote.",
    h1: "Safety Nets & Invisible Grills in Dharwad",
    heroSubtitle:
      "Tailored safety nets, SS 316 invisible grills, monkey protection, mosquito mesh and pigeon control for residential properties, student hostels, apartments, hospitals and academic institutions across Dharwad.",
    kannadaNote:
      "Trusted solutions for ಧಾರವಾಡ ಸೇಫ್ಟಿ ನೆಟ್ಸ್ (Dharwad Safety Nets), ಬಾಲ್ಕನಿ ಸೇಫ್ಟಿ ನೆಟ್, ಪಾರಿವಾಳ ತಡೆ ನೆಟ್ & ಇನ್ವಿಸಿಬಲ್ ಗ್ರಿಲ್ಸ್.",
    introParagraphs: [
      "Known across Karnataka for its universities, medical campuses, and green residential localities, Dharwad presents distinct property safety requirements compared with purely industrial towns. From independent bungalows in Saptapur and Saraswatpur to multi-storey apartments in Malmaddi and Kalyan Nagar, student hostels in Vidyagiri and University Road, and medical complexes around Sattur, buildings here need tailored protection.",
      "Because Dharwad combines lush tree cover with intense monsoon rains and active birds and monkeys, Hiranya Enterprises focuses on rust-resistant SS 316 invisible grills, heavy-duty UV-stabilized monkey and pigeon protection nets, staircase and corridor safety nets for student accommodations, and pleated mosquito mesh for lake-adjacent layouts like Kelageri.",
      "Every residential home, hostel block, hospital wing, or commercial complex in Dharwad receives an on-site measurement and clear quotation matched to its exact mounting structure and usage requirements.",
    ],
    propertyHighlights: [
      "Residential homes & apartments across Saptapur, Malmaddi, Kalyan Nagar & Saraswatpur",
      "Student hostels, PG blocks & colleges in Vidyagiri, University Road & Rajatgiri",
      "Hospital wings, medical quarters & twin-city apartments in Sattur & Navalur",
      "Lake-adjacent villas & green-belt layouts in Kelageri, Haliyal Road & Mummigatti",
    ],
    featuredServiceSlugs: [
      "balcony-safety-nets",
      "invisible-grills",
      "apartment-safety-nets",
      "staircase-safety-nets",
      "monkey-protection-nets",
      "pigeon-safety-nets",
      "window-invisible-grills",
      "commercial-building-safety-nets",
      "mosquito-mesh-installation",
    ],
    allCandidateLocalities: [
      "Saptapur",
      "Malmaddi",
      "Vidyagiri",
      "Gandhinagar",
      "Kelageri",
      "Kalyan Nagar",
      "Saraswatpur",
      "Jubilee Circle",
      "Court Circle",
      "Rajatgiri",
      "Tejaswi Nagar",
      "Narayanpur",
      "Yalakki Shettar Colony",
      "Haliyal Road",
      "Navalur",
      "Sattur",
      "Narendra",
      "Garag",
      "Mummigatti",
      "University Road",
    ],
    nearbyTowns: [
      { name: "Hubballi", linkSlug: "hubballi" },
      { name: "Kalghatgi" },
      { name: "Alnavar" },
      { name: "Navalgund" },
      { name: "Kundgol" },
      { name: "Annigeri" },
      { name: "Hebsur" },
      { name: "Kusugal" },
    ],
    cityServices: [
      {
        serviceSlug: "safety-nets",
        serviceName: "Safety Nets",
        headline: "Safety Nets Installation in Dharwad",
        seoTitle: `Safety Nets in Dharwad | ${siteConfig.name}`,
        metaDescription:
          "Balcony, hostel, staircase, monkey & pigeon safety nets in Dharwad (Saptapur, Vidyagiri, Malmaddi, Sattur). Book a site measurement.",
        introParagraphs: [
          "Hiranya Enterprises supplies UV-stabilized HDPE and nylon safety nets across Dharwad for family homes, student accommodations, hospital corridors, and multi-storey apartment balconies.",
          "Our installations address both pigeon/monkey activity in leafy areas like Saptapur and University Road and corridor/stairwell safety in Vidyagiri hostels.",
        ],
        applications: [
          "Student hostel balconies, corridors & stairwells",
          "Hospital & institutional duct and atrium nets",
          "Monkey & bird protection in tree-lined localities",
          "Apartment & independent house balconies",
        ],
        materialRecommendation:
          "UV-stabilized Virgin HDPE or Nylon twine with heavy-duty stainless steel hooks for humid monsoon durability.",
      },
      {
        serviceSlug: "invisible-grills",
        serviceName: "Invisible Grills",
        headline: "Invisible Grills in Dharwad",
        seoTitle: `Invisible Grills in Dharwad | ${siteConfig.name}`,
        metaDescription:
          "SS 316 invisible grills for balconies & windows in Dharwad. Monsoon-resistant stainless steel cables for apartments, villas & institutions.",
        introParagraphs: [
          "Dharwad's heavy monsoon season quickly corrodes ordinary iron window grills. Marine-grade SS 316 stainless steel invisible grills offer clean visibility and strong corrosion resistance for balconies and tall windows.",
          "We customize horizontal or vertical cable layouts across Malmaddi, Kalyan Nagar, Saptapur, and Sattur.",
        ],
        applications: [
          "Modern apartment balconies & French windows",
          "Independent house upper-floor windows",
          "Vertical cable setups where foothold climbing must be avoided",
          "Hospital & staff-quarter window security",
        ],
        materialRecommendation:
          "SS 316 marine-grade nylon-coated steel cable with powder-coated aluminium channels.",
      },
      {
        serviceSlug: "balcony-safety-nets",
        serviceName: "Balcony Safety Nets",
        headline: "Balcony Safety Nets in Dharwad",
        seoTitle: `Balcony Safety Nets in Dharwad | ${siteConfig.name}`,
        metaDescription:
          "Custom balcony safety nets in Dharwad for flats, hostels & family homes. Clean tensioned fitting across Saptapur, Malmaddi & Kalyan Nagar.",
        introParagraphs: [
          "Balcony safety nets keep Dharwad balconies safe for pets, children, and everyday drying without cutting off garden views or cool evening airflow.",
          "Ideal for rented flats, PG accommodations, and residential societies across Malmaddi, Vidyagiri, Sattur, and Yalakki Shettar Colony.",
        ],
        applications: [
          "Apartment and PG balcony enclosures",
          "Pet and bird protection",
          "Utility and washing-machine balcony shields",
          "Monsoon-ready exterior netting",
        ],
        materialRecommendation:
          "UV-treated HDPE or fine nylon netting with corrosion-free SS anchors.",
      },
      {
        serviceSlug: "pigeon-safety-nets",
        serviceName: "Pigeon Safety Nets",
        headline: "Pigeon Safety Nets in Dharwad",
        seoTitle: `Pigeon Safety Nets in Dharwad | ${siteConfig.name}`,
        metaDescription:
          "Pigeon & anti-bird nets in Dharwad for balconies, AC units, hostel ducts & educational buildings. Request a free quotation.",
        introParagraphs: [
          "Educational institutions, clinics, and multi-storey flats in Dharwad often deal with pigeons roosting in open ducts, AC ledges, and covered balconies.",
          "We install transparent pigeon safety nets and stainless steel bird spikes around Jubilee Circle, Court Circle, Vidyagiri, and Sattur.",
        ],
        applications: [
          "Apartment utility shafts & AC bays",
          "Hostel & campus ledges and courtyards",
          "Hospital exterior ducts and windows",
          "Commercial complex facades",
        ],
        materialRecommendation:
          "Transparent UV-stabilized nylon or fine HDPE netting paired with SS 304 bird spikes on ledges.",
      },
    ],
    faqs: [
      {
        q: "Do you install safety nets for student hostels and colleges in Dharwad?",
        a: "Yes. We provide staircase safety nets, corridor nets, window invisible grills, and pigeon control netting for hostels, PGs, and educational campuses in Vidyagiri, University Road, and Sattur.",
      },
      {
        q: "How do SS 316 invisible grills hold up in Dharwad's monsoon weather?",
        a: "Marine-grade SS 316 cables with protective nylon coating and stainless steel fasteners resist monsoon humidity far better than mild-steel grills.",
      },
      {
        q: "Can you install monkey protection nets in Saptapur, Saraswatpur & University Road?",
        a: "Yes. For neighbourhoods near green tree cover where monkeys visit terraces or balconies, we use heavy-duty braided HDPE nets with closely spaced anchors.",
      },
      {
        q: "What is the cost of balcony safety nets in Dharwad?",
        a: "Quotes depend on opening dimensions, material grade, wall mounting surface, and floor access. We inspect your Dharwad property and provide an itemised quote.",
      },
      {
        q: "Do you also cover hospitals and commercial spaces in Sattur and Court Circle?",
        a: "Yes. Our team handles hospital ducts, commercial facades, bird spikes, and office safety barriers across Dharwad and Sattur.",
      },
      {
        q: "Do you provide mosquito mesh near Kelageri and Haliyal Road?",
        a: "Yes. We custom-measure and fit sliding, pleated, and fixed mosquito mesh systems for windows and balcony doors.",
      },
    ],
  },
  {
    slug: "ballari",
    name: "Ballari",
    altSpellings: ["Bellary"],
    displayName: "Ballari (Bellary)",
    district: "Ballari",
    regionLabel: "Ballari & Kalyana-Karnataka Industrial-Residential Hub",
    pinCodes: ["583101", "583102", "583103", "583104"],
    seoTitle: `Balcony Safety Nets & Invisible Grills in Ballari | ${siteConfig.name}`,
    metaDescription:
      "Install balcony safety nets, SS 316 invisible grills, pigeon nets & industrial warehouse bird nets in Ballari (Bellary) and Sandur. Request an on-site quote.",
    h1: "Balcony Safety Nets & Invisible Grills in Ballari (Bellary)",
    heroSubtitle:
      "Heat-tested safety nets, SS 316 invisible grills, pigeon protection and industrial warehouse bird nets across Gandhi Nagar, Cowl Bazaar, Patel Nagar, Cantonment, Parvathi Nagar, Industrial Estate and nearby Ballari towns.",
    kannadaNote:
      "Serving residents and industries searching for ಬಳ್ಳಾರಿ ಇನ್ವಿಸಿಬಲ್ ಗ್ರಿಲ್ಸ್ (Ballari Invisible Grills), ಸೇಫ್ಟಿ ನೆಟ್ಸ್, ಬಾಲ್ಕನಿ ಸೇಫ್ಟಿ ನೆಟ್ & ಪಾರಿವಾಳ ತಡೆ ನೆಟ್.",
    introParagraphs: [
      "Ballari (historically and widely searched as Bellary) is a major commercial, residential, educational, and industrial centre in Kalyana-Karnataka. High summer temperatures, dusty winds, and active urban pigeon populations create demanding conditions for balconies, window frames, godowns, and commercial buildings across Gandhi Nagar, Cowl Bazaar, Patel Nagar, Cantonment, and Infantry Road.",
      "Hiranya Enterprises supplies UV-stabilized HDPE and nylon safety nets alongside marine-grade SS 316 stainless steel invisible grills engineered to stay taut and corrosion-resistant through intense sun and seasonal rain. For residences in Parvathi Nagar, Vidya Nagar, and Talur Road, we custom-fit child-friendly balcony enclosures, pigeon nets, and pleated mosquito mesh.",
      "In addition to apartments and independent houses, we serve Ballari's APMC Market Area, Industrial Estate, and the Toranagallu–Sandur industrial belt with wide-span warehouse bird protection nets and commercial building safety netting.",
    ],
    propertyHighlights: [
      "Apartments & modern family homes in Gandhi Nagar, Parvathi Nagar, Patel Nagar & Talur Road",
      "Bungalows & residential quarters in Cantonment, Infantry Road & Radio Park",
      "Commercial buildings & dense flats in Cowl Bazaar, Brucepet, Royal Circle & Car Street",
      "Warehouses, APMC godowns & industrial bays in Industrial Estate, Bandimot & Toranagallu",
    ],
    featuredServiceSlugs: [
      "balcony-safety-nets",
      "invisible-grills",
      "pigeon-safety-nets",
      "warehouse-bird-protection-nets",
      "commercial-building-safety-nets",
      "children-safety-nets",
      "industrial-safety-nets",
      "bird-spikes-installation",
      "mosquito-mesh-installation",
    ],
    allCandidateLocalities: [
      "Gandhi Nagar",
      "Cowl Bazaar",
      "Brucepet",
      "Patel Nagar",
      "Cantonment",
      "Parvathi Nagar",
      "Satyanarayanapet",
      "Royal Circle",
      "Moka Road",
      "Kappagal Road",
      "Infantry Road",
      "Ananthapur Road",
      "Car Street",
      "Millerpet",
      "Bandimot",
      "Radio Park",
      "Devinagar",
      "APMC Market Area",
      "Industrial Estate",
      "Basaveshwara Nagar",
      "Vidya Nagar",
      "Raghavendra Colony",
      "Shastri Nagar",
      "Siddartha Nagar",
      "Talur Road",
      "Havambhavi",
      "Sanganakal Road",
    ],
    nearbyTowns: [
      { name: "Sandur", linkSlug: "sandur" },
      { name: "Toranagallu" },
      { name: "Donimalai" },
      { name: "Siruguppa" },
      { name: "Kurugodu" },
      { name: "Kampli" },
      { name: "Kudithini" },
      { name: "Tekkalakote" },
      { name: "Moka" },
      { name: "Daroji" },
      { name: "Sanganakal" },
      { name: "Hagari" },
      { name: "Halakundi" },
      { name: "Kolagallu" },
      { name: "Kappagallu" },
      { name: "Yeshwantnagar" },
      { name: "Taranagar" },
      { name: "Vaddatti" },
      { name: "Belagal" },
    ],
    cityServices: [
      {
        serviceSlug: "safety-nets",
        serviceName: "Safety Nets",
        headline: "Safety Nets Installation in Ballari (Bellary)",
        seoTitle: `Safety Nets in Ballari (Bellary) | ${siteConfig.name}`,
        metaDescription:
          "Balcony safety nets, pigeon nets, industrial safety nets & warehouse bird nets in Ballari (Bellary). Serving Gandhi Nagar, Cowl Bazaar, Industrial Estate & Sandur.",
        introParagraphs: [
          "From family apartments in Gandhi Nagar and Parvathi Nagar to industrial sheds in Ballari Industrial Estate and APMC Market Area, Hiranya Enterprises installs UV-stabilized safety nets built for Ballari's intense sunlight.",
          "Each job begins with a site measurement and material review so hooks, anchors, and mesh thickness match your property's wind and usage profile.",
        ],
        applications: [
          "Apartment balcony & terrace protection",
          "Industrial & warehouse bird exclusion nets",
          "Commercial building shafts & parking shading/debris nets",
          "Child & pet balcony enclosures",
        ],
        materialRecommendation:
          "UV-stabilized Virgin HDPE netting rated for strong summer UV exposure, fitted with stainless steel J-hooks.",
      },
      {
        serviceSlug: "invisible-grills",
        serviceName: "Invisible Grills",
        headline: "Invisible Grills in Ballari (Bellary)",
        seoTitle: `Invisible Grills in Ballari (Bellary) | ${siteConfig.name}`,
        metaDescription:
          "SS 316 stainless steel invisible grills in Ballari (Bellary) for apartments, balconies & windows across Gandhi Nagar, Patel Nagar & Cantonment.",
        introParagraphs: [
          "Homeowners across Gandhi Nagar, Cantonment, Patel Nagar, and Talur Road in Ballari (Bellary) choose stainless steel invisible grills to keep breezes flowing through balconies without heavy prison-like bars.",
          "Our SS 316 cables with protective nylon jacket resist dust corrosion and hold crisp tension across tall windows and wide balconies.",
        ],
        applications: [
          "Apartment front & living-room balconies",
          "Bungalow verandas & large French windows",
          "High-rise child & pet safety barriers",
          "Vertical or horizontal architectural grill lines",
        ],
        materialRecommendation:
          "SS 316 marine-grade steel wires in powder-coated aluminium channels with stainless anchors.",
      },
      {
        serviceSlug: "pigeon-safety-nets",
        serviceName: "Pigeon Safety Nets",
        headline: "Pigeon Safety Nets in Ballari (Bellary)",
        seoTitle: `Pigeon Safety Nets in Ballari (Bellary) | ${siteConfig.name}`,
        metaDescription:
          "Pigeon nets, anti-bird nets & bird spikes in Ballari (Bellary) for Cowl Bazaar, Gandhi Nagar, APMC godowns & residential balconies.",
        introParagraphs: [
          "Dense residential buildings in Cowl Bazaar, Brucepet, and Satyanarayanapet as well as grain and APMC storage sheds face persistent pigeon nesting and droppings.",
          "We fit UV-resistant transparent pigeon nets, heavy-duty godown bird nets, and stainless steel bird spikes on ledges and AC units.",
        ],
        applications: [
          "Apartment utility & wash-area balconies",
          "AC outdoor unit bays & window chajjas",
          "APMC godowns & commercial warehouse ceilings",
          "Institutional & commercial parapets",
        ],
        materialRecommendation:
          "UV-treated HDPE or nylon bird mesh with stainless steel anchors and polycarbonate-base SS 304 bird spikes.",
      },
      {
        serviceSlug: "balcony-safety-nets",
        serviceName: "Balcony Safety Nets",
        headline: "Balcony Safety Nets in Ballari (Bellary)",
        seoTitle: `Balcony Safety Nets in Ballari (Bellary) | ${siteConfig.name}`,
        metaDescription:
          "Custom-measured balcony safety nets in Ballari (Bellary) for flats and independent houses. UV-stabilized mesh with transparent aesthetics.",
        introParagraphs: [
          "Balcony safety nets provide reliable protection for families with children or pets across Ballari apartments and duplex houses without darkening rooms or blocking evening air.",
          "We serve all Ballari wards and nearby towns including Sandur, Toranagallu, Siruguppa, and Kurugodu.",
        ],
        applications: [
          "Main & bedroom balcony safety enclosures",
          "Cat & dog balcony protection",
          "Pigeon & bird exclusion",
          "Clean removable fixing for rented homes",
        ],
        materialRecommendation:
          "UV-stabilized knotless or knotted HDPE/nylon netting with stainless steel wall anchors.",
      },
    ],
    faqs: [
      {
        q: "Do your safety nets withstand Ballari (Bellary) summer heat without becoming brittle?",
        a: "We use UV-stabilized Virgin HDPE and nylon materials specifically treated to resist sun degradation in hot regions like Ballari.",
      },
      {
        q: "Do you install warehouse bird protection nets in Ballari Industrial Estate and APMC Market?",
        a: "Yes. We inspect godowns, APMC sheds, and industrial bays to fit wide-span bird exclusion nets and commercial safety netting.",
      },
      {
        q: "Do you serve nearby towns such as Sandur, Toranagallu, Siruguppa & Kurugodu?",
        a: "Yes. Alongside Ballari city localities, we serve Sandur, Toranagallu, Donimalai, Siruguppa, Kurugodu, Kampli, Kudithini, and surrounding villages.",
      },
      {
        q: "Are invisible grills suitable for apartments in Gandhi Nagar & Parvathi Nagar?",
        a: "Yes. SS 316 invisible grills maintain exterior aesthetics while adding a rigid tensioned barrier on open balconies and tall windows.",
      },
      {
        q: "What determines the price of safety nets or invisible grills in Ballari?",
        a: "Costs depend on square footage, material grade (SS 316 vs SS 304 or HDPE vs nylon), anchor surface type, floor accessibility, and customization.",
      },
      {
        q: "How can I request a site inspection in Ballari?",
        a: `Call or WhatsApp ${siteConfig.phoneDisplay} with your locality name in Ballari (such as Gandhi Nagar, Cowl Bazaar, or Cantonment) to arrange measurement.`,
      },
    ],
  },
  {
    slug: "koppal",
    name: "Koppal",
    altSpellings: [],
    displayName: "Koppal",
    district: "Koppal",
    regionLabel: "Koppal District Headquarters",
    pinCodes: ["583231"],
    seoTitle: `Safety Nets & Invisible Grills in Koppal | ${siteConfig.name}`,
    metaDescription:
      "Apartment safety nets, balcony invisible grills, pigeon protection & mosquito mesh in Koppal (583231) and Munirabad. Request an on-site quotation.",
    h1: "Safety Nets & Invisible Grills in Koppal",
    heroSubtitle:
      "Customized safety nets, SS 316 invisible grills, pigeon protection and window mesh for apartments, independent houses and commercial buildings across Koppal & Munirabad.",
    kannadaNote:
      "Serving homes and apartments searching for ಕೊಪ್ಪಳ ಸೇಫ್ಟಿ ನೆಟ್ಸ್ (Koppal Safety Nets), ಬಾಲ್ಕನಿ ನೆಟ್ & ಇನ್ವಿಸಿಬಲ್ ಗ್ರಿಲ್ಸ್.",
    introParagraphs: [
      "Koppal (PIN 583231), situated along the Hosapete–Hubballi highway corridor, has seen steady growth in multi-storey residential apartments, plotted layouts around Bhagyanagar, Jawahar Road, and Kinnal Road, plus nearby industrial townships toward Munirabad and Ginigera.",
      "Hiranya Enterprises delivers on-site measurement and installation of UV-stabilized balcony safety nets, children and pet safety enclosures, pigeon nets, bird spikes, and SS 316 invisible grills across Koppal without requiring homeowners to compromise on natural airflow or view.",
    ],
    propertyHighlights: [
      "New residential apartments & layouts around Bhagyanagar, Station Road & Kinnal Road",
      "Independent family houses & duplexes across Koppal town",
      "Township quarters and industrial-corridor homes near Munirabad & Ginigera",
    ],
    featuredServiceSlugs: [
      "balcony-safety-nets",
      "invisible-grills",
      "apartment-safety-nets",
      "pigeon-safety-nets",
      "children-safety-nets",
      "mosquito-mesh-installation",
    ],
    allCandidateLocalities: [
      "Bhagyanagar",
      "Station Road",
      "Jawahar Road",
      "Kinnal Road",
      "Hospital Road",
      "Ginigera",
      "Munirabad",
      "Kuvempu Nagar",
    ],
    nearbyTowns: [
      { name: "Hosapete", linkSlug: "hosapete" },
      { name: "Gangavathi", linkSlug: "gangavathi" },
      { name: "Munirabad" },
      { name: "Kuknur" },
      { name: "Yelburga" },
      { name: "Kushtagi" },
    ],
    cityServices: [
      {
        serviceSlug: "safety-nets",
        serviceName: "Safety Nets",
        headline: "Safety Nets Installation in Koppal",
        seoTitle: `Safety Nets in Koppal | ${siteConfig.name}`,
        metaDescription:
          "Balcony safety nets, apartment nets & pigeon protection nets in Koppal (583231) and Munirabad. Custom measurement & UV-stabilized mesh.",
        introParagraphs: [
          "Protect balconies, windows, staircases, and open terraces across Koppal and Munirabad with UV-stabilized HDPE and nylon safety nets.",
          "Ideal for families in apartments and independent homes seeking durable protection against pigeons and accidental falls.",
        ],
        applications: [
          "Apartment & house balcony safety enclosures",
          "Pigeon & bird exclusion on utility balconies",
          "Staircase & open shaft protection",
          "Mosquito mesh for windows and doors",
        ],
        materialRecommendation:
          "UV-stabilized Virgin HDPE or high-tenacity Nylon twine anchored with stainless steel fasteners.",
      },
      {
        serviceSlug: "invisible-grills",
        serviceName: "Invisible Grills",
        headline: "Invisible Grills in Koppal",
        seoTitle: `Invisible Grills in Koppal | ${siteConfig.name}`,
        metaDescription:
          "SS 316 invisible grills in Koppal for modern apartment balconies and windows. Clean tensioned cables without obstructing daylight.",
        introParagraphs: [
          "SS 316 stainless steel invisible grills give Koppal apartment owners and new villa builders a sleek, open-view safety barrier without heavy metal bars.",
          "Every span is measured accurately on site and installed with powder-coated aluminium tracks.",
        ],
        applications: [
          "Main residential balconies",
          "Living room & bedroom windows",
          "Duplex terraces",
        ],
        materialRecommendation:
          "Marine-grade SS 316 nylon-coated stainless steel wire in aluminium channels.",
      },
      {
        serviceSlug: "balcony-safety-nets",
        serviceName: "Balcony Safety Nets",
        headline: "Balcony Safety Nets in Koppal",
        seoTitle: `Balcony Safety Nets in Koppal | ${siteConfig.name}`,
        metaDescription:
          "Custom balcony safety nets in Koppal for children, pets and pigeon control. Request a site visit and transparent quotation.",
        introParagraphs: [
          "Custom-fitted balcony safety nets in Koppal keep children, pets, and laundry balconies secure while preventing bird nesting.",
        ],
        applications: [
          "Apartment balconies & utility corridors",
          "Cat & dog balcony enclosures",
          "Pigeon deterrence",
        ],
        materialRecommendation:
          "UV-stabilized transparent nylon or HDPE netting with SS J-hooks.",
      },
    ],
    faqs: [
      {
        q: "Do you provide apartment safety net installation in Koppal & Munirabad?",
        a: "Yes. Our team covers Koppal town, Bhagyanagar, Ginigera, and Munirabad for residential balconies, windows, and pigeon netting.",
      },
      {
        q: "How do I get a quote for invisible grills or safety nets in Koppal?",
        a: `Call or WhatsApp ${siteConfig.phoneDisplay} with your Koppal locality and requirement to schedule measurement and receive an itemised estimate.`,
      },
      {
        q: "Are your nets UV-resistant for Koppal's warm summers?",
        a: "Yes. We use UV-stabilized HDPE and nylon materials suited to strong sun exposure and outdoor weathering.",
      },
    ],
  },
  {
    slug: "gangavathi",
    name: "Gangavathi",
    altSpellings: ["Gangavati"],
    displayName: "Gangavathi",
    district: "Koppal",
    regionLabel: "Gangavathi Agricultural & Residential Hub",
    pinCodes: ["583227"],
    seoTitle: `Safety Nets & Bird Protection Nets in Gangavathi | ${siteConfig.name}`,
    metaDescription:
      "Balcony safety nets, bird protection nets, pigeon nets, rice mill warehouse nets & invisible grills in Gangavathi (583227). Book a site measurement.",
    h1: "Safety Nets & Bird Protection Nets in Gangavathi",
    heroSubtitle:
      "Reliable balcony safety nets, anti-bird protection nets, pigeon control, warehouse bird netting and invisible grills for homes, apartments and rice-mill godowns across Gangavathi.",
    kannadaNote:
      "Serving Gangavathi residents & businesses searching for ಗಂಗಾವತಿ ಸೇಫ್ಟಿ ನೆಟ್ಸ್, ಬಾಲ್ಕನಿ ನೆಟ್ & ಪಕ್ಷಿ ತಡೆ ನೆಟ್.",
    introParagraphs: [
      "Gangavathi (PIN 583227) is a thriving commercial and agricultural hub in Koppal district near Anegundi and Sanapur, featuring busy residential streets, growing apartment blocks, grain godowns, and rice-mill storage facilities.",
      "Because grain handling and open greenery attract heavy bird and pigeon populations, Hiranya Enterprises provides both residential balcony safety nets / SS 316 invisible grills and heavy-duty anti-bird protection nets for warehouses, drying yards, and commercial roofs in Gangavathi.",
    ],
    propertyHighlights: [
      "Residential apartments & family homes along CBS Gunj, Islampur & Virupapura side",
      "Rice mills, agricultural godowns & commercial warehouses needing bird exclusion",
      "Villas, farmhouses & hospitality properties along the Anegundi & Sanapur corridor",
    ],
    featuredServiceSlugs: [
      "balcony-safety-nets",
      "anti-bird-protection-nets",
      "pigeon-safety-nets",
      "warehouse-bird-protection-nets",
      "invisible-grills",
      "mosquito-mesh-installation",
    ],
    allCandidateLocalities: [
      "CBS Gunj",
      "Virupapura",
      "Islampur",
      "Julai Nagar",
      "Hirejantakal",
      "Anegundi Road",
      "Kanakagiri Road",
      "Karatagi Road",
    ],
    nearbyTowns: [
      { name: "Hosapete", linkSlug: "hosapete" },
      { name: "Koppal", linkSlug: "koppal" },
      { name: "Anegundi" },
      { name: "Sanapur" },
      { name: "Kampli" },
      { name: "Karatagi" },
      { name: "Sindhanur" },
    ],
    cityServices: [
      {
        serviceSlug: "safety-nets",
        serviceName: "Safety Nets",
        headline: "Safety Nets Installation in Gangavathi",
        seoTitle: `Safety Nets in Gangavathi | ${siteConfig.name}`,
        metaDescription:
          "Balcony safety nets, warehouse bird nets & pigeon protection in Gangavathi (583227). Custom measurement for homes & commercial facilities.",
        introParagraphs: [
          "Hiranya Enterprises installs custom safety nets and bird exclusion netting for apartments, family homes, and storage warehouses in Gangavathi.",
        ],
        applications: [
          "Balcony & window safety barriers",
          "Godown & warehouse bird netting",
          "Pigeon & monkey deterrence",
        ],
        materialRecommendation:
          "UV-stabilized Virgin HDPE netting with heavy perimeter rope and stainless steel fasteners.",
      },
      {
        serviceSlug: "bird-protection-nets",
        serviceName: "Bird Protection Nets",
        headline: "Bird Protection Nets in Gangavathi",
        seoTitle: `Bird Protection Nets in Gangavathi | ${siteConfig.name}`,
        metaDescription:
          "Humane anti-bird & warehouse bird protection nets in Gangavathi for grain godowns, balconies, AC units & commercial buildings.",
        introParagraphs: [
          "Protect balconies, rice-mill godowns, rooftops, and commercial buildings in Gangavathi from sparrows, pigeons, and roosting birds using durable UV-stabilized bird protection nets.",
        ],
        applications: [
          "Grain godowns & rice mill sheds",
          "Residential balconies & utility shafts",
          "Commercial complex facades",
        ],
        materialRecommendation:
          "UV-stabilized fine-mesh HDPE or knotted nylon netting designed for long outdoor life.",
      },
      {
        serviceSlug: "pigeon-safety-nets",
        serviceName: "Pigeon Safety Nets",
        headline: "Pigeon Safety Nets in Gangavathi",
        seoTitle: `Pigeon Safety Nets in Gangavathi | ${siteConfig.name}`,
        metaDescription:
          "Transparent pigeon safety nets & bird spikes in Gangavathi (583227) for homes, shops and apartments.",
        introParagraphs: [
          "Keep pigeons and droppings away from balconies, windows, and building ledges across Gangavathi with transparent UV-treated netting.",
        ],
        applications: [
          "Apartment balconies & window alcoves",
          "AC compressor bays & parapets",
          "Commercial building ledges",
        ],
        materialRecommendation:
          "UV-treated transparent nylon or HDPE mesh with SS wall anchors.",
      },
    ],
    faqs: [
      {
        q: "Do you install bird protection nets for rice mills and godowns in Gangavathi?",
        a: "Yes. We provide wide-span UV-stabilized warehouse and godown bird protection nets alongside residential balcony installations in Gangavathi.",
      },
      {
        q: "Do you also serve nearby Anegundi, Sanapur & Kampli?",
        a: "Yes. We schedule visits across Gangavathi, Anegundi, Sanapur, Karatagi, and Kampli based on project requirements.",
      },
      {
        q: "How are prices calculated in Gangavathi?",
        a: "Pricing depends on square footage, mesh strength, roof/wall height, mounting hardware, and travel distance. Request an inspection for an accurate quote.",
      },
    ],
  },
  {
    slug: "sandur",
    name: "Sandur",
    altSpellings: ["Sanduru"],
    displayName: "Sandur",
    district: "Ballari",
    regionLabel: "Sandur – Toranagallu – Donimalai Township & Industrial Belt",
    pinCodes: ["583119"],
    seoTitle: `Safety Nets & Invisible Grills in Sandur | ${siteConfig.name}`,
    metaDescription:
      "Balcony safety nets, SS 316 invisible grills, monkey protection nets & pigeon nets in Sandur (583119), Toranagallu & Donimalai. Book an inspection.",
    h1: "Safety Nets & Invisible Grills in Sandur",
    heroSubtitle:
      "Custom balcony safety nets, SS 316 invisible grills, monkey protection and pigeon netting for residential colonies, townships and homes across Sandur, Toranagallu & Donimalai.",
    kannadaNote:
      "Serving Sandur & Toranagallu townships searching for ಸಂಡೂರು ಸೇಫ್ಟಿ ನೆಟ್ಸ್ (Sandur Safety Nets), ಮಂಕಿ ನೆಟ್ & ಇನ್ವಿಸಿಬಲ್ ಗ್ರಿಲ್ಸ್.",
    introParagraphs: [
      "Surrounded by green hills in Ballari district and closely linked with the Donimalai and Toranagallu industrial-township belt, Sandur (PIN 583119) combines residential townships, independent family houses, staff quarters, and commercial buildings.",
      "Homes near hill slopes frequently experience monkey visits alongside dusty gusts and pigeon roosting. Hiranya Enterprises provides heavy-duty monkey protection nets, UV-stabilized balcony safety nets, corrosion-resistant SS 316 invisible grills, and pleated mosquito mesh across Sandur, Donimalai, and Toranagallu.",
    ],
    propertyHighlights: [
      "Township quarters & staff apartments across Sandur, Donimalai & Toranagallu",
      "Hillside independent homes needing monkey & bird protection",
      "Commercial buildings & residential balconies across Sandur town",
    ],
    featuredServiceSlugs: [
      "balcony-safety-nets",
      "invisible-grills",
      "monkey-protection-nets",
      "pigeon-safety-nets",
      "mosquito-mesh-installation",
      "commercial-building-safety-nets",
    ],
    allCandidateLocalities: [
      "Sandur Town",
      "Donimalai Township",
      "Toranagallu",
      "Yeshwantnagar",
      "Taranagar",
      "Kudithini Road",
    ],
    nearbyTowns: [
      { name: "Ballari", linkSlug: "ballari" },
      { name: "Hosapete", linkSlug: "hosapete" },
      { name: "Toranagallu" },
      { name: "Donimalai" },
      { name: "Kudligi" },
      { name: "Yeshwantnagar" },
      { name: "Taranagar" },
    ],
    cityServices: [
      {
        serviceSlug: "safety-nets",
        serviceName: "Safety Nets",
        headline: "Safety Nets Installation in Sandur",
        seoTitle: `Safety Nets in Sandur, Toranagallu & Donimalai | ${siteConfig.name}`,
        metaDescription:
          "Monkey protection nets, balcony safety nets & pigeon nets in Sandur (583119), Donimalai and Toranagallu. Custom site measurement.",
        introParagraphs: [
          "Hiranya Enterprises installs heavy-duty monkey protection nets, balcony safety nets, and pigeon netting across Sandur, Donimalai, and Toranagallu residential townships.",
        ],
        applications: [
          "Township apartment balconies & staircases",
          "Hillside terrace & veranda monkey protection",
          "Pigeon & dust-tolerant utility enclosures",
        ],
        materialRecommendation:
          "Heavy-duty UV-stabilized HDPE netting with close-spaced stainless steel wall anchors.",
      },
      {
        serviceSlug: "invisible-grills",
        serviceName: "Invisible Grills",
        headline: "Invisible Grills in Sandur",
        seoTitle: `Invisible Grills in Sandur & Toranagallu | ${siteConfig.name}`,
        metaDescription:
          "SS 316 invisible grills in Sandur, Donimalai and Toranagallu for township flats and modern family homes.",
        introParagraphs: [
          "Marine-grade SS 316 nylon-coated invisible grills resist mineral dust and seasonal rains while keeping township and independent house balconies open and bright.",
        ],
        applications: [
          "Township flat balconies & large windows",
          "Independent house verandas",
          "Child & pet protective barriers",
        ],
        materialRecommendation:
          "SS 316 stainless steel wires in powder-coated aluminium channels.",
      },
      {
        serviceSlug: "pigeon-safety-nets",
        serviceName: "Pigeon Safety Nets",
        headline: "Pigeon Safety Nets in Sandur",
        seoTitle: `Pigeon Safety Nets in Sandur & Donimalai | ${siteConfig.name}`,
        metaDescription:
          "Pigeon safety nets & bird spikes in Sandur, Donimalai and Toranagallu for balconies, AC bays and residential quarters.",
        introParagraphs: [
          "Stop pigeons from roosting on apartment utility balconies, AC ledges, and quarters across Sandur and Toranagallu with clean transparent netting.",
        ],
        applications: [
          "Residential balconies & ducts",
          "AC compressor bays & sunshades",
          "Township common corridors",
        ],
        materialRecommendation:
          "UV-treated transparent nylon or HDPE pigeon netting with SS anchors.",
      },
    ],
    faqs: [
      {
        q: "Do you cover Donimalai Township and Toranagallu near Sandur?",
        a: "Yes. We schedule inspections and installations across Sandur town, Donimalai, Toranagallu, Taranagar, and Yeshwantnagar.",
      },
      {
        q: "Can you install monkey protection nets for homes near Sandur hills?",
        a: "Yes. We use reinforced heavy-duty HDPE netting and sturdy anchor spacing suitable for monkey deterrence on open terraces and balconies.",
      },
      {
        q: "Are your invisible grills rust-resistant in dusty and rainy conditions?",
        a: "Yes. Nylon-coated SS 316 stainless steel cables resist surface dust corrosion and monsoon rusting better than mild steel.",
      },
    ],
  },
];

export const primaryLocationBySlug = new Map(
  primaryLocations.map((l) => [l.slug, l])
);

export function getPrimaryLocation(slug: string): PrimaryLocation | undefined {
  return primaryLocationBySlug.get(slug);
}

export function getCityService(
  citySlug: string,
  subSlug: string
): CityServiceConfig | undefined {
  const city = getPrimaryLocation(citySlug);
  return city?.cityServices.find((s) => s.serviceSlug === subSlug);
}

export function resolveLocationSub(
  citySlug: string,
  subSlug: string
):
  | { kind: "city-service"; city: PrimaryLocation; cityService: CityServiceConfig }
  | { kind: "locality"; city: PrimaryLocation; locality: LocalityProfile }
  | null {
  const city = getPrimaryLocation(citySlug);
  if (!city) return null;

  const cityService = city.cityServices.find((s) => s.serviceSlug === subSlug);
  if (cityService) return { kind: "city-service", city, cityService };

  const locality = getCuratedLocality(citySlug, subSlug);
  if (locality) return { kind: "locality", city, locality };

  return null;
}

export function allLocationSubParams(): { city: string; sub: string }[] {
  const out: { city: string; sub: string }[] = [];
  for (const city of primaryLocations) {
    for (const cs of city.cityServices) {
      out.push({ city: city.slug, sub: cs.serviceSlug });
    }
    for (const loc of curatedLocalitiesForCity(city.slug)) {
      out.push({ city: city.slug, sub: loc.slug });
    }
  }
  return out;
}

export { curatedLocalitiesForCity };

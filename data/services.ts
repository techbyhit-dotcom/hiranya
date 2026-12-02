import { slugify } from "@/lib/slugify";

export interface Service {
  slug: string;
  name: string;
  /** lowercase keyword phrase used inside generated content, e.g. "invisible grills" */
  keyword: string;
  categorySlug: string;
  imageGroup: string;
  shortDescription: string;
  featured: boolean;
  /** lower = stronger SEO priority */
  priority: number;
  indexable: boolean;
  /** whether this service expands into the Bengaluru/Mysuru programmatic matrix */
  legacyMatrix: boolean;
}

interface RawService {
  name: string;
  keyword?: string;
  category: string;
  imageGroup: string;
  short: string;
  featured?: boolean;
  priority?: number;
  indexable?: boolean;
  legacyMatrix?: boolean;
}

const raw: RawService[] = [
  // ---------------- Invisible Grills (TOP PRIORITY) ----------------
  {
    name: "Invisible Grills",
    category: "invisible-grills",
    imageGroup: "invisible-grills",
    short:
      "Premium stainless steel invisible grills that protect balconies and windows without blocking your view.",
    featured: true,
    priority: 1,
  },
  {
    name: "Balcony Invisible Grills",
    category: "invisible-grills",
    imageGroup: "invisible-grills",
    short:
      "Near-invisible balcony grills with high-tension steel cables for uninterrupted views and complete safety.",
    featured: true,
    priority: 1,
  },
  {
    name: "Window Invisible Grills",
    category: "invisible-grills",
    imageGroup: "invisible-grills-window",
    short:
      "Slim, transparent window invisible grills that keep children and pets safe while letting in light and air.",
    featured: true,
    priority: 1,
  },
  {
    name: "Invisible Grills for Apartments",
    keyword: "invisible grills for apartments",
    category: "invisible-grills",
    imageGroup: "invisible-grills",
    short:
      "Builder-approved invisible grills for apartments and high-rise flats with a clean, modern finish.",
    featured: true,
    priority: 1,
  },
  {
    name: "Invisible Grills for Villas",
    keyword: "invisible grills for villas",
    category: "invisible-grills",
    imageGroup: "invisible-grills",
    short:
      "Elegant invisible grills for villas and independent houses that preserve premium architecture.",
    priority: 2,
  },
  {
    name: "Invisible Grills for Child Safety",
    keyword: "invisible grills for child safety",
    category: "invisible-grills",
    imageGroup: "invisible-grills",
    short:
      "Child-safe invisible grills with tight wire spacing to protect kids on balconies and windows.",
    featured: true,
    priority: 1,
  },
  {
    name: "Invisible Grills for Pets",
    keyword: "invisible grills for pets",
    category: "invisible-grills",
    imageGroup: "invisible-grills",
    short:
      "Pet-friendly invisible grills that keep cats and dogs safe without spoiling your balcony view.",
    priority: 2,
  },
  {
    name: "Invisible Grill Installation",
    category: "invisible-grills",
    imageGroup: "invisible-grills",
    short:
      "Professional invisible grill installation by certified technicians with precise measurement and clean fixing.",
    featured: true,
    priority: 1,
  },
  {
    name: "Invisible Grill Price",
    category: "invisible-grills",
    imageGroup: "invisible-grills",
    short:
      "Transparent invisible grill pricing based on area, material and height. Get a free site inspection and quote.",
    priority: 1,
  },
  {
    name: "Invisible Grill Repair",
    category: "invisible-grills",
    imageGroup: "invisible-grills-window",
    short:
      "Fast invisible grill repair and re-tensioning service to restore safety and finish.",
    priority: 2,
  },
  {
    name: "Invisible Grill Maintenance",
    category: "invisible-grills",
    imageGroup: "invisible-grills-window",
    short:
      "Periodic invisible grill maintenance, cleaning and tension checks to maximise lifespan.",
    priority: 2,
  },

  // ---------------- Safety Nets ----------------
  {
    name: "Safety Nets",
    category: "safety-nets",
    imageGroup: "safety-nets",
    short:
      "Strong, UV-stabilized safety nets for balconies, terraces and open areas to protect family and property.",
    featured: true,
    priority: 1,
  },
  {
    name: "Balcony Safety Nets",
    category: "safety-nets",
    imageGroup: "safety-nets",
    short:
      "Transparent balcony safety nets that prevent falls and keep children, pets and objects secure.",
    featured: true,
    priority: 1,
  },
  {
    name: "Kids Safety Nets",
    category: "safety-nets",
    imageGroup: "children-safety-nets",
    short:
      "Child-safe nets for balconies and windows that give parents complete peace of mind.",
    featured: true,
    priority: 1,
  },
  {
    name: "Child Safety Nets",
    category: "safety-nets",
    imageGroup: "children-safety-nets",
    short:
      "Protective child safety nets designed to stop falls from balconies, windows and staircases.",
    priority: 1,
  },
  {
    name: "Pet Safety Nets",
    category: "safety-nets",
    imageGroup: "pet-safety-nets",
    short:
      "Durable pet safety nets to keep cats and dogs safe on balconies and open areas.",
    featured: true,
    priority: 2,
  },
  {
    name: "Cat Safety Nets",
    category: "safety-nets",
    imageGroup: "pet-safety-nets",
    short:
      "Snag-free cat safety nets that let your cat enjoy the balcony without any risk.",
    priority: 2,
  },
  {
    name: "Dog Safety Nets",
    category: "safety-nets",
    imageGroup: "pet-safety-nets",
    short:
      "Strong dog safety nets for balconies and terraces to protect larger pets.",
    priority: 3,
  },
  {
    name: "Mosquito Nets",
    category: "safety-nets",
    imageGroup: "mosquito-nets",
    short:
      "Customised mosquito nets for windows and balconies with openable and fixed options.",
    priority: 2,
  },
  {
    name: "Monkey Safety Nets",
    category: "safety-nets",
    imageGroup: "pet-safety-nets",
    short:
      "Heavy-duty monkey safety nets to keep monkeys off balconies and terraces.",
    priority: 3,
  },
  {
    name: "Terrace Safety Nets",
    category: "safety-nets",
    imageGroup: "safety-nets",
    short:
      "Terrace safety nets for play areas, drying zones and open rooftops.",
    priority: 2,
  },
  {
    name: "Duct Area Safety Nets",
    category: "safety-nets",
    imageGroup: "duct-area-nets",
    short:
      "Duct area safety nets that stop objects, pigeons and waste from falling into shafts.",
    priority: 2,
  },
  {
    name: "Staircase Safety Nets",
    category: "safety-nets",
    imageGroup: "duct-area-nets",
    short:
      "Staircase safety nets to protect children and the elderly around stairwells and railings.",
    priority: 3,
  },
  {
    name: "Building Safety Nets",
    category: "safety-nets",
    imageGroup: "duct-area-nets",
    short:
      "Building safety nets for facades, shafts and common areas of apartments and offices.",
    priority: 3,
  },
  {
    name: "Construction Safety Nets",
    category: "safety-nets",
    imageGroup: "duct-area-nets",
    short:
      "Construction safety nets that protect workers and pedestrians during building works.",
    priority: 2,
  },
  {
    name: "Open Area Safety Nets",
    category: "safety-nets",
    imageGroup: "duct-area-nets",
    short:
      "Open area safety nets for atriums, lobbies and large gaps in residential and commercial spaces.",
    priority: 3,
  },
  {
    name: "Industrial Safety Nets",
    category: "safety-nets",
    imageGroup: "duct-area-nets",
    short:
      "Industrial safety nets for factories, warehouses and plants with heavy-duty material.",
    priority: 3,
  },
  {
    name: "Glass Safety Nets",
    category: "safety-nets",
    imageGroup: "safety-nets",
    short:
      "Protective nets around glass railings and facades to prevent accidents.",
    priority: 3,
  },
  {
    name: "Coconut Tree Safety Nets",
    category: "safety-nets",
    imageGroup: "duct-area-nets",
    short:
      "Coconut tree safety nets that catch falling coconuts and protect people and vehicles.",
    priority: 3,
  },
  {
    name: "HDPE Safety Nets",
    category: "safety-nets",
    imageGroup: "safety-nets",
    short:
      "High-grade HDPE safety nets offering excellent UV resistance and long life.",
    priority: 2,
  },
  {
    name: "Nylon Safety Nets",
    category: "safety-nets",
    imageGroup: "safety-nets",
    short:
      "Strong nylon safety nets with fine mesh for balconies and windows.",
    priority: 2,
  },
  {
    name: "Car Parking Safety Nets",
    category: "safety-nets",
    imageGroup: "duct-area-nets",
    short:
      "Car parking safety nets that shield vehicles from droppings, debris and falling objects.",
    priority: 3,
  },
  {
    name: "Swimming Pool Safety Nets",
    category: "safety-nets",
    imageGroup: "safety-nets",
    short:
      "Swimming pool safety nets that prevent accidental falls and keep children safe.",
    priority: 3,
  },

  // ---------------- Balcony Nets ----------------
  {
    name: "Balcony Nets",
    category: "balcony-nets",
    imageGroup: "balcony-nets",
    short:
      "Near-invisible balcony nets that keep your balcony safe while preserving its appearance.",
    featured: true,
    priority: 2,
  },
  {
    name: "Balcony Protection Nets",
    category: "balcony-nets",
    imageGroup: "balcony-nets",
    short:
      "Durable balcony protection nets that guard against falls, birds and falling objects.",
    featured: true,
    priority: 2,
  },
  {
    name: "Balcony Children Safety Nets",
    category: "balcony-nets",
    imageGroup: "children-safety-nets",
    short:
      "Child-safe balcony nets with tight mesh to prevent falls and give parents peace of mind.",
    featured: true,
    priority: 1,
  },
  {
    name: "Balcony Pet Safety Nets",
    category: "balcony-nets",
    imageGroup: "pet-safety-nets",
    short:
      "Pet-friendly balcony nets that keep cats and dogs safe without spoiling the view.",
    priority: 2,
  },
  {
    name: "Balcony Cat Nets",
    category: "balcony-nets",
    imageGroup: "pet-safety-nets",
    short:
      "Snag-free balcony cat nets that let your cat enjoy the balcony in complete safety.",
    priority: 2,
  },
  {
    name: "Apartment Balcony Nets",
    category: "balcony-nets",
    imageGroup: "balcony-nets",
    short:
      "Apartment balcony nets custom-fitted for flats and high-rise balconies with a clean finish.",
    featured: true,
    priority: 2,
  },
  {
    name: "High Rise Balcony Nets",
    category: "balcony-nets",
    imageGroup: "balcony-nets",
    short:
      "Heavy-duty balcony nets engineered for high-rise apartments and strong wind loads.",
    priority: 2,
  },
  {
    name: "Transparent Balcony Nets",
    category: "balcony-nets",
    imageGroup: "balcony-nets",
    short:
      "Ultra-clear transparent balcony nets that protect your family while staying barely visible.",
    priority: 3,
  },
  {
    name: "Balcony Bird Protection Nets",
    category: "balcony-nets",
    imageGroup: "balcony-nets",
    short:
      "Balcony bird protection nets that block birds, pigeons and droppings from your balcony.",
    priority: 2,
  },
  {
    name: "Balcony Mosquito Nets",
    category: "balcony-nets",
    imageGroup: "mosquito-nets",
    short:
      "Openable balcony mosquito nets that keep insects out while you enjoy fresh air.",
    priority: 3,
  },
  {
    name: "Open Balcony Safety Nets",
    category: "balcony-nets",
    imageGroup: "balcony-nets",
    short:
      "Safety nets for open balconies and parapets that prevent accidental falls of people and objects.",
    priority: 3,
  },
  {
    name: "Balcony Dog Nets",
    category: "balcony-nets",
    imageGroup: "pet-safety-nets",
    short:
      "Strong balcony dog nets that keep larger pets safe on balconies and terraces.",
    priority: 3,
  },
  {
    name: "Balcony Monkey Nets",
    category: "balcony-nets",
    imageGroup: "balcony-nets",
    short:
      "Heavy-duty balcony monkey nets that keep monkeys off your balcony and windows.",
    priority: 3,
  },
  {
    name: "Balcony Net Installation",
    category: "balcony-nets",
    imageGroup: "balcony-nets",
    short:
      "Professional balcony net installation with precise measurement, clean fixing and a free site inspection.",
    featured: true,
    priority: 2,
  },
  {
    name: "Glass Balcony Nets",
    category: "balcony-nets",
    imageGroup: "balcony-nets",
    short:
      "Protective nets for glass balconies and railings that add safety without blocking the view.",
    priority: 3,
  },
  {
    name: "Balcony Anti Bird Nets",
    category: "balcony-nets",
    imageGroup: "balcony-nets",
    short:
      "Balcony anti-bird nets that stop birds, nesting and droppings while staying nearly invisible.",
    priority: 2,
  },
  {
    name: "Balcony Pigeon Safety Nets",
    category: "balcony-nets",
    imageGroup: "balcony-nets",
    short:
      "Balcony pigeon safety nets that keep pigeons and disease away from your balcony and family.",
    priority: 2,
  },
  {
    name: "Villa Balcony Nets",
    category: "balcony-nets",
    imageGroup: "balcony-nets",
    short:
      "Elegant balcony nets for villas and independent houses that protect without spoiling architecture.",
    priority: 3,
  },
  {
    name: "Duct Area Balcony Nets",
    category: "balcony-nets",
    imageGroup: "duct-area-nets",
    short:
      "Balcony and duct area nets that protect shafts, gaps and utility balconies from falls and birds.",
    priority: 3,
  },

  // ---------------- Bird Nets ----------------
  {
    name: "Bird Nets",
    category: "bird-nets",
    imageGroup: "safety-nets",
    short:
      "Anti-bird nets that keep birds, droppings and nesting away from balconies and ducts.",
    featured: true,
    priority: 2,
  },
  {
    name: "Anti Bird Nets",
    category: "bird-nets",
    imageGroup: "safety-nets",
    short:
      "Durable anti-bird nets for balconies, windows and commercial buildings.",
    priority: 2,
  },
  {
    name: "Bird Protection Nets",
    category: "bird-nets",
    imageGroup: "safety-nets",
    short:
      "Transparent bird protection nets that block birds without affecting light or airflow.",
    priority: 3,
  },

  // ---------------- Pigeon Nets ----------------
  {
    name: "Pigeon Nets",
    category: "pigeon-nets",
    imageGroup: "safety-nets",
    short:
      "Strong pigeon nets that stop pigeons from nesting on balconies, windows and ducts.",
    featured: true,
    priority: 2,
  },
  {
    name: "Anti Pigeon Nets",
    category: "pigeon-nets",
    imageGroup: "safety-nets",
    short:
      "Anti-pigeon nets that keep pigeons, droppings and disease away from your home.",
    priority: 2,
  },

  // ---------------- Cloth Hangers ----------------
  {
    name: "Cloth Hangers",
    category: "cloth-hangers",
    imageGroup: "cloth-hangers",
    short:
      "Ceiling and wall cloth hangers that make drying clothes easy in apartments and balconies.",
    featured: true,
    priority: 2,
  },
  {
    name: "Ceiling Cloth Hangers",
    category: "cloth-hangers",
    imageGroup: "cloth-hangers",
    short:
      "Ceiling-mounted pulley cloth hangers with individually adjustable drying rods.",
    featured: true,
    priority: 2,
  },
  {
    name: "Balcony Cloth Hangers",
    category: "cloth-hangers",
    imageGroup: "cloth-hangers",
    short:
      "Space-saving balcony cloth hangers ideal for apartments and compact utility areas.",
    priority: 2,
  },
  {
    name: "Wall Mounted Cloth Hangers",
    category: "cloth-hangers",
    imageGroup: "cloth-hangers",
    short:
      "Foldable wall-mounted cloth hangers that save space when not in use.",
    priority: 3,
  },
  {
    name: "Pulley Cloth Hangers",
    category: "cloth-hangers",
    imageGroup: "cloth-hangers",
    short:
      "Smooth pulley cloth hangers that lift and lower rods individually for easy drying.",
    priority: 3,
  },
  {
    name: "Stainless Steel Cloth Hangers",
    category: "cloth-hangers",
    imageGroup: "cloth-hangers",
    short:
      "Rust-proof stainless steel cloth hangers built for long-lasting performance.",
    priority: 3,
  },
  {
    name: "Clothes Drying Hangers",
    category: "cloth-hangers",
    imageGroup: "cloth-hangers",
    short:
      "Reliable clothes drying hangers for ceilings and walls with smooth operation.",
    priority: 3,
  },
  {
    name: "Cloth Drying Stand",
    category: "cloth-hangers",
    imageGroup: "cloth-hangers",
    short:
      "Sturdy cloth drying stands and ceiling hangers for everyday laundry needs.",
    priority: 3,
  },

  // ---------------- Sports Nets ----------------
  {
    name: "Sports Nets",
    category: "sports-nets",
    imageGroup: "sports-nets",
    short:
      "Heavy-duty sports nets for cricket, football and practice grounds, indoors and outdoors.",
    featured: true,
    priority: 2,
  },
  {
    name: "Cricket Nets",
    category: "sports-nets",
    imageGroup: "sports-nets",
    short:
      "Durable cricket nets for academies, clubs and terraces with strong boundary support.",
    featured: true,
    priority: 2,
  },
  {
    name: "Cricket Practice Nets",
    category: "sports-nets",
    imageGroup: "sports-nets",
    short:
      "Professional cricket practice nets for net practice areas and indoor academies.",
    priority: 2,
  },
  {
    name: "Football Nets",
    category: "sports-nets",
    imageGroup: "sports-nets",
    short:
      "Football nets and barrier nets for grounds, turfs and training facilities.",
    priority: 3,
  },
  {
    name: "Football Goal Nets",
    category: "sports-nets",
    imageGroup: "sports-nets",
    short:
      "Strong football goal nets that withstand powerful shots in all weather.",
    priority: 3,
  },
  {
    name: "Golf Nets",
    category: "sports-nets",
    imageGroup: "sports-nets",
    short:
      "Golf practice nets and barrier nets for driving ranges and home practice.",
    priority: 3,
  },
  {
    name: "Volleyball Nets",
    category: "sports-nets",
    imageGroup: "sports-nets",
    short:
      "Volleyball nets and surround nets for courts and recreational play areas.",
    priority: 3,
  },
  {
    name: "Badminton Nets",
    category: "sports-nets",
    imageGroup: "sports-nets",
    short:
      "Badminton nets and court enclosure nets for clubs and apartments.",
    priority: 3,
  },
  {
    name: "Tennis Nets",
    category: "sports-nets",
    imageGroup: "sports-nets",
    short:
      "Tennis nets and boundary nets for courts and academies.",
    priority: 3,
  },
  {
    name: "Playground Safety Nets",
    category: "sports-nets",
    imageGroup: "sports-nets",
    short:
      "Playground safety nets and enclosures for schools, parks and play zones.",
    priority: 3,
  },

  // ---------------- Bird Spikes ----------------
  {
    name: "Bird Spikes",
    category: "bird-spikes",
    imageGroup: "bird-spikes",
    short:
      "Stainless steel bird spikes that humanely deter birds from ledges and parapets.",
    featured: true,
    priority: 2,
  },
  {
    name: "Pigeon Spikes",
    category: "bird-spikes",
    imageGroup: "bird-spikes",
    short:
      "Pigeon spikes that stop pigeons from landing and nesting on sunshades and ledges.",
    priority: 2,
  },
  {
    name: "Anti Bird Spikes",
    category: "bird-spikes",
    imageGroup: "bird-spikes",
    short:
      "Anti-bird spikes with UV-resistant base for long-lasting outdoor protection.",
    priority: 3,
  },
  {
    name: "Anti Pigeon Spikes",
    category: "bird-spikes",
    imageGroup: "bird-spikes",
    short:
      "Anti-pigeon spikes that keep pigeons off balconies, AC units and window ledges.",
    priority: 3,
  },
  {
    name: "Bird Control Spikes",
    category: "bird-spikes",
    imageGroup: "bird-spikes",
    short:
      "Effective bird control spikes for residential and commercial buildings.",
    priority: 3,
  },
  {
    name: "Pigeon Control Spikes",
    category: "bird-spikes",
    imageGroup: "bird-spikes",
    short:
      "Pigeon control spikes that protect facades and ledges without harming birds.",
    priority: 3,
  },
  {
    name: "Stainless Steel Bird Spikes",
    category: "bird-spikes",
    imageGroup: "bird-spikes",
    short:
      "Premium SS 304 stainless steel bird spikes built to last in harsh weather.",
    priority: 3,
  },

  // ---------------- Additional Pigeon Nets ----------------
  {
    name: "Pigeon Safety Nets",
    category: "pigeon-nets",
    imageGroup: "pigeon-nets",
    short:
      "Strong pigeon safety nets that keep pigeons and droppings away from balconies and windows.",
    featured: true,
    priority: 2,
  },
  {
    name: "Balcony Pigeon Nets",
    category: "pigeon-nets",
    imageGroup: "pigeon-nets",
    short:
      "Near-invisible balcony pigeon nets that protect your balcony without spoiling the view.",
    priority: 2,
  },
  {
    name: "Window Pigeon Nets",
    category: "pigeon-nets",
    imageGroup: "pigeon-nets",
    short:
      "Fine-mesh window pigeon nets that stop pigeons while letting in light and air.",
    priority: 2,
  },
  {
    name: "Duct Area Pigeon Nets",
    category: "pigeon-nets",
    imageGroup: "duct-area-nets",
    short:
      "Heavy-duty duct area pigeon nets that block pigeons, nesting and waste in shafts.",
    priority: 3,
  },

  // ---------------- Additional Bird Nets ----------------
  {
    name: "Balcony Bird Nets",
    category: "bird-nets",
    imageGroup: "bird-nets",
    short:
      "Transparent balcony bird nets that keep birds out while preserving your view.",
    priority: 2,
  },
  {
    name: "Window Bird Nets",
    category: "bird-nets",
    imageGroup: "bird-nets",
    short:
      "Window bird nets that stop birds and droppings without affecting ventilation.",
    priority: 2,
  },
  {
    name: "Duct Area Bird Nets",
    category: "bird-nets",
    imageGroup: "duct-area-nets",
    short:
      "Strong duct area bird nets that protect shafts and ducts from birds and debris.",
    priority: 3,
  },

  // ---------------- Additional Safety Nets ----------------
  {
    name: "Children Safety Nets",
    category: "safety-nets",
    imageGroup: "children-safety-nets",
    short:
      "Protective children safety nets that prevent falls from balconies, windows and staircases.",
    featured: true,
    priority: 1,
  },
  {
    name: "Window Safety Nets",
    category: "safety-nets",
    imageGroup: "safety-nets",
    short:
      "Fine window safety nets that protect children and pets while keeping windows usable.",
    featured: true,
    priority: 2,
  },
  {
    name: "Apartment Safety Nets",
    category: "safety-nets",
    imageGroup: "safety-nets",
    short:
      "Apartment safety nets for balconies, utility areas and high-rise flats with a clean finish.",
    priority: 2,
  },
  {
    name: "High Rise Building Safety Nets",
    category: "safety-nets",
    imageGroup: "duct-area-nets",
    short:
      "High-rise building safety nets for tall apartments, facades and common areas.",
    priority: 3,
  },

  // ---------------- Additional Invisible Grills ----------------
  {
    name: "Stainless Steel Invisible Grills",
    category: "invisible-grills",
    imageGroup: "invisible-grills",
    short:
      "SS 316 stainless steel invisible grills with high-tension cables for maximum safety and a clear view.",
    featured: true,
    priority: 1,
  },
  {
    name: "Invisible Grills for Balcony",
    keyword: "invisible grills for balcony",
    category: "invisible-grills",
    imageGroup: "invisible-grills",
    short:
      "Invisible grills for balconies that keep your family safe while preserving the open feel.",
    priority: 2,
  },
  {
    name: "Invisible Grills for High Rise Apartments",
    keyword: "invisible grills for high rise apartments",
    category: "invisible-grills",
    imageGroup: "invisible-grills",
    short:
      "Builder-approved invisible grills engineered for high-rise apartments and wind load.",
    priority: 2,
  },

  // ---------------- Additional Cloth Hangers ----------------
  {
    name: "Roof Cloth Hangers",
    category: "cloth-hangers",
    imageGroup: "cloth-hangers",
    short:
      "Roof and ceiling mounted cloth hangers with smooth pulley operation for easy drying.",
    priority: 3,
  },

  // ---------------- Additional Sports Nets ----------------
  {
    name: "Box Cricket Nets",
    category: "sports-nets",
    imageGroup: "sports-nets",
    short:
      "Box cricket nets and full enclosures for terraces, academies and turf grounds.",
    priority: 3,
  },

  // ---------------- Complete Section 2 Service Coverage ----------------
  {
    name: "Anti-Bird Protection Nets",
    category: "bird-nets",
    imageGroup: "bird-nets",
    short:
      "UV-stabilized anti-bird protection nets for balconies, AC ledges, and shafts without blocking sunlight.",
    priority: 2,
    legacyMatrix: false,
  },
  {
    name: "Bird Control Nets",
    category: "bird-nets",
    imageGroup: "bird-nets",
    short:
      "Durable bird control nets engineered to deter roosting and nesting on residential and commercial facades.",
    priority: 2,
    legacyMatrix: false,
  },
  {
    name: "Monkey Protection Nets",
    category: "safety-nets",
    imageGroup: "pet-safety-nets",
    short:
      "Heavy-duty monkey protection nets with reinforced anchors for balconies, terraces, and open verandas.",
    priority: 2,
    legacyMatrix: false,
  },
  {
    name: "Pets Safety Nets",
    category: "safety-nets",
    imageGroup: "pet-safety-nets",
    short:
      "Durable pets safety nets to create a protective enclosure for cats and dogs on open balconies and windows.",
    priority: 2,
    legacyMatrix: false,
  },
  {
    name: "Cat Protection Nets",
    category: "safety-nets",
    imageGroup: "pet-safety-nets",
    short:
      "Fine-mesh cat protection nets designed to keep indoor cats secure around apartment balconies and utility ledges.",
    priority: 2,
    legacyMatrix: false,
  },
  {
    name: "Apartment Invisible Grills",
    category: "invisible-grills",
    imageGroup: "invisible-grills",
    short:
      "Association-friendly apartment invisible grills with SS 316 cables that keep balcony views unobstructed.",
    priority: 1,
    legacyMatrix: false,
  },
  {
    name: "Children Protection Invisible Grills",
    category: "invisible-grills",
    imageGroup: "invisible-grills",
    short:
      "Close-spaced stainless steel invisible grills designed to add a rigid protective barrier on balconies and windows.",
    priority: 1,
    legacyMatrix: false,
  },
  {
    name: "Pet Protection Invisible Grills",
    category: "invisible-grills",
    imageGroup: "invisible-grills",
    short:
      "High-tension pet protection invisible grills suitable for balconies where cats and small dogs spend time.",
    priority: 2,
    legacyMatrix: false,
  },
  {
    name: "Horizontal Invisible Grills",
    category: "invisible-grills",
    imageGroup: "invisible-grills",
    short:
      "Sleek horizontal SS 316 cable invisible grills ideal for wide apartment balconies and open railings.",
    priority: 2,
    legacyMatrix: false,
  },
  {
    name: "Vertical Invisible Grills",
    category: "invisible-grills",
    imageGroup: "invisible-grills-window",
    short:
      "Vertical stainless steel invisible grills tailored for tall windows, staircases, and child-friendly climbing prevention.",
    priority: 2,
    legacyMatrix: false,
  },
  {
    name: "Invisible Grill Repair and Replacement",
    category: "invisible-grills",
    imageGroup: "invisible-grills-window",
    short:
      "Cable re-tensioning, damaged wire replacement, and aluminium track servicing for existing invisible grills.",
    priority: 2,
    legacyMatrix: false,
  },
  {
    name: "Mosquito Mesh Installation",
    category: "safety-nets",
    imageGroup: "mosquito-nets",
    short:
      "Custom mosquito mesh installation for windows, balcony doors, and ventilators with pleated, sliding, or fixed frames.",
    priority: 2,
    legacyMatrix: false,
  },
  {
    name: "Bird Spikes Installation",
    category: "bird-spikes",
    imageGroup: "bird-spikes",
    short:
      "Stainless steel and UV polycarbonate bird spikes installation for window ledges, parapets, AC outdoor units, and signage.",
    priority: 2,
    legacyMatrix: false,
  },
  {
    name: "Sports Safety Nets",
    category: "sports-nets",
    imageGroup: "sports-nets",
    short:
      "High-impact sports safety nets for cricket nets, multi-sport turfs, school playgrounds, and rooftop courts.",
    priority: 2,
    legacyMatrix: false,
  },
  {
    name: "Football Ground Nets",
    category: "sports-nets",
    imageGroup: "sports-nets",
    short:
      "Weather-resistant football ground boundary nets and goal post netting for turfs, colleges, and academies.",
    priority: 3,
    legacyMatrix: false,
  },
  {
    name: "Parking Area Nets",
    category: "safety-nets",
    imageGroup: "duct-area-nets",
    short:
      "Protective parking area nets to shield cars and two-wheelers from bird droppings, falling debris, and coconuts.",
    priority: 3,
    legacyMatrix: false,
  },
  {
    name: "Warehouse Bird Protection Nets",
    category: "bird-nets",
    imageGroup: "duct-area-nets",
    short:
      "Industrial-grade warehouse bird protection nets for godowns, factory bays, grain storage, and logistics hubs.",
    priority: 2,
    legacyMatrix: false,
  },
  {
    name: "Commercial Building Safety Nets",
    category: "safety-nets",
    imageGroup: "duct-area-nets",
    short:
      "Heavy-duty commercial building safety nets for atrium shafts, office facades, hospitals, and institutional campuses.",
    priority: 2,
    legacyMatrix: false,
  },
];

export const services: Service[] = raw.map((r) => ({
  slug: slugify(r.name),
  name: r.name,
  keyword: r.keyword ?? r.name.toLowerCase(),
  categorySlug: r.category,
  imageGroup: r.imageGroup,
  shortDescription: r.short,
  featured: r.featured ?? false,
  priority: r.priority ?? 3,
  indexable: r.indexable ?? true,
  legacyMatrix: r.legacyMatrix ?? true,
}));

export const serviceBySlug = new Map(services.map((s) => [s.slug, s]));

export function getService(slug: string): Service | undefined {
  return serviceBySlug.get(slug);
}

export function servicesByCategory(categorySlug: string): Service[] {
  return services.filter((s) => s.categorySlug === categorySlug);
}

export const featuredServices = services
  .filter((s) => s.featured)
  .sort((a, b) => a.priority - b.priority);

export const topServices = [...services].sort(
  (a, b) => a.priority - b.priority
);

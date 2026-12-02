import { slugify } from "@/lib/slugify";
import { regionalBlogGuides } from "./blogGuides";

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: string;
  category: string;
  relatedServices: string[]; // service slugs
  relatedLocations?: string[]; // primary location slugs
  imageGroup: string;
  excerpt: string;
  sections: BlogSection[];
  faqs: { q: string; a: string }[];
}

const raw: Omit<BlogPost, "slug">[] = [
  {
    title: "Best Invisible Grills in Bengaluru: A Complete 2026 Buyer's Guide",
    description:
      "Everything Bengaluru homeowners should know before buying invisible grills - materials, cost factors, safety, maintenance and how to choose the right installer.",
    date: "2026-02-10",
    readingTime: "8 min read",
    category: "Invisible Grills",
    relatedServices: ["invisible-grills", "balcony-invisible-grills", "window-invisible-grills"],
    imageGroup: "invisible-grills",
    excerpt:
      "Invisible grills have become the preferred safety upgrade for Bengaluru apartments. Here is how to choose the right material, understand pricing and avoid common mistakes.",
    sections: [
      {
        heading: "Why invisible grills are popular in Bengaluru",
        paragraphs: [
          "Bengaluru's skyline is full of high-rise apartments where families want safety without sacrificing the view. Traditional MS grills block sunlight, rust over time and spoil the look of modern balconies. Invisible grills solve all three problems at once.",
          "Made from thin, high-tension stainless steel cables stretched between slim aluminium channels, invisible grills are almost unnoticeable from a few feet away. They keep children, pets and objects safe while letting in light, air and an unobstructed view of the city.",
        ],
      },
      {
        heading: "Which material should you choose?",
        paragraphs: [
          "The single most important decision is the grade of the steel cable. Marine-grade SS 316 offers the best corrosion resistance and is ideal for Bengaluru's monsoon humidity. Nylon-coated cables add an extra layer of protection and a softer finish.",
        ],
        bullets: [
          "SS 316 cable: best rust resistance, longest life",
          "SS 304 cable: good for covered balconies",
          "Aluminium channels: lightweight and powder-coated",
          "Stainless fasteners: prevent staining around fixing points",
        ],
      },
      {
        heading: "What affects the price of invisible grills?",
        paragraphs: [
          "There is no single fixed rate. Pricing depends on the total running area, the number of cables per foot, the height and access of the balcony, and the grade of material chosen. A free site inspection is the only accurate way to get a real quote.",
          "Beware of vendors who quote a price over the phone without measuring. The cheapest quote often uses thinner cable or fewer fittings, which can sag within a year.",
        ],
      },
      {
        heading: "How to choose a reliable installer",
        paragraphs: [
          "Look for certified technicians, written warranty terms, genuine material samples and clean finishing. Ask to see recent installations in your area and confirm whether after-sales support and re-tensioning are included.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are invisible grills safe for children?",
        a: "Yes. When installed with the recommended tight cable spacing, invisible grills are very safe for children and pets. Always confirm the spacing during your site inspection.",
      },
      {
        q: "Do invisible grills rust in Bengaluru weather?",
        a: "Marine-grade SS 316 cables are highly resistant to rust even in humid, rainy conditions. Lower grades may corrode faster, so material grade matters.",
      },
      {
        q: "How long does installation take?",
        a: "Most residential balconies are completed within a few hours to a day depending on size and access.",
      },
    ],
  },
  {
    title: "Invisible Grills vs Safety Nets: Which Is Right for Your Balcony?",
    description:
      "A clear comparison of invisible grills and balcony safety nets - cost, looks, safety, durability and the best choice for apartments, kids and pets.",
    date: "2026-02-18",
    readingTime: "7 min read",
    category: "Comparison",
    relatedServices: ["invisible-grills", "balcony-safety-nets", "pet-safety-nets"],
    imageGroup: "invisible-grills",
    excerpt:
      "Confused between invisible grills and safety nets? This guide breaks down the real differences so you can pick the right protection for your home.",
    sections: [
      {
        heading: "The quick answer",
        paragraphs: [
          "Invisible grills are a permanent, premium solution that adds long-term safety and value with an almost invisible look. Safety nets are a faster, more affordable solution that is especially good for pets, birds and temporary needs.",
          "Many families choose invisible grills for the main balcony and safety nets for utility or service balconies.",
        ],
      },
      {
        heading: "Looks and visibility",
        paragraphs: [
          "Invisible grills use taut horizontal cables that almost disappear against the sky. Safety nets are visible up close but use fine, transparent mesh that blends well from a distance.",
        ],
      },
      {
        heading: "Cost and durability",
        paragraphs: [
          "Safety nets have a lower upfront cost and are quick to install. Invisible grills cost more but offer a rigid barrier, longer lifespan and a premium finish. The right choice depends on your budget, building type and how long you plan to stay.",
        ],
        bullets: [
          "Choose invisible grills for: owned homes, premium look, long-term safety",
          "Choose safety nets for: rentals, pets, birds, quick budget-friendly protection",
        ],
      },
    ],
    faqs: [
      {
        q: "Which is cheaper, invisible grills or safety nets?",
        a: "Safety nets generally have a lower upfront cost, while invisible grills are a higher-value long-term investment.",
      },
      {
        q: "Are safety nets strong enough for children?",
        a: "Yes, child safety nets use high-strength UV-stabilized material designed to prevent falls. For a rigid barrier, invisible grills are an alternative.",
      },
    ],
  },
  {
    title: "Bird Nets vs Pigeon Nets: Understanding the Difference",
    description:
      "Learn the difference between bird nets and pigeon nets, when to use each, and how to keep your balcony clean and pigeon-free.",
    date: "2026-02-25",
    readingTime: "6 min read",
    category: "Bird Protection",
    relatedServices: ["bird-nets", "pigeon-nets", "anti-bird-nets"],
    imageGroup: "safety-nets",
    excerpt:
      "Bird nets and pigeon nets are often confused. Here is what actually differs and how to choose the right mesh for your balcony.",
    sections: [
      {
        heading: "Are they the same thing?",
        paragraphs: [
          "They are very similar, but the mesh size differs. Pigeon nets use a larger mesh designed specifically to block pigeons, while bird nets may use a finer mesh to keep out smaller birds as well.",
          "Both are made from UV-stabilized nylon or HDPE and are nearly transparent from a distance.",
        ],
      },
      {
        heading: "Why pigeon control matters",
        paragraphs: [
          "Pigeon droppings carry bacteria and can damage AC units, ledges and balconies. Nesting pigeons create noise and mess. A properly installed pigeon net solves the problem humanely without harming the birds.",
        ],
        bullets: [
          "Stops droppings and nesting",
          "Protects health and hygiene",
          "Nearly invisible, fully removable",
          "Humane and bird-safe",
        ],
      },
    ],
    faqs: [
      {
        q: "Will a pigeon net block my view?",
        a: "No. Pigeon nets use a transparent UV-treated mesh that is barely visible from inside the home.",
      },
      {
        q: "Do bird nets harm the birds?",
        a: "No. The nets simply prevent birds from landing or nesting. They are a humane deterrent.",
      },
    ],
  },
  {
    title: "Benefits of Balcony Safety Nets for Apartment Families",
    description:
      "Discover why balcony safety nets are essential for apartment families with children and pets, and what to look for in a quality installation.",
    date: "2026-03-04",
    readingTime: "6 min read",
    category: "Safety Nets",
    relatedServices: ["balcony-safety-nets", "child-safety-nets", "pet-safety-nets"],
    imageGroup: "children-safety-nets",
    excerpt:
      "Balcony safety nets are an affordable, effective way to protect children and pets in high-rise apartments. Here is why they matter.",
    sections: [
      {
        heading: "Peace of mind for parents",
        paragraphs: [
          "A balcony can be the most dangerous part of a high-rise home for a curious toddler. Safety nets create an invisible barrier that prevents accidental falls while still letting your family enjoy the open space.",
        ],
      },
      {
        heading: "What makes a good safety net?",
        paragraphs: [
          "Quality comes down to material grade, knot strength, UV treatment and fixing hardware. A good installer uses corrosion-free hooks and tensions the net evenly so there are no gaps.",
        ],
        bullets: [
          "UV-stabilized HDPE or nylon mesh",
          "Corrosion-free hooks and anchors",
          "Even tensioning with no sagging",
          "Clean, gap-free finishing",
        ],
      },
    ],
    faqs: [
      {
        q: "How long do balcony safety nets last?",
        a: "Good-quality UV-stabilized nets typically last several years outdoors, depending on exposure and material grade.",
      },
      {
        q: "Can safety nets be removed later?",
        a: "Yes, they can be removed or replaced without damaging your balcony.",
      },
    ],
  },
  {
    title: "Child Safety Solutions for High-Rise Apartments",
    description:
      "A practical guide to child safety in high-rise apartments covering balconies, windows, staircases and the best protective solutions.",
    date: "2026-03-12",
    readingTime: "7 min read",
    category: "Child Safety",
    relatedServices: ["child-safety-nets", "kids-safety-nets", "invisible-grills-for-child-safety"],
    imageGroup: "children-safety-nets",
    excerpt:
      "From balconies to windows, here is how to make a high-rise apartment safe for young children without expensive renovations.",
    sections: [
      {
        heading: "Identify the risk areas",
        paragraphs: [
          "The main hazards in a high-rise home are open balconies, low windows, staircase gaps and large glass railings. Each can be secured with the right combination of nets or invisible grills.",
        ],
        bullets: [
          "Balconies: invisible grills or child safety nets",
          "Windows: window invisible grills or mosquito-cum-safety nets",
          "Staircases: staircase safety nets",
          "Glass railings: protective nets",
        ],
      },
      {
        heading: "Choosing between grills and nets",
        paragraphs: [
          "Invisible grills offer a rigid, premium barrier, while safety nets are quick and budget-friendly. For most families, invisible grills on the main balcony combined with nets elsewhere offers the best balance.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the safest option for a toddler on a balcony?",
        a: "Invisible grills with tight cable spacing provide a rigid barrier. Child safety nets are a strong, affordable alternative.",
      },
    ],
  },
  {
    title: "Invisible Grill Maintenance Tips to Make Them Last Longer",
    description:
      "Simple maintenance tips to keep your invisible grills rust-free, tight and looking new for years - cleaning, tension checks and more.",
    date: "2026-03-20",
    readingTime: "5 min read",
    category: "Maintenance",
    relatedServices: ["invisible-grill-maintenance", "invisible-grills", "invisible-grill-repair"],
    imageGroup: "invisible-grills-window",
    excerpt:
      "Invisible grills are low-maintenance, but a few simple habits will keep them looking and performing like new for years.",
    sections: [
      {
        heading: "Keep the cables clean",
        paragraphs: [
          "Wipe the cables with a soft, damp cloth every few weeks to remove dust and grime. Avoid harsh abrasive scrubbers that can scratch the coating.",
        ],
      },
      {
        heading: "Check the tension periodically",
        paragraphs: [
          "Over years, cables can loosen slightly. A quick annual tension check and re-tightening keeps the grill firm and safe. Most professional installers offer this as part of maintenance.",
        ],
        bullets: [
          "Wipe cables with a damp cloth regularly",
          "Inspect fittings for looseness once a year",
          "Schedule professional re-tensioning if needed",
          "Avoid hanging heavy objects on the cables",
        ],
      },
    ],
    faqs: [
      {
        q: "How often should invisible grills be serviced?",
        a: "An annual tension and fitting check is usually enough for residential balconies.",
      },
    ],
  },
];

export const blogPosts: BlogPost[] = [...raw, ...regionalBlogGuides].map((p) => ({
  ...p,
  slug: slugify(p.title),
}));

export const blogBySlug = new Map(blogPosts.map((p) => [p.slug, p]));

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogBySlug.get(slug);
}

import { slugify } from "@/lib/slugify";
import { INDEXABILITY } from "@/lib/seoConfig";

export interface Area {
  slug: string;
  name: string;
  citySlug: string;
  cityName: string;
  /** popularity rank within the city; lower = more important (drives indexability) */
  rank: number;
}

const bengaluruAreas = [
  "Whitefield",
  "Marathahalli",
  "Electronic City",
  "Electronic City Phase 1",
  "HSR Layout",
  "Koramangala",
  "Indiranagar",
  "Sarjapur Road",
  "Bellandur",
  "Hebbal",
  "Yelahanka",
  "JP Nagar",
  "Jayanagar",
  "RR Nagar",
  "Rajarajeshwari Nagar",
  "Bannerghatta Road",
  "BTM Layout",
  "Rajajinagar",
  "Malleshwaram",
  "Basavanagudi",
  "KR Puram",
  "Mahadevapura",
  "Domlur",
  "Horamavu",
  "Thanisandra",
  "Nagawara",
  "RT Nagar",
  "Kalyan Nagar",
  "Hennur",
  "Yeshwanthpur",
  "Banashankari",
  "Nagarbhavi",
  "Vijayanagar",
  "Kengeri",
  "Peenya",
  "Bommanahalli",
  "Begur",
  "Kadugodi",
  "Attibele",
  "Anekal",
  "Chandapura",
  "Devanahalli",
  "Vidyaranyapura",
  "Sahakar Nagar",
  "Ulsoor",
  "Frazer Town",
  "Cooke Town",
  "Richmond Town",
  "Shivajinagar",
  "Banaswadi",
  "CV Raman Nagar",
  "Brookefield",
  "Kundalahalli",
  "Varthur",
  "Kasavanahalli",
  "Hosur Road",
  "Silk Board",
  "Old Airport Road",
  "Manyata Tech Park",
  "Electronic City Phase 2",
  "Hoodi",
  "Kanakapura Road",
  "Uttarahalli",
  "Hulimavu",
  "Arekere",
  "Gottigere",
  "Sanjay Nagar",
  "Sadashivanagar",
  "Vasanth Nagar",
  "Jakkur",
  "Hosa Road",
  "Singasandra",
  "Bommasandra",
  "Jigani",
  "Carmelaram",
  "Ramamurthy Nagar",
  "Kammanahalli",
  "Kasturi Nagar",
  "Hoskote",
  "Whitefield Hope Farm",
  "Sarjapur",
  "Bilekahalli",
  "Konanakunte",
  "Doddaballapur Road",
  "Hennur Road",
  "Kaggadasapura",
  "Marathahalli Outer Ring Road",
  "Electronics City Phase 1",
  "Talaghattapura",
  "Subramanyapura",
  "Vijayanagar Bengaluru",
];

const mysuruAreas = [
  "Vijayanagar",
  "Gokulam",
  "Jayalakshmipuram",
  "Kuvempunagar",
  "Hebbal",
  "Bogadi",
  "Saraswathipuram",
  "Nazarbad",
  "Siddhartha Layout",
  "Siddarthanagar",
  "Lakshmipuram",
  "Yadavagiri",
  "Metagalli",
  "Bannimantap",
  "KC Layout",
  "Hootagalli",
  "Vontikoppal",
  "Rajarajeshwari Nagar Mysuru",
  "Chamundi Hill Area",
  "Nanjangud Road",
  "JP Nagar Mysuru",
  "Chamrajpura",
  "Brindavan Extension",
  "Dattagalli",
  "Alanahalli",
  "Hinkal",
  "NR Mohalla",
  "Rajiv Nagar Mysuru",
  "Srirampura Mysuru",
  "Hebbal Industrial Area",
  "Ramakrishnanagar",
  "Vidyaranyapuram",
  "Tilak Nagar Mysuru",
  "Ashokapuram",
  "Udayagiri",
  "Gangotri Layout",
  "Vijayanagar 2nd Stage Mysuru",
  "Vijayanagar 4th Stage Mysuru",
  "Sharadadevi Nagar",
  "Kalidasa Road",
  "Vivekananda Nagar Mysuru",
  "Paduvarahalli",
  "Cheluvamba Agrahara",
  "Mandi Mohalla",
  "Kesare",
  "Bamboo Bazaar",
  "Ittigegud",
  "Krishnamurthypuram",
];

function build(names: string[], citySlug: string, cityName: string): Area[] {
  return names.map((name, i) => ({
    slug: slugify(name),
    name,
    citySlug,
    cityName,
    rank: i + 1,
  }));
}

// Build the combined list, then guarantee globally-unique slugs. Some area
// names exist in both cities (e.g. "Vijayanagar", "Hebbal"); without this the
// later (Mysuru) entry would silently shadow the earlier (Bengaluru) one in the
// lookup Map, making those Bengaluru pages unreachable. The first occurrence
// keeps the clean slug; later duplicates are suffixed with their city slug.
function dedupeSlugs(list: Area[]): Area[] {
  const used = new Set<string>();
  for (const a of list) {
    if (used.has(a.slug)) {
      a.slug = `${a.slug}-${a.citySlug}`;
    }
    used.add(a.slug);
  }
  return list;
}

export const areas: Area[] = dedupeSlugs([
  ...build(bengaluruAreas, "bengaluru", "Bengaluru"),
  ...build(mysuruAreas, "mysuru", "Mysuru"),
]);

export const areaBySlug = new Map(areas.map((a) => [a.slug, a]));

/**
 * Whether an area hub page (/areas/{slug}) should be indexed. Bengaluru is the
 * priority city, so a deeper set of its areas are indexed than Mysuru's.
 * Shared by the area page metadata and the sitemap so they never disagree.
 */
export function isAreaHubIndexable(area: Area): boolean {
  const cap =
    INDEXABILITY.areaHubRankCap[
      area.citySlug as keyof typeof INDEXABILITY.areaHubRankCap
    ];
  return area.rank <= cap;
}

export function getArea(slug: string): Area | undefined {
  return areaBySlug.get(slug);
}

export function areasByCity(citySlug: string): Area[] {
  return areas.filter((a) => a.citySlug === citySlug);
}

/** Nearby areas = other areas in the same city, ordered by rank proximity. */
export function nearbyAreas(area: Area, count = 8): Area[] {
  const sameCity = areasByCity(area.citySlug).filter(
    (a) => a.slug !== area.slug
  );
  sameCity.sort(
    (a, b) => Math.abs(a.rank - area.rank) - Math.abs(b.rank - area.rank)
  );
  return sameCity.slice(0, count);
}

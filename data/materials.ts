// Service-specific materials, keyed by category slug.
export const materialsByCategory: Record<string, string[]> = {
  "invisible-grills": [
    "Marine-grade stainless steel cable (SS 316)",
    "Nylon-coated high-tension wire",
    "Rust-resistant aluminium channels",
    "Powder-coated fittings and end caps",
    "Heavy-duty clamps and fasteners",
    "Spacer clips for uniform wire gaps",
  ],
  "safety-nets": [
    "UV-stabilized HDPE net",
    "High-density nylon net",
    "Weather-resistant braided rope",
    "Corrosion-free hooks and anchors",
    "Stainless steel J-hooks",
    "Strong wall-fixing screws and clamps",
  ],
  "balcony-nets": [
    "Transparent UV-treated nylon net",
    "Knotless HDPE net",
    "Stainless steel hooks",
    "Nylon binding rope",
    "Rust-proof eye bolts",
    "Discreet wall anchors",
  ],
  "bird-nets": [
    "UV-stabilized HDPE bird net",
    "Knotted nylon net",
    "Weather-resistant nylon rope",
    "Stainless steel hooks",
    "Corrosion-free fasteners",
    "Tensioning clips",
  ],
  "pigeon-nets": [
    "UV-treated transparent nylon net",
    "High-strength HDPE net",
    "Stainless steel hooks and screws",
    "Nylon tying rope",
    "Rust-proof anchors",
    "Edge tensioning wire",
  ],
  "cloth-hangers": [
    "Stainless steel drying rods",
    "Smooth pulley system",
    "Powder-coated wall brackets",
    "Heavy-duty ceiling brackets",
    "Rust-proof nylon rope",
    "Locking mechanism and cleat",
  ],
  "sports-nets": [
    "Heavy-duty HDPE net",
    "High-strength nylon net",
    "Braided boundary rope",
    "Galvanised support poles",
    "Outdoor weather-resistant material",
    "Strong ground anchors",
  ],
  "bird-spikes": [
    "Stainless steel spikes (SS 304)",
    "UV-resistant polycarbonate base",
    "Weatherproof adhesive",
    "Screw-fixing option",
    "Flexible mounting strips",
    "Anti-bird protection system",
  ],
};

export function getMaterials(categorySlug: string): string[] {
  return materialsByCategory[categorySlug] ?? materialsByCategory["safety-nets"];
}

import { CheckIcon } from "./icons";

const defaultBadges = [
  "Certified Installation",
  "Warranty Support",
  "Premium Materials",
  "Fast Installation",
  "Affordable Pricing",
  "Free Inspection",
];

export function TrustBadges({
  badges = defaultBadges,
  light = false,
}: {
  badges?: string[];
  light?: boolean;
}) {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {badges.map((b) => (
        <li
          key={b}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
            light
              ? "bg-white/10 text-ivory backdrop-blur"
              : "bg-white text-charcoal shadow-soft"
          }`}
        >
          <CheckIcon className={`h-3.5 w-3.5 ${light ? "text-gold-light" : "text-gold-dark"}`} />
          {b}
        </li>
      ))}
    </ul>
  );
}

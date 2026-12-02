import {
  ShieldIcon,
  CheckIcon,
  ClockIcon,
  StarIcon,
} from "./icons";

const reasons = [
  { title: "Certified Technicians", desc: "Trained, experienced installers for safe and precise work." },
  { title: "Quality Materials", desc: "Marine-grade steel, UV-stabilized nets and rust-proof fittings." },
  { title: "Professional Installation", desc: "Clean, gap-free fixing with attention to every detail." },
  { title: "Fast Service", desc: "Quick scheduling and prompt completion with minimal disruption." },
  { title: "Affordable Pricing", desc: "Transparent, itemised quotes with no hidden charges." },
  { title: "Warranty Support", desc: "Dependable after-sales support based on chosen materials." },
  { title: "Customer Satisfaction", desc: "Hundreds of happy families across Bengaluru and Mysuru." },
  { title: "Safety First Approach", desc: "Every solution is engineered around family safety." },
];

export function WhyChooseUs() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {reasons.map((r, i) => (
        <div key={r.title} className="card card-hover p-6">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold/10 text-gold-dark">
            {[<ShieldIcon key="s" className="h-5 w-5" />, <CheckIcon key="c" className="h-5 w-5" />, <ClockIcon key="cl" className="h-5 w-5" />, <StarIcon key="st" className="h-5 w-5" />][i % 4]}
          </span>
          <h3 className="mt-4 font-heading text-base font-bold text-charcoal">
            {r.title}
          </h3>
          <p className="mt-1.5 text-sm text-charcoal/70">{r.desc}</p>
        </div>
      ))}
    </div>
  );
}

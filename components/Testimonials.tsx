import { StarIcon } from "./icons";
import type { Testimonial } from "@/data/testimonials";

export function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((t, i) => (
        <figure key={i} className="card flex h-full flex-col p-5">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full gold-gradient font-heading text-sm font-bold text-charcoal">
              {t.initials}
            </span>
            <div>
              <figcaption className="font-heading text-sm font-bold text-charcoal">
                {t.name}
              </figcaption>
              <p className="text-xs text-charcoal/60">
                {t.area}, {t.city}
              </p>
            </div>
          </div>
          <div className="mt-3 flex gap-0.5 text-gold">
            {Array.from({ length: 5 }).map((_, s) => (
              <StarIcon key={s} className={`h-4 w-4 ${s < t.rating ? "text-gold" : "text-charcoal/15"}`} />
            ))}
          </div>
          <blockquote className="mt-3 flex-1 text-sm text-charcoal/75">
            “{t.text}”
          </blockquote>
          <p className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-charcoal/40">
            Customer feedback
          </p>
        </figure>
      ))}
    </div>
  );
}

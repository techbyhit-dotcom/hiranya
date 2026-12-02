import Link from "next/link";
import type { LinkItem } from "@/lib/internalLinks";
import { ArrowRight } from "./icons";

export function LinkGrid({
  title,
  links,
  columns = 3,
}: {
  title: string;
  links: LinkItem[];
  columns?: number;
}) {
  if (!links.length) return null;
  return (
    <div>
      <h2 className="font-heading text-xl font-bold text-charcoal">{title}</h2>
      <div
        className={`mt-4 grid gap-2.5 ${
          columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {links.map((l) => (
          <Link
            key={l.href + l.label}
            href={l.href}
            className="group flex items-center justify-between gap-2 rounded-xl border border-charcoal/10 bg-white px-4 py-3 text-sm font-medium text-charcoal/80 transition hover:border-gold hover:text-gold-dark"
          >
            <span className="truncate">{l.label}</span>
            <ArrowRight className="h-4 w-4 shrink-0 text-charcoal/30 transition group-hover:translate-x-0.5 group-hover:text-gold-dark" />
          </Link>
        ))}
      </div>
    </div>
  );
}

export function LinkChips({ title, links }: { title: string; links: LinkItem[] }) {
  if (!links.length) return null;
  return (
    <div>
      <h2 className="font-heading text-xl font-bold text-charcoal">{title}</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {links.map((l) => (
          <Link
            key={l.href + l.label}
            href={l.href}
            className="rounded-full border border-charcoal/10 bg-white px-4 py-2 text-sm text-charcoal/75 transition hover:border-gold hover:text-gold-dark"
          >
            {l.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

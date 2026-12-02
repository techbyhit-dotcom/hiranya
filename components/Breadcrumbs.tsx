import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export interface Crumb {
  name: string;
  url: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <>
      <nav aria-label="Breadcrumb" className="container-px py-3">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-charcoal/60">
          {items.map((item, i) => {
            const last = i === items.length - 1;
            return (
              <li key={item.url} className="flex items-center gap-1.5">
                {last ? (
                  <span className="font-semibold text-charcoal/80" aria-current="page">
                    {item.name}
                  </span>
                ) : (
                  <Link href={item.url} className="hover:text-gold-dark">
                    {item.name}
                  </Link>
                )}
                {!last && <span className="text-charcoal/30">/</span>}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={{ "@context": "https://schema.org", ...breadcrumbSchema(items) }} />
    </>
  );
}

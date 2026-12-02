import Link from "next/link";
import { cities } from "@/data/cities";
import { areasByCity } from "@/data/areas";
import { primaryLocations } from "@/data/locations";
import { siteConfig } from "@/lib/config";
import { AREAS_SERVED_PREVIEW } from "@/lib/seoConfig";
import { MapPinIcon } from "./icons";
import { CallButton, WhatsAppButton } from "./CTAButtons";

/**
 * Site-wide "Areas We Serve" — Karnataka regional city hubs + Bengaluru & Mysuru areas.
 */
export function AreasServed() {
  return (
    <section className="border-t border-charcoal/10 bg-cream/40">
      <div className="container-px py-12">
        <div className="text-center">
          <span className="eyebrow">Areas We Serve</span>
          <h2 className="mt-3 font-heading text-2xl font-bold text-charcoal sm:text-3xl">
            Safety Nets &amp; Invisible Grills Across Karnataka
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-charcoal/70">
            Serving Hosapete (Hospet), Hubballi (Hubli), Dharwad, Ballari (Bellary), Koppal, Gangavathi, Sandur, Bengaluru &amp; Mysuru with on-site measurement.
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-charcoal/10 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <MapPinIcon className="h-5 w-5 shrink-0 text-gold-dark" />
              <h3 className="font-heading text-lg font-bold text-charcoal">
                North &amp; Central Karnataka Hubs
              </h3>
            </div>
            <Link
              href="/locations"
              prefetch={false}
              className="text-sm font-semibold text-gold-dark hover:underline"
            >
              View all Karnataka locations →
            </Link>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {primaryLocations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                prefetch={false}
                className="rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1.5 text-xs font-semibold text-charcoal transition hover:bg-gold"
              >
                {loc.displayName}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {cities.map((city) => {
            const preview = areasByCity(city.slug).filter(
              (a) => a.rank <= AREAS_SERVED_PREVIEW
            );
            return (
            <div key={city.slug}>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <MapPinIcon className="h-5 w-5 shrink-0 text-gold-dark" />
                <h3 className="font-heading text-lg font-bold text-charcoal">
                  {city.name}
                </h3>
                <Link
                  href={`/cities/${city.slug}`}
                  prefetch={false}
                  className="text-sm font-semibold text-gold-dark hover:underline"
                >
                  View city hub →
                </Link>
              </div>
              <div className="mt-4 flex max-w-full flex-wrap gap-1.5">
                {preview.map((a) => (
                  <Link
                    key={a.slug}
                    href={`/areas/${a.slug}`}
                    prefetch={false}
                    className="rounded-full border border-charcoal/10 bg-white px-3 py-1.5 text-xs text-charcoal/75 transition hover:border-gold hover:text-gold-dark"
                  >
                    {a.name}
                  </Link>
                ))}
                <Link
                  href="/areas"
                  prefetch={false}
                  className="rounded-full border border-gold/30 bg-gold/5 px-3 py-1.5 text-xs font-semibold text-gold-dark transition hover:bg-gold/10"
                >
                  View all areas →
                </Link>
              </div>
            </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 rounded-2xl bg-charcoal px-6 py-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="font-heading text-base font-bold text-ivory sm:text-lg">
            Get a Free Site Inspection Today
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            <CallButton label={`Call ${siteConfig.phoneDisplay}`} />
            <WhatsAppButton message="Hello Hiranya Enterprises, I would like a free site inspection." />
          </div>
        </div>
      </div>
    </section>
  );
}

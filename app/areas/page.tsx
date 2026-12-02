import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { CTABand } from "@/components/CTABand";
import { buildMetadata } from "@/lib/metadata";
import { cities } from "@/data/cities";
import { areasByCity } from "@/data/areas";
import { primaryLocations } from "@/data/locations";
import { siteConfig } from "@/lib/config";
import { MapPinIcon } from "@/components/icons";

export const metadata: Metadata = buildMetadata({
  title: `Areas We Serve | Bengaluru & Mysuru | ${siteConfig.name}`,
  description:
    "We serve 90+ areas across Bengaluru and Mysuru with premium invisible grills, safety nets and bird protection. Find your area.",
  path: "/areas",
});

export default function AreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Areas We Serve"
        title="Serving 90+ areas across Karnataka"
        subtitle="Find premium invisible grills, safety nets and bird protection in your neighbourhood."
        crumbs={[
          { name: "Home", url: "/" },
          { name: "Areas We Serve", url: "/areas" },
        ]}
      />
      <section className="section">
        <div className="container-px space-y-12">
          <div className="rounded-2xl border border-charcoal/10 bg-cream/60 p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <MapPinIcon className="h-5 w-5 text-gold-dark" />
                <h2 className="font-heading text-xl font-bold">
                  Hosapete, Hubballi, Dharwad, Ballari &amp; Surrounding Towns
                </h2>
              </div>
              <Link href="/locations" className="text-sm font-semibold text-gold-dark hover:underline">
                View regional directory →
              </Link>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
              {primaryLocations.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="rounded-xl border border-charcoal/10 bg-white px-4 py-3 text-sm font-medium text-charcoal/85 transition hover:border-gold hover:text-gold-dark"
                >
                  {loc.displayName}
                </Link>
              ))}
            </div>
          </div>

          {cities.map((city) => (
            <div key={city.slug}>
              <div className="mb-5 flex items-center gap-2">
                <MapPinIcon className="h-5 w-5 text-gold-dark" />
                <h2 className="font-heading text-2xl font-bold">{city.name}</h2>
                <Link href={`/cities/${city.slug}`} className="ml-2 text-sm font-semibold text-gold-dark hover:underline">
                  View city hub →
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
                {areasByCity(city.slug).map((a) => (
                  <Link
                    key={a.slug}
                    href={`/areas/${a.slug}`}
                    className="rounded-xl border border-charcoal/10 bg-white px-4 py-3 text-sm font-medium text-charcoal/80 transition hover:border-gold hover:text-gold-dark"
                  >
                    {a.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <CTABand />
    </>
  );
}

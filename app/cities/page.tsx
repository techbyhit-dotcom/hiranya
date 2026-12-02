import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SmartImage } from "@/components/SmartImage";
import { CTABand } from "@/components/CTABand";
import { buildMetadata } from "@/lib/metadata";
import { cities } from "@/data/cities";
import { areasByCity } from "@/data/areas";
import { primaryLocations } from "@/data/locations";
import { heroImage } from "@/lib/imageMap";
import { siteConfig } from "@/lib/config";
import { ArrowRight, MapPinIcon } from "@/components/icons";

export const metadata: Metadata = buildMetadata({
  title: `Cities We Serve | Bengaluru & Mysuru | ${siteConfig.name}`,
  description:
    "Hiranya Enterprises serves Bengaluru and Mysuru with premium invisible grills, safety nets and bird protection. Explore services by city.",
  path: "/cities",
});

export default function CitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Cities"
        title="Cities we serve"
        subtitle="Local teams and fast service across Karnataka's major cities."
        crumbs={[
          { name: "Home", url: "/" },
          { name: "Cities", url: "/cities" },
        ]}
      />
      <section className="section">
        <div className="container-px grid gap-8 lg:grid-cols-2">
          {cities.map((city) => (
            <div key={city.slug} className="card overflow-hidden">
              <SmartImage
                src={heroImage("invisible-grills", `city-${city.slug}`)}
                alt={`Services in ${city.name}`}
                ratioClass="aspect-[16/9]"
                rounded="rounded-none"
              />
              <div className="p-6">
                <div className="flex items-center gap-2">
                  <MapPinIcon className="h-5 w-5 text-gold-dark" />
                  <h2 className="font-heading text-xl font-bold">{city.name}</h2>
                </div>
                <p className="mt-2 text-sm text-charcoal/70">{city.intro}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {areasByCity(city.slug).slice(0, 8).map((a) => (
                    <Link key={a.slug} href={`/areas/${a.slug}`} className="rounded-full bg-cream px-3 py-1.5 text-xs text-charcoal/70 hover:bg-gold hover:text-charcoal">
                      {a.name}
                    </Link>
                  ))}
                </div>
                <Link href={`/cities/${city.slug}`} className="btn-dark mt-5">
                  Explore {city.name} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="container-px mt-10">
          <div className="card p-6">
            <h2 className="font-heading text-xl font-bold text-charcoal">
              North &amp; Central Karnataka City Hubs
            </h2>
            <p className="mt-1 text-sm text-charcoal/70">
              Dedicated landing pages for Hosapete (Hospet), Hubballi (Hubli), Dharwad, Ballari (Bellary), Koppal, Gangavathi and Sandur:
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {primaryLocations.map((loc) => (
                <Link key={loc.slug} href={`/locations/${loc.slug}`} className="btn-outline px-4 py-2 text-xs">
                  {loc.displayName} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ))}
              <Link href="/locations" className="btn-dark px-4 py-2 text-xs">
                All Regional Locations <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <CTABand />
    </>
  );
}

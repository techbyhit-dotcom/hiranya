import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { CTABand } from "@/components/CTABand";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { primaryLocations, curatedLocalitiesForCity } from "@/data/locations";
import { cities } from "@/data/cities";
import { siteConfig } from "@/lib/config";
import { graph, webPageSchema, breadcrumbSchema } from "@/lib/schema";
import { ArrowRight, MapPinIcon } from "@/components/icons";

export const metadata: Metadata = buildMetadata({
  title: `Locations We Serve Across Karnataka | ${siteConfig.name}`,
  description:
    "Explore safety nets and invisible grill installation across Hosapete (Hospet), Hubballi (Hubli), Dharwad, Ballari (Bellary), Koppal, Gangavathi, Sandur, Bengaluru and Mysuru.",
  path: "/locations",
});

export default function LocationsIndexPage() {
  const crumbs = [
    { name: "Home", url: "/" },
    { name: "Locations", url: "/locations" },
  ];

  const schema = graph(
    webPageSchema({
      url: `${siteConfig.url}/locations`,
      name: "Karnataka Service Locations",
      description:
        "Complete Karnataka service directory covering Hosapete, Hubballi, Dharwad, Ballari, Koppal, Gangavathi, Sandur, Bengaluru and Mysuru.",
    }),
    breadcrumbSchema(crumbs)
  );

  return (
    <>
      <JsonLd data={schema} id="locations-index-schema" />
      <PageHero
        eyebrow="Karnataka Coverage"
        title="Safety Nets & Invisible Grills Across Karnataka"
        subtitle="Dedicated city and locality pages for Hosapete (Hospet), Hubballi (Hubli), Dharwad, Ballari (Bellary), Koppal, Gangavathi, Sandur, Bengaluru and Mysuru."
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container-px space-y-10">
          <div className="grid gap-6 md:grid-cols-2">
            {primaryLocations.map((loc) => {
              const localities = curatedLocalitiesForCity(loc.slug);
              return (
                <article key={loc.slug} className="card p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
                        {loc.district} District • PIN {loc.pinCodes.join(", ")}
                      </span>
                      <h2 className="mt-1 font-heading text-2xl font-bold text-charcoal">
                        <Link
                          href={`/locations/${loc.slug}`}
                          className="hover:text-gold-dark"
                        >
                          {loc.displayName}
                        </Link>
                      </h2>
                    </div>
                    <MapPinIcon className="h-5 w-5 shrink-0 text-gold-dark" />
                  </div>
                  <p className="mt-3 text-sm text-charcoal/75">
                    {loc.heroSubtitle}
                  </p>

                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/60">
                      City Service Pages
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {loc.cityServices.map((cs) => (
                        <Link
                          key={cs.serviceSlug}
                          href={`/locations/${loc.slug}/${cs.serviceSlug}`}
                          className="rounded-full border border-charcoal/10 bg-cream/60 px-3 py-1 text-xs font-medium text-charcoal/85 hover:border-gold hover:text-gold-dark"
                        >
                          {cs.serviceName}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {localities.length > 0 && (
                    <div className="mt-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/60">
                        Key Localities
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {localities.map((sub) => (
                          <Link
                            key={sub.slug}
                            href={`/locations/${loc.slug}/${sub.slug}`}
                            className="rounded-full border border-charcoal/10 bg-white px-2.5 py-1 text-xs text-charcoal/75 hover:border-gold hover:text-gold-dark"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-5">
                    <Link href={`/locations/${loc.slug}`} className="btn-dark">
                      Explore {loc.name} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="rounded-2xl border border-charcoal/10 bg-cream/50 p-6">
            <h2 className="font-heading text-xl font-bold text-charcoal">
              Bengaluru &amp; Mysuru City Hubs
            </h2>
            <p className="mt-1 text-sm text-charcoal/70">
              Also serving 130+ residential localities across Bengaluru and Mysuru:
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {cities.map((c) => (
                <Link key={c.slug} href={`/cities/${c.slug}`} className="btn-outline">
                  {c.name} City Hub <ArrowRight className="h-4 w-4" />
                </Link>
              ))}
              <Link href="/areas" className="btn-outline">
                Bengaluru &amp; Mysuru Areas Directory <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ServiceCard } from "@/components/ServiceCard";
import { FAQAccordionLazy } from "@/components/LazySections";
import { CTABand } from "@/components/CTABand";
import { SectionHeader } from "@/components/Section";
import { JsonLd } from "@/components/JsonLd";
import { stateHubMetadata } from "@/lib/hubSeo";
import { cities } from "@/data/cities";
import { areasByCity } from "@/data/areas";
import { primaryLocations } from "@/data/locations";
import { featuredServices } from "@/data/services";
import { categories } from "@/data/categories";
import { generateFaqs } from "@/data/faqs";
import {
  graph,
  faqSchema,
  breadcrumbSchema,
  localBusinessSchema,
  webPageSchema,
} from "@/lib/schema";
import { siteConfig } from "@/lib/config";
import { ArrowRight, MapPinIcon } from "@/components/icons";

const STATE = { slug: "karnataka", name: "Karnataka" };

/** 24h ISR — keep in sync with lib/seoConfig.ts REVALIDATE_SECONDS */
export const revalidate = 86400;

export function generateStaticParams() {
  return [{ state: STATE.slug }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string }>;
}): Promise<Metadata> {
  const { state } = await params;
  if (state !== STATE.slug)
    return { title: "Not found", robots: { index: false } };
  return stateHubMetadata(STATE.name, STATE.slug);
}

export default async function StatePage({
  params,
}: {
  params: Promise<{ state: string }>;
}) {
  const { state } = await params;
  if (state !== STATE.slug) notFound();

  const crumbs = [
    { name: "Home", url: "/" },
    { name: STATE.name, url: `/states/${STATE.slug}` },
  ];
  const faqs = generateFaqs(
    {
      service: "invisible grills and safety nets",
      serviceTitle: "Invisible Grills & Safety Nets",
      location: STATE.name,
      materialLine: "marine-grade stainless steel cable",
      seed: "state-karnataka",
    },
    14
  );

  const schema = graph(
    webPageSchema({
      url: `${siteConfig.url}/states/${STATE.slug}`,
      name: `Services in ${STATE.name}`,
      description: `Invisible grills and safety nets across ${STATE.name}`,
    }),
    localBusinessSchema(),
    faqSchema(faqs),
    breadcrumbSchema(crumbs)
  );

  return (
    <>
      <JsonLd data={schema} id="state-schema" />
      <PageHero
        eyebrow="State"
        title={`Safety Nets & Invisible Grills across ${STATE.name}`}
        subtitle={`Serving Hosapete, Hubballi, Dharwad, Ballari, Koppal, Gangavathi, Sandur, Bengaluru and Mysuru with custom safety nets, invisible grills and bird protection.`}
        crumbs={crumbs}
      />

      {/* North & Central Karnataka Hubs */}
      <section className="section pb-0">
        <div className="container-px">
          <SectionHeader
            eyebrow="Regional Hubs"
            title="North & Central Karnataka Cities"
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {primaryLocations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="card card-hover p-5"
              >
                <div className="flex items-center gap-2">
                  <MapPinIcon className="h-4 w-4 text-gold-dark" />
                  <h3 className="font-heading text-base font-bold">{loc.displayName}</h3>
                </div>
                <p className="mt-1.5 text-xs text-charcoal/70">
                  {loc.district} District • PIN {loc.pinCodes.join(", ")}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Cities */}
      <section className="section">
        <div className="container-px">
          <SectionHeader eyebrow="Cities" title={`Cities we serve in ${STATE.name}`} />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {cities.map((city) => (
              <div key={city.slug} className="card p-6">
                <div className="flex items-center gap-2">
                  <MapPinIcon className="h-5 w-5 text-gold-dark" />
                  <h3 className="font-heading text-xl font-bold">{city.name}</h3>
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
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section bg-cream/50">
        <div className="container-px">
          <SectionHeader eyebrow="Services" title="Our most popular services" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.slice(0, 9).map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <Link key={cat.slug} href={`/categories/${cat.slug}`} className="btn-outline px-4 py-2 text-xs">
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-px">
          <SectionHeader eyebrow="FAQ" title={`FAQs about our ${STATE.name} services`} />
          <div className="mt-10">
            <FAQAccordionLazy faqs={faqs} />
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}

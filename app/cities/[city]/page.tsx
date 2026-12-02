import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ServiceCard } from "@/components/ServiceCard";
import { FAQAccordionLazy, ContactFormLazy } from "@/components/LazySections";
import { CTABand } from "@/components/CTABand";
import { SectionHeader } from "@/components/Section";
import { Testimonials } from "@/components/Testimonials";
import { JsonLd } from "@/components/JsonLd";
import { cityHubMetadata } from "@/lib/hubSeo";
import { cities, getCity } from "@/data/cities";
import { areasByCity } from "@/data/areas";
import { featuredServices, services } from "@/data/services";
import { categories } from "@/data/categories";
import { generateFaqs } from "@/data/faqs";
import { testimonialsFor } from "@/data/testimonials";
import {
  graph,
  faqSchema,
  breadcrumbSchema,
  localBusinessSchema,
  webPageSchema,
} from "@/lib/schema";
import { siteConfig } from "@/lib/config";
import { ArrowRight } from "@/components/icons";
import { BANGALORE_ZONES } from "@/lib/bangaloreSeo";
import { getArea } from "@/data/areas";

const serviceNames = services.map((s) => s.name);

/** 24h ISR — keep in sync with lib/seoConfig.ts REVALIDATE_SECONDS */
export const revalidate = 86400;

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const c = getCity(city);
  if (!c) return { title: "Not found", robots: { index: false } };
  return cityHubMetadata(c);
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const c = getCity(city);
  if (!c) notFound();

  const areas = areasByCity(c.slug);
  const crumbs = [
    { name: "Home", url: "/" },
    { name: "Cities", url: "/cities" },
    { name: c.name, url: `/cities/${c.slug}` },
  ];
  const faqs = generateFaqs(
    {
      service: "invisible grills and safety nets",
      serviceTitle: "Invisible Grills & Safety Nets",
      location: c.name,
      materialLine: "marine-grade stainless steel cable",
      seed: `city-${c.slug}`,
    },
    14
  );
  const reviews = testimonialsFor(c.slug.length % 8, 4);

  const schema = graph(
    webPageSchema({
      url: `${siteConfig.url}/cities/${c.slug}`,
      name: `Services in ${c.name}`,
      description: `Invisible grills and safety nets in ${c.name}`,
    }),
    localBusinessSchema({ areaName: c.name, geo: c.geo }),
    faqSchema(faqs),
    breadcrumbSchema(crumbs)
  );

  return (
    <>
      <JsonLd data={schema} id="city-schema" />
      <PageHero
        eyebrow={`${c.state} • City`}
        title={`Invisible Grills & Safety Nets in ${c.name}`}
        subtitle={c.intro}
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container-px">
          <SectionHeader
            eyebrow="Our Services"
            title={`Services available in ${c.name}`}
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.slice(0, 9).map((s) => (
              <ServiceCard
                key={s.slug}
                service={s}
                href={`/${s.slug}-${c.slug}`}
                locationName={c.name}
              />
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

      {/* Local content */}
      <section className="section bg-cream/50">
        <div className="container-px grid gap-10 lg:grid-cols-2">
          <div className="prose-section">
            <h2 className="font-heading text-2xl font-bold">
              {c.slug === "bengaluru"
                ? "Trusted safety solutions across Bengaluru (Bangalore)"
                : `Trusted safety solutions across ${c.name}`}
            </h2>
            <p className="mt-4">
              Hiranya Enterprises serves homes, apartments, villas and
              commercial properties throughout {c.name}
              {c.slug === "bengaluru" ? " (Bangalore)" : ""}. Whether you need
              near-invisible balcony grills, child and pet safety nets or pigeon
              protection, our local team delivers premium materials and clean,
              professional installation.
            </p>
            <p>
              We offer a free site inspection across every neighbourhood in{" "}
              {c.name}
              {c.slug === "bengaluru" ? " (Bangalore)" : ""}, followed by a
              transparent, itemised quote. Call {siteConfig.phoneDisplay} to
              book your inspection today.
            </p>
            {c.slug === "bengaluru" && (
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {BANGALORE_ZONES.map((zone) => (
                  <div
                    key={zone.id}
                    className="rounded-xl border border-charcoal/10 bg-white p-4"
                  >
                    <h3 className="font-heading text-sm font-bold text-charcoal">
                      {zone.name}
                    </h3>
                    <p className="mt-1 text-xs text-charcoal/70">
                      {zone.summary}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {zone.topAreaSlugs.slice(0, 4).map((slug) => {
                        const areaObj = getArea(slug);
                        if (!areaObj) return null;
                        return (
                          <Link
                            key={slug}
                            href={`/areas/${slug}`}
                            className="rounded-full bg-cream px-2.5 py-1 text-[11px] font-medium text-charcoal/80 hover:bg-gold hover:text-charcoal"
                          >
                            {areaObj.name}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            <h3 className="font-heading text-lg font-bold">
              Popular areas in {c.name}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {areas.map((a) => (
                <Link
                  key={a.slug}
                  href={`/areas/${a.slug}`}
                  className="rounded-full border border-charcoal/10 bg-white px-3 py-1.5 text-xs text-charcoal/75 hover:border-gold hover:text-gold-dark"
                >
                  {a.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-px">
          <SectionHeader eyebrow="Reviews" title={`What ${c.name} customers say`} />
          <div className="mt-10">
            <Testimonials items={reviews} />
          </div>
        </div>
      </section>

      <section className="section bg-cream/50">
        <div className="container-px">
          <SectionHeader eyebrow="FAQ" title={`Common questions in ${c.name}`} />
          <div className="mt-10">
            <FAQAccordionLazy faqs={faqs} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-px grid gap-10 lg:grid-cols-2">
          <SectionHeader
            center={false}
            eyebrow="Get a Quote"
            title={`Book a free inspection in ${c.name}`}
            subtitle="Share your details and we'll reach out on WhatsApp with a quote."
          />
          <ContactFormLazy serviceOptions={serviceNames} defaultLocation={c.name} />
        </div>
      </section>

      <CTABand title={`Need safety solutions in ${c.name}?`} />
    </>
  );
}

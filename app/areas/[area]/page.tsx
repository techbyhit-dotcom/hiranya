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
import { areaHubMetadata } from "@/lib/hubSeo";
import { areas, getArea, nearbyAreas, isAreaHubIndexable } from "@/data/areas";
import { getCity } from "@/data/cities";
import { featuredServices, services } from "@/data/services";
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
import {
  getBangaloreAreaProfile,
  buildBangaloreAreaParagraphs,
  buildBangaloreAreaHighlights,
  buildBangaloreAreaFaqs,
} from "@/lib/bangaloreSeo";

const serviceNames = services.map((s) => s.name);

export const dynamicParams = true;
/** 24h ISR — keep in sync with lib/seoConfig.ts REVALIDATE_SECONDS */
export const revalidate = 86400;

export function generateStaticParams() {
  return areas.filter(isAreaHubIndexable).map((a) => ({ area: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ area: string }>;
}): Promise<Metadata> {
  const { area } = await params;
  const a = getArea(area);
  if (!a) return { title: "Not found", robots: { index: false } };
  return areaHubMetadata(a, isAreaHubIndexable(a));
}

export default async function AreaPage({
  params,
}: {
  params: Promise<{ area: string }>;
}) {
  const { area } = await params;
  const a = getArea(area);
  if (!a) notFound();

  const city = getCity(a.citySlug);
  const nearby = nearbyAreas(a, 10);
  const crumbs = [
    { name: "Home", url: "/" },
    { name: "Areas We Serve", url: "/areas" },
    { name: a.name, url: `/areas/${a.slug}` },
  ];
  const isBengaluru = a.citySlug === "bengaluru";
  const bangaloreProfile = isBengaluru
    ? getBangaloreAreaProfile(a.slug, a.name)
    : null;
  const bangaloreParagraphs = isBengaluru
    ? buildBangaloreAreaParagraphs(a.slug, a.name)
    : [];
  const bangaloreHighlights = isBengaluru
    ? buildBangaloreAreaHighlights(a.slug, a.name)
    : [];
  const bangaloreFaqs = isBengaluru
    ? buildBangaloreAreaFaqs(a.slug, a.name, "invisible grills and safety nets")
    : [];

  const baseFaqs = generateFaqs(
    {
      service: "invisible grills and safety nets",
      serviceTitle: "Invisible Grills & Safety Nets",
      location: a.name,
      materialLine: "marine-grade stainless steel cable",
      seed: `area-${a.slug}`,
    },
    isBengaluru ? 10 : 14
  );
  const faqs = [...baseFaqs, ...bangaloreFaqs];
  const reviews = testimonialsFor(a.rank % 8, 4);

  const schema = graph(
    webPageSchema({
      url: `${siteConfig.url}/areas/${a.slug}`,
      name: isBengaluru
        ? `Invisible Grills & Safety Nets in ${a.name}, Bengaluru (Bangalore)`
        : `Services in ${a.name}`,
      description: isBengaluru
        ? `Invisible grills, balcony safety nets, bird & pigeon nets and cloth hangers in ${a.name}, Bengaluru (Bangalore)`
        : `Invisible grills and safety nets in ${a.name}, ${a.cityName}`,
    }),
    localBusinessSchema({
      areaName: isBengaluru ? `${a.name}, Bengaluru` : a.name,
      geo: city?.geo,
    }),
    faqSchema(faqs),
    breadcrumbSchema(crumbs)
  );

  return (
    <>
      <JsonLd data={schema} id="area-schema" />
      <PageHero
        eyebrow={`${a.cityName} • Area`}
        title={`Invisible Grills & Safety Nets in ${a.name}`}
        subtitle={`Premium safety solutions for homes and apartments in ${a.name}, ${a.cityName}. Free site inspection and honest pricing.`}
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container-px">
          <SectionHeader
            eyebrow="Our Services"
            title={`Services available in ${a.name}`}
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.slice(0, 9).map((s) => (
              <ServiceCard
                key={s.slug}
                service={s}
                href={`/${s.slug}-${a.slug}`}
                locationName={a.name}
              />
            ))}
          </div>
          {featuredServices.length > 9 && (
            <div className="mt-8">
              <h3 className="text-center font-heading text-base font-bold text-charcoal">
                More safety services in {a.name}
              </h3>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {featuredServices.slice(9).map((s) => (
                  <Link
                    key={s.slug}
                    href={`/${s.slug}-${a.slug}`}
                    className="rounded-full border border-charcoal/10 bg-white px-3.5 py-1.5 text-xs font-medium text-charcoal/80 hover:border-gold hover:text-gold-dark"
                  >
                    {s.name} in {a.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section bg-cream/50">
        <div className="container-px grid gap-10 lg:grid-cols-2">
          <div className="prose-section">
            <h2 className="font-heading text-2xl font-bold">
              {isBengaluru
                ? `Invisible Grills & Safety Nets in ${a.name}, Bangalore`
                : `Local service in ${a.name}`}
            </h2>
            {isBengaluru ? (
              <>
                {bangaloreParagraphs.map((p, idx) => (
                  <p key={idx} className={idx === 0 ? "mt-4" : ""}>
                    {p}
                  </p>
                ))}
                {bangaloreProfile && (
                  <p className="text-sm text-charcoal/75">
                    <strong>Service Zone:</strong> {bangaloreProfile.zone.name}{" "}
                    — covering apartments, villas and commercial spaces near{" "}
                    {bangaloreProfile.corridors}.
                  </p>
                )}
              </>
            ) : (
              <>
                <p className="mt-4">
                  Hiranya Enterprises provides premium invisible grills, balcony
                  safety nets, bird and pigeon protection, cloth hangers and
                  more across {a.name} and the surrounding {a.cityName}{" "}
                  neighbourhoods.
                </p>
                <p>
                  Our local team offers free inspection, premium materials and
                  clean, professional installation. Call {siteConfig.phoneDisplay}{" "}
                  to get a quote for your home in {a.name}.
                </p>
              </>
            )}
          </div>
          <div>
            {isBengaluru && bangaloreHighlights.length > 0 && (
              <div className="mb-6 grid gap-3 sm:grid-cols-2">
                {bangaloreHighlights.map((h) => (
                  <div
                    key={h.title}
                    className="rounded-xl border border-charcoal/10 bg-white p-4"
                  >
                    <h3 className="font-heading text-sm font-bold text-charcoal">
                      {h.title}
                    </h3>
                    <p className="mt-1 text-xs text-charcoal/70">{h.detail}</p>
                  </div>
                ))}
              </div>
            )}
            <h3 className="font-heading text-lg font-bold">Nearby areas</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {nearby.map((n) => (
                <Link
                  key={n.slug}
                  href={`/areas/${n.slug}`}
                  className="rounded-full border border-charcoal/10 bg-white px-3 py-1.5 text-xs text-charcoal/75 hover:border-gold hover:text-gold-dark"
                >
                  {n.name}
                </Link>
              ))}
            </div>
            {city && (
              <Link href={`/cities/${city.slug}`} className="btn-outline mt-6">
                All services in {city.name}
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-px">
          <SectionHeader eyebrow="Reviews" title="What customers say" />
          <div className="mt-10">
            <Testimonials items={reviews} />
          </div>
        </div>
      </section>

      <section className="section bg-cream/50">
        <div className="container-px">
          <SectionHeader eyebrow="FAQ" title={`FAQs for ${a.name}`} />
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
            title={`Free inspection in ${a.name}`}
            subtitle="Tell us about your requirement and we'll respond on WhatsApp."
          />
          <ContactFormLazy serviceOptions={serviceNames} defaultLocation={a.name} />
        </div>
      </section>

      <CTABand title={`Need safety solutions in ${a.name}?`} />
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ServiceCard } from "@/components/ServiceCard";
import { FAQAccordionLazy } from "@/components/LazySections";
import { CTABand } from "@/components/CTABand";
import { LinkChips } from "@/components/LinkSections";
import { JsonLd } from "@/components/JsonLd";
import { categoryHubMetadata } from "@/lib/hubSeo";
import { categories, getCategory } from "@/data/categories";
import { servicesByCategory } from "@/data/services";
import { cities } from "@/data/cities";
import { generateFaqs } from "@/data/faqs";
import { getMaterials } from "@/data/materials";
import { graph, faqSchema, breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/config";

/** 24h ISR — keep in sync with lib/seoConfig.ts REVALIDATE_SECONDS */
export const revalidate = 86400;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) return { title: "Not found", robots: { index: false } };
  return categoryHubMetadata(cat);
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) notFound();

  const items = servicesByCategory(cat.slug);
  const materials = getMaterials(cat.slug);
  const crumbs = [
    { name: "Home", url: "/" },
    { name: "Categories", url: "/categories" },
    { name: cat.name, url: `/categories/${cat.slug}` },
  ];
  const faqs = generateFaqs(
    {
      service: cat.name.toLowerCase(),
      serviceTitle: cat.name,
      location: "",
      materialLine: materials[0],
      seed: `cat-${cat.slug}`,
    },
    12
  );

  const cityLinks = cities.flatMap((c) =>
    items.slice(0, 3).map((s) => ({
      label: `${s.name} in ${c.name}`,
      href: `/${s.slug}-${c.slug}`,
    }))
  );

  const schema = graph(
    webPageSchema({
      url: `${siteConfig.url}/categories/${cat.slug}`,
      name: cat.name,
      description: cat.description,
    }),
    faqSchema(faqs),
    breadcrumbSchema(crumbs)
  );

  return (
    <>
      <JsonLd data={schema} id="category-schema" />
      <PageHero
        eyebrow={cat.tagline}
        title={cat.name}
        subtitle={cat.description}
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container-px">
          <h2 className="mb-8 font-heading text-2xl font-bold">
            {cat.name} services
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream/50">
        <div className="container-px grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-2xl font-bold">Materials we use</h2>
            <ul className="mt-5 space-y-2.5">
              {materials.map((m) => (
                <li key={m} className="flex items-center gap-2.5 rounded-xl bg-white px-4 py-3 text-sm shadow-soft">
                  <span className="h-2 w-2 rounded-full bg-gold" /> {m}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <LinkChips title={`${cat.name} by city`} links={cityLinks} />
            <div className="mt-6 flex flex-wrap gap-2">
              {cities.map((c) => (
                <Link key={c.slug} href={`/cities/${c.slug}`} className="btn-outline px-4 py-2 text-xs">
                  All services in {c.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-px">
          <h2 className="mb-8 text-center font-heading text-2xl font-bold">
            {cat.name} FAQs
          </h2>
          <FAQAccordionLazy faqs={faqs} />
        </div>
      </section>

      <CTABand title={`Interested in ${cat.name}?`} />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { CTABand } from "@/components/CTABand";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { sitemapSections } from "@/lib/sitemapLinks";
import { graph, webPageSchema, breadcrumbSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = buildMetadata({
  title: `Sitemap | All Services & Locations | ${siteConfig.name}`,
  description:
    "Complete sitemap of Hiranya Enterprises - browse every service, city, area and service-location page for invisible grills, safety nets and bird protection in Bengaluru & Mysuru.",
  path: "/html-sitemap",
});

export default function SitemapPage() {
  const sections = sitemapSections();
  const crumbs = [
    { name: "Home", url: "/" },
    { name: "Sitemap", url: "/html-sitemap" },
  ];
  const schema = graph(
    webPageSchema({
      url: `${siteConfig.url}/html-sitemap`,
      name: "Sitemap",
      description: "All services, locations and pages of Hiranya Enterprises.",
    }),
    breadcrumbSchema(crumbs)
  );

  return (
    <>
      <JsonLd data={schema} id="sitemap-schema" />
      <PageHero
        eyebrow="Sitemap"
        title="Browse every page"
        subtitle="All services, cities, areas and service-location pages in one place."
        crumbs={crumbs}
      />

      <section className="section">
        <div className="container-px space-y-12">
          {sections.map((sec) => (
            <div key={sec.title}>
              <div className="flex items-center gap-3">
                <h2 className="font-heading text-xl font-bold text-charcoal">
                  {sec.title}
                </h2>
                <span className="rounded-full bg-gold/10 px-2.5 py-0.5 text-xs font-semibold text-gold-dark">
                  {sec.links.length}
                </span>
              </div>
              <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {sec.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="block truncate text-sm text-charcoal/75 transition hover:text-gold-dark"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <CTABand />
    </>
  );
}

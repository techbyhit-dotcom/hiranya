import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SmartImage } from "@/components/SmartImage";
import { CTABand } from "@/components/CTABand";
import { buildMetadata } from "@/lib/metadata";
import { categories } from "@/data/categories";
import { servicesByCategory } from "@/data/services";
import { firstImage } from "@/lib/imageMap";
import { siteConfig } from "@/lib/config";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = buildMetadata({
  title: `Service Categories | ${siteConfig.name}`,
  description:
    "Explore all service categories - invisible grills, safety nets, balcony nets, bird nets, pigeon nets, cloth hangers, sports nets and bird spikes.",
  path: "/categories",
});

export default function CategoriesPage() {
  const sorted = [...categories].sort((a, b) => a.priority - b.priority);
  return (
    <>
      <PageHero
        eyebrow="Categories"
        title="Browse by category"
        subtitle="Find the right safety solution for your home or business."
        crumbs={[
          { name: "Home", url: "/" },
          { name: "Categories", url: "/categories" },
        ]}
      />
      <section className="section">
        <div className="container-px grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className="card card-hover group overflow-hidden"
            >
              <SmartImage
                src={firstImage(cat.imageGroup)}
                alt={`${cat.name} by ${siteConfig.name}`}
                ratioClass="aspect-[16/10]"
                rounded="rounded-none"
              />
              <div className="p-5">
                <h2 className="font-heading text-lg font-bold group-hover:text-gold-dark">
                  {cat.name}
                </h2>
                <p className="mt-1.5 text-sm text-charcoal/70">{cat.description}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-gold-dark">
                  {servicesByCategory(cat.slug).length} services{" "}
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <CTABand />
    </>
  );
}

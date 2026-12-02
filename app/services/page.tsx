import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ServiceCard } from "@/components/ServiceCard";
import { CTABand } from "@/components/CTABand";
import { buildMetadata } from "@/lib/metadata";
import { categories } from "@/data/categories";
import { servicesByCategory } from "@/data/services";
import { siteConfig } from "@/lib/config";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = buildMetadata({
  title: `Our Services | Invisible Grills, Safety Nets & More | ${siteConfig.name}`,
  description:
    "Explore our complete range of services - invisible grills, safety nets, balcony nets, bird & pigeon nets, cloth hangers, sports nets and bird spikes across Bengaluru & Mysuru.",
  path: "/services",
});

export default function ServicesPage() {
  const sortedCats = [...categories].sort((a, b) => a.priority - b.priority);
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Complete home & building safety solutions"
        subtitle="Premium materials, certified installation and honest pricing across every service we offer."
        crumbs={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
        ]}
      />

      {sortedCats.map((cat, i) => {
        const items = servicesByCategory(cat.slug);
        return (
          <section key={cat.slug} className={`section ${i % 2 ? "bg-cream/50" : ""}`}>
            <div className="container-px">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="max-w-2xl">
                  <span className="eyebrow mb-3">{cat.tagline}</span>
                  <h2 className="text-2xl font-bold sm:text-3xl">{cat.name}</h2>
                  <p className="mt-2 text-charcoal/70">{cat.description}</p>
                </div>
                <Link href={`/categories/${cat.slug}`} className="btn-outline">
                  View {cat.name} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((s) => (
                  <ServiceCard key={s.slug} service={s} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <CTABand />
    </>
  );
}

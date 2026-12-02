import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SmartImage } from "@/components/SmartImage";
import { CTABand } from "@/components/CTABand";
import { buildMetadata } from "@/lib/metadata";
import { blogPosts } from "@/data/blog";
import { heroImage } from "@/lib/imageMap";
import { siteConfig } from "@/lib/config";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = buildMetadata({
  title: `Blog | Safety Tips & Guides | ${siteConfig.name}`,
  description:
    "Expert guides on invisible grills, safety nets, bird protection, child safety and home safety solutions for Bengaluru & Mysuru homes.",
  path: "/blog",
});

export default function BlogIndex() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Safety guides, tips & insights"
        subtitle="Practical advice to help you choose, install and maintain the right safety solutions for your home."
        crumbs={[
          { name: "Home", url: "/" },
          { name: "Blog", url: "/blog" },
        ]}
      />
      <section className="section">
        <div className="container-px grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((p) => (
            <article key={p.slug} className="card card-hover flex flex-col overflow-hidden">
              <Link href={`/blog/${p.slug}`}>
                <SmartImage
                  src={heroImage(p.imageGroup, p.slug)}
                  alt={p.title}
                  ratioClass="aspect-[16/10]"
                  rounded="rounded-none"
                />
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2 text-xs text-charcoal/50">
                  <span className="rounded-full bg-gold/10 px-2.5 py-1 font-semibold text-gold-dark">
                    {p.category}
                  </span>
                  <span>{p.readingTime}</span>
                </div>
                <h2 className="mt-3 font-heading text-lg font-bold leading-snug">
                  <Link href={`/blog/${p.slug}`} className="hover:text-gold-dark">
                    {p.title}
                  </Link>
                </h2>
                <p className="mt-2 flex-1 text-sm text-charcoal/70">{p.excerpt}</p>
                <Link
                  href={`/blog/${p.slug}`}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold-dark hover:gap-2"
                >
                  Read more <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CTABand />
    </>
  );
}

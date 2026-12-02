import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SmartImage } from "@/components/SmartImage";
import { FAQAccordionLazy } from "@/components/LazySections";
import { CTABand } from "@/components/CTABand";
import { JsonLd } from "@/components/JsonLd";
import { blogPostMetadata } from "@/lib/hubSeo";
import { blogPosts, getBlogPost } from "@/data/blog";
import { getService } from "@/data/services";
import { getPrimaryLocation } from "@/data/locations";
import { heroImage } from "@/lib/imageMap";
import { slugify } from "@/lib/slugify";
import {
  graph,
  faqSchema,
  breadcrumbSchema,
  blogPostingSchema,
} from "@/lib/schema";
import { siteConfig } from "@/lib/config";
import { ArrowRight } from "@/components/icons";

/** 24h ISR — keep in sync with lib/seoConfig.ts REVALIDATE_SECONDS */
export const revalidate = 86400;

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Not found", robots: { index: false } };
  return blogPostMetadata(post, heroImage(post.imageGroup, post.slug));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const crumbs = [
    { name: "Home", url: "/" },
    { name: "Blog", url: "/blog" },
    { name: post.title, url: `/blog/${post.slug}` },
  ];

  const image = heroImage(post.imageGroup, post.slug);
  const schema = graph(
    blogPostingSchema({
      title: post.title,
      description: post.description,
      slug: post.slug,
      date: post.date,
      image,
    }),
    faqSchema(post.faqs),
    breadcrumbSchema(crumbs)
  );

  return (
    <>
      <JsonLd data={schema} id="blog-schema" />
      <Breadcrumbs items={crumbs} />

      <article className="section pt-6">
        <div className="container-px">
          <div className="mx-auto max-w-3xl">
            <span className="rounded-full bg-gold/10 px-3 py-1 text-xs font-semibold text-gold-dark">
              {post.category}
            </span>
            <h1 className="mt-4 text-balance font-heading text-3xl font-extrabold leading-tight sm:text-4xl">
              {post.title}
            </h1>
            <div className="mt-3 flex items-center gap-3 text-sm text-charcoal/50">
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </time>
              <span>•</span>
              <span>{post.readingTime}</span>
            </div>
          </div>

          <div className="mx-auto mt-8 max-w-4xl">
            <SmartImage
              src={heroImage(post.imageGroup, post.slug)}
              alt={post.title}
              ratioClass="aspect-[16/9]"
              priority
            />
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl gap-10 lg:grid-cols-[1fr_280px]">
            <div className="min-w-0">
              <p className="text-lg text-charcoal/80">{post.excerpt}</p>
              {post.sections.map((s) => (
                <section key={s.heading} id={slugify(s.heading)} className="mt-8 scroll-mt-28">
                  <h2 className="font-heading text-2xl font-bold">{s.heading}</h2>
                  {s.paragraphs.map((p, i) => (
                    <p key={i} className="mt-3 text-charcoal/80">{p}</p>
                  ))}
                  {s.bullets && (
                    <ul className="mt-4 space-y-2">
                      {s.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-charcoal/80">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {/* FAQs */}
              <div className="mt-12">
                <h2 className="font-heading text-2xl font-bold">FAQs</h2>
                <div className="mt-5">
                  <FAQAccordionLazy faqs={post.faqs} />
                </div>
              </div>
            </div>

            {/* Sidebar: TOC + related */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="card p-5">
                <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-charcoal/60">
                  On this page
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm">
                  {post.sections.map((s) => (
                    <li key={s.heading}>
                      <a href={`#${slugify(s.heading)}`} className="text-charcoal/70 hover:text-gold-dark">
                        {s.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card mt-5 p-5">
                <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-charcoal/60">
                  Related services
                </h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {post.relatedServices.map((slug) => {
                    const s = getService(slug);
                    if (!s) return null;
                    return (
                      <li key={slug}>
                        <Link href={`/services/${s.slug}`} className="flex items-center gap-1 font-medium text-gold-dark hover:gap-2">
                          {s.name} <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
              {post.relatedLocations && post.relatedLocations.length > 0 && (
                <div className="card mt-5 p-5">
                  <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-charcoal/60">
                    Service Locations
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm">
                    {post.relatedLocations.map((locSlug) => {
                      const loc = getPrimaryLocation(locSlug);
                      if (!loc) return null;
                      return (
                        <li key={locSlug}>
                          <Link href={`/locations/${loc.slug}`} className="flex items-center gap-1 font-medium text-gold-dark hover:gap-2">
                            {loc.displayName} <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </div>
      </article>

      <CTABand />
    </>
  );
}

import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import { parseSlug, buildStaticSlugs } from "@/lib/routes";
import { buildPageContent, imageAlt } from "@/lib/seoContent";
import { buildMetadata } from "@/lib/metadata";
import { heroImage } from "@/lib/imageMap";
import { ServiceTemplate } from "@/components/ServiceTemplate";

export const dynamicParams = true;
/** 24h ISR — keep in sync with lib/seoConfig.ts REVALIDATE_SECONDS */
export const revalidate = 86400;

export function generateStaticParams() {
  return buildStaticSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = parseSlug(slug);
  if (!page) {
    return { title: "Page not found", robots: { index: false, follow: false } };
  }
  const c = buildPageContent(page);
  const path = page.type === "service" ? `/services/${slug}` : `/${slug}`;
  return buildMetadata({
    title: c.title,
    description: c.metaDescription,
    path,
    indexable: page.indexable,
    image: heroImage(page.service.imageGroup, slug),
    imageAlt: imageAlt(c.serviceTitle, c.locationName),
  });
}

export default async function ProgrammaticPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = parseSlug(slug);
  if (!page) notFound();
  if (page.type === "service") {
    permanentRedirect(`/services/${slug}`);
  }
  return <ServiceTemplate page={page} />;
}

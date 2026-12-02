import type { Metadata } from "next";
import { siteConfig } from "./config";

interface MetaOpts {
  title: string;
  description: string;
  path: string; // starts with "/"
  indexable?: boolean;
  image?: string;
  imageAlt?: string;
}

export function buildMetadata({
  title,
  description,
  path,
  indexable = true,
  image,
  imageAlt,
}: MetaOpts): Metadata {
  const url = `${siteConfig.url}${path === "/" ? "" : path}`;
  const ogImage = image ?? "/og-image.jpg";

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: indexable
      ? { index: true, follow: true, googleBot: { index: true, follow: true } }
      : { index: false, follow: true, googleBot: { index: false, follow: true } },
    openGraph: {
      type: "website",
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: imageAlt ?? title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

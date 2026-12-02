import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { FAQAccordionLazy } from "@/components/LazySections";
import { CTABand } from "@/components/CTABand";
import { buildMetadata } from "@/lib/metadata";
import { generateFaqs } from "@/data/faqs";
import { JsonLd } from "@/components/JsonLd";
import { graph, faqSchema, breadcrumbSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = buildMetadata({
  title: `FAQ | Invisible Grills & Safety Nets | ${siteConfig.name}`,
  description:
    "Answers to common questions about invisible grills, safety nets, pricing, installation, warranty and service areas in Bengaluru & Mysuru.",
  path: "/faq",
});

export default function FAQPage() {
  const faqs = generateFaqs(
    {
      service: "invisible grills and safety nets",
      serviceTitle: "Invisible Grills & Safety Nets",
      location: "",
      materialLine: "marine-grade stainless steel cable",
      seed: "faq-page",
    },
    16
  );

  const schema = graph(
    faqSchema(faqs),
    breadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "FAQ", url: "/faq" },
    ])
  );

  return (
    <>
      <JsonLd data={schema} id="faq-schema" />
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        subtitle="Everything you need to know about our products, pricing, installation and support."
        crumbs={[
          { name: "Home", url: "/" },
          { name: "FAQ", url: "/faq" },
        ]}
      />
      <section className="section">
        <div className="container-px">
          <FAQAccordionLazy faqs={faqs} />
        </div>
      </section>
      <CTABand />
    </>
  );
}

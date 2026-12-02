import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { graph, webPageSchema, breadcrumbSchema } from "@/lib/schema";
import { siteConfig, telLink, mailLink } from "@/lib/config";

export const metadata: Metadata = buildMetadata({
  title: `Terms & Conditions | ${siteConfig.name}`,
  description: `Terms of use for the ${siteConfig.name} website and the terms governing our invisible grills, safety nets and home safety installation services.`,
  path: "/terms",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Terms & Conditions", url: "/terms" },
];

export default function TermsPage() {
  const schema = graph(
    webPageSchema({
      url: `${siteConfig.url}/terms`,
      name: "Terms & Conditions",
      description: `Terms and conditions of ${siteConfig.name}.`,
    }),
    breadcrumbSchema(crumbs)
  );

  return (
    <>
      <JsonLd data={schema} id="terms-schema" />
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        subtitle="Please read these terms before using our website or services."
        crumbs={crumbs}
      />
      <section className="section">
        <div className="container-px prose-section max-w-3xl">
          <p>
            These terms govern your use of the {siteConfig.name} website and the
            services we provide. By using this website or engaging our services,
            you agree to these terms.
          </p>

          <h2 className="font-heading text-xl font-bold">Services</h2>
          <p>
            We provide supply and installation of invisible grills, safety nets,
            bird and pigeon protection, cloth hangers, sports nets and bird
            spikes. All work is carried out after a site inspection and
            confirmation of your requirement.
          </p>

          <h2 className="font-heading text-xl font-bold">Quotes &amp; pricing</h2>
          <p>
            Prices depend on area size, material type, installation height,
            fixing method, customisation and site conditions. Any quote is
            indicative until confirmed after a free site inspection. We do not
            charge hidden fees.
          </p>

          <h2 className="font-heading text-xl font-bold">Warranty &amp; support</h2>
          <p>
            Warranty and after-sales support depend on the materials selected and
            the type of installation, and are explained in writing before work
            begins.
          </p>

          <h2 className="font-heading text-xl font-bold">Website content</h2>
          <p>
            Information on this website is provided for general guidance and may
            be updated without notice. Images are representative of our work and
            product types.
          </p>

          <h2 className="font-heading text-xl font-bold">Contact</h2>
          <p>
            For questions about these terms, call{" "}
            <a href={telLink} className="font-semibold text-gold-dark">
              {siteConfig.phoneDisplay}
            </a>{" "}
            or email{" "}
            <a href={mailLink} className="font-semibold text-gold-dark">
              {siteConfig.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}

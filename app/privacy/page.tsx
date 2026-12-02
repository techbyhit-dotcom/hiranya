import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { graph, webPageSchema, breadcrumbSchema } from "@/lib/schema";
import { siteConfig, telLink, mailLink } from "@/lib/config";

export const metadata: Metadata = buildMetadata({
  title: `Privacy Policy | ${siteConfig.name}`,
  description: `How ${siteConfig.name} collects, uses and protects the information you share when requesting invisible grills, safety nets and home safety services.`,
  path: "/privacy",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Privacy Policy", url: "/privacy" },
];

export default function PrivacyPage() {
  const schema = graph(
    webPageSchema({
      url: `${siteConfig.url}/privacy`,
      name: "Privacy Policy",
      description: `Privacy policy of ${siteConfig.name}.`,
    }),
    breadcrumbSchema(crumbs)
  );

  return (
    <>
      <JsonLd data={schema} id="privacy-schema" />
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="Your privacy matters. This policy explains what we collect and how we use it."
        crumbs={crumbs}
      />
      <section className="section">
        <div className="container-px prose-section max-w-3xl">
          <p>
            {siteConfig.name} (&quot;we&quot;, &quot;us&quot;) respects your privacy. This policy
            explains what information we collect when you use our website or
            contact us for invisible grills, safety nets, bird protection,
            cloth hangers and related services across Karnataka, including
            Hosapete, Hubballi, Dharwad, Ballari, Bengaluru and Mysuru.
          </p>

          <h2 className="font-heading text-xl font-bold">Information we collect</h2>
          <p>
            When you submit an enquiry, request a quote or contact us on
            WhatsApp, we may collect your name, phone number, location and the
            details of your requirement. We only collect information you choose
            to share with us.
          </p>

          <h2 className="font-heading text-xl font-bold">How we use it</h2>
          <p>
            We use your information solely to respond to your enquiry, arrange a
            free site inspection, prepare a quote and provide our services. We do
            not sell or rent your personal information to third parties.
          </p>

          <h2 className="font-heading text-xl font-bold">Data sharing</h2>
          <p>
            Information may be shared with our installation team only as needed
            to fulfil your request. We may use trusted communication tools such
            as WhatsApp and standard phone networks to contact you.
          </p>

          <h2 className="font-heading text-xl font-bold">Your choices</h2>
          <p>
            You can ask us to update or delete the information you have shared at
            any time. To do so, contact us using the details below.
          </p>

          <h2 className="font-heading text-xl font-bold">Contact us</h2>
          <p>
            For any privacy-related questions, call{" "}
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

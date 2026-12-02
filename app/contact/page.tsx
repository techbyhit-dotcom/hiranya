import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ContactFormLazy } from "@/components/LazySections";
import { buildMetadata } from "@/lib/metadata";
import { services } from "@/data/services";
import { siteConfig, telLink, mailLink, whatsappLink } from "@/lib/config";
import { PhoneIcon, MailIcon, WhatsAppIcon, MapPinIcon, ClockIcon } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { graph, localBusinessSchema, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: `Contact ${siteConfig.name} | Free Inspection & Quote`,
  description: `Contact ${siteConfig.name} for premium invisible grills & safety nets in Bengaluru & Mysuru. Call ${siteConfig.phoneDisplay}, WhatsApp or email for a free site inspection.`,
  path: "/contact",
});

const serviceNames = services.map((s) => s.name);

export default function ContactPage() {
  const schema = graph(
    localBusinessSchema(),
    breadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Contact", url: "/contact" },
    ])
  );

  return (
    <>
      <JsonLd data={schema} id="contact-schema" />
      <PageHero
        eyebrow="Contact Us"
        title="Let's secure your home together"
        subtitle="Reach out for a free site inspection and an honest quote. We respond fast on call and WhatsApp."
        crumbs={[
          { name: "Home", url: "/" },
          { name: "Contact", url: "/contact" },
        ]}
      />

      <section className="section">
        <div className="container-px grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-2xl font-bold">Get in touch</h2>
            <p className="mt-2 text-charcoal/70">
              Our team is available all week to help you choose the right safety
              solution for your space.
            </p>
            <div className="mt-6 space-y-3">
              <ContactRow icon={<PhoneIcon className="h-5 w-5" />} label="Call / WhatsApp" value={siteConfig.phoneDisplay} href={telLink} />
              <ContactRow icon={<WhatsAppIcon className="h-5 w-5" />} label="WhatsApp Chat" value="Message us instantly" href={whatsappLink("Hello Hiranya Enterprises, I would like a free quote.")} external />
              <ContactRow icon={<MailIcon className="h-5 w-5" />} label="Email" value={siteConfig.email} href={mailLink} />
              <ContactRow icon={<MapPinIcon className="h-5 w-5" />} label="Service Area" value="Bengaluru & Mysuru, Karnataka" />
              <ContactRow icon={<ClockIcon className="h-5 w-5" />} label="Working Hours" value="Mon - Sun, 8:00 AM - 8:00 PM" />
            </div>
          </div>
          <div>
            <ContactFormLazy serviceOptions={serviceNames} />
          </div>
        </div>
      </section>
    </>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const inner = (
    <div className="flex items-center gap-4 rounded-2xl border border-charcoal/10 bg-white p-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold-dark">
        {icon}
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/50">{label}</p>
        <p className="font-heading text-sm font-bold text-charcoal">{value}</p>
      </div>
    </div>
  );
  if (!href) return inner;
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="block transition hover:opacity-90">
      {inner}
    </a>
  );
}

import Link from "next/link";
import {
  ServiceDetailContent,
  FOUR_STEP_PROCESS,
  PRICING_FACTORS,
  getRelatedServicesForDetail,
} from "@/lib/servicePagesData";
import { primaryLocations } from "@/data/locations";
import { cities } from "@/data/cities";
import { services } from "@/data/services";
import { galleryImages, heroImage, galleryCaptions } from "@/lib/imageMap";
import { siteConfig, telLink, whatsappLink } from "@/lib/config";
import {
  graph,
  webPageSchema,
  serviceSchema,
  faqSchema,
  breadcrumbSchema,
} from "@/lib/schema";

import { Breadcrumbs, Crumb } from "./Breadcrumbs";
import { SmartImage } from "./SmartImage";
import { TrustBadges } from "./TrustBadges";
import { SectionHeader } from "./Section";
import { FAQAccordionLazy, ContactFormLazy, GalleryLazy } from "./LazySections";
import { ComparisonTable } from "./ComparisonTable";
import { CTABand } from "./CTABand";
import { CallButton, WhatsAppButton } from "./CTAButtons";
import { CheckIcon, ShieldIcon, ArrowRight, MapPinIcon } from "./icons";
import { JsonLd } from "./JsonLd";

const serviceNames = services.map((s) => s.name);

export function ServiceDetailView({ detail }: { detail: ServiceDetailContent }) {
  const { service } = detail;
  const url = `${siteConfig.url}/services/${service.slug}`;
  const hero = heroImage(service.imageGroup, `svc-${service.slug}`);
  const gallery = galleryImages(service.imageGroup, `svc-gal-${service.slug}`, 6);
  const related = getRelatedServicesForDetail(service, 6);

  const crumbs: Crumb[] = [
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: service.name, url: `/services/${service.slug}` },
  ];

  const waMsg = `Hello, I am interested in ${service.name} installation. Please provide more details and a quotation.`;

  const areaServed = [
    ...primaryLocations.map((l) => `${l.name}, Karnataka`),
    ...cities.map((c) => `${c.name}, Karnataka`),
  ];

  const schema = graph(
    webPageSchema({
      url,
      name: detail.title,
      description: detail.metaDescription,
    }),
    serviceSchema({
      name: service.name,
      description: detail.metaDescription,
      url,
      areaName: areaServed,
      serviceType: detail.categoryName,
    }),
    faqSchema(detail.faqs),
    breadcrumbSchema(crumbs)
  );

  return (
    <>
      <JsonLd data={schema} id="service-detail-schema" />
      <Breadcrumbs items={crumbs} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-charcoal text-ivory">
        <div className="container-px grid gap-8 py-12 sm:py-16 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="eyebrow bg-gold/15 text-gold-light">
              {detail.categoryName} • Karnataka
            </span>
            <h1 className="mt-4 text-balance font-heading text-3xl font-extrabold leading-tight text-ivory sm:text-4xl lg:text-5xl">
              {detail.h1}
            </h1>
            <p className="mt-4 max-w-xl text-ivory/80">{detail.heroSubtitle}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#quote" className="btn-gold">
                Get a Free Quote <ArrowRight className="h-4 w-4" />
              </a>
              <CallButton
                label={`Call ${siteConfig.phoneDisplay}`}
                trackingContext={`service_hero_${service.slug}`}
              />
              <WhatsAppButton
                message={waMsg}
                label="WhatsApp Us"
                trackingContext={`service_hero_${service.slug}`}
              />
            </div>
            <div className="mt-6">
              <TrustBadges light />
            </div>
          </div>
          <div>
            <SmartImage
              src={hero}
              alt={`${service.name} installation by ${siteConfig.name}`}
              ratioClass="aspect-[4/3]"
              priority
            />
          </div>
        </div>
      </section>

      {/* Overview & Specs */}
      <section className="section">
        <div className="container-px grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-heading text-2xl font-bold">
              About {service.name}
            </h2>
            <div className="prose-section mt-4">
              {detail.overviewParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-charcoal/10 bg-cream/60 p-4 text-xs text-charcoal/75">
              <ShieldIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
              <p>{detail.safetyNote}</p>
            </div>

            <h3 className="mt-8 font-heading text-xl font-bold">
              Common Applications
            </h3>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {detail.applications.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 rounded-xl border border-charcoal/10 bg-white px-4 py-3 text-sm"
                >
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 font-heading text-xl font-bold">
              Material &amp; Installation Specifications
            </h3>
            <div className="mt-4 overflow-hidden rounded-2xl border border-charcoal/10 bg-white">
              <dl className="divide-y divide-charcoal/10">
                {detail.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid gap-1 px-5 py-3.5 sm:grid-cols-3 sm:gap-4"
                  >
                    <dt className="font-heading text-sm font-semibold text-charcoal">
                      {spec.label}
                    </dt>
                    <dd className="text-sm text-charcoal/80 sm:col-span-2">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="card p-6">
              <h3 className="font-heading text-lg font-bold">
                Request a Quotation
              </h3>
              <p className="mt-1 text-sm text-charcoal/70">
                Custom measurement &amp; transparent estimate for {service.name}.
              </p>
              <div className="mt-4 space-y-2">
                <a href={telLink} className="btn-gold w-full">
                  Call {siteConfig.phoneDisplay}
                </a>
                <a
                  href={whatsappLink(waMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full"
                >
                  WhatsApp Now
                </a>
                <a href="#quote" className="btn-outline w-full">
                  Fill Enquiry Form
                </a>
              </div>
              <ul className="mt-5 space-y-2 text-xs text-charcoal/70">
                {[
                  "Site inspection & measurement",
                  "Sample material verification",
                  "Itemised quote before installation",
                  "Post-installation support",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <CheckIcon className="h-3.5 w-3.5 text-gold-dark" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Safety Nets vs Invisible Grills Comparison */}
      {detail.showComparison && (
        <section className="section bg-cream/50">
          <div className="container-px">
            <ComparisonTable />
          </div>
        </section>
      )}

      {/* 4-Step Installation Process */}
      <section className="section bg-charcoal text-ivory">
        <div className="container-px">
          <SectionHeader
            eyebrow="Installation Process"
            title={<span className="text-ivory">How installation works</span>}
            subtitle={
              <span className="text-ivory/70">
                Four simple steps from initial enquiry to clean installation.
              </span>
            }
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FOUR_STEP_PROCESS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <span className="font-heading text-3xl font-extrabold text-gold">
                  {item.step}
                </span>
                <h3 className="mt-2 font-heading text-lg font-bold text-ivory">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-ivory/75">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Factors */}
      <section className="section">
        <div className="container-px">
          <SectionHeader
            eyebrow="Pricing Information"
            title={`What determines ${service.name.toLowerCase()} pricing?`}
            subtitle="Rather than publishing generic or misleading flat rates, we calculate an accurate, itemised quote based on your exact site requirements."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRICING_FACTORS.map((factor) => (
              <div key={factor.title} className="card p-5">
                <h3 className="font-heading text-base font-bold text-charcoal">
                  {factor.title}
                </h3>
                <p className="mt-1.5 text-sm text-charcoal/75">{factor.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Gallery */}
      <section className="section bg-cream/50">
        <div className="container-px">
          <SectionHeader
            eyebrow="Project Gallery"
            title={`${service.name} installation photos`}
            subtitle="Representative photographs showing material finish, neat perimeter anchoring, and clean alignment."
          />
          <div className="mt-10">
            <GalleryLazy
              images={gallery}
              altBase={`${service.name} by ${siteConfig.name}`}
              captions={galleryCaptions}
            />
          </div>
        </div>
      </section>

      {/* Service Availability Across Karnataka */}
      <section className="section">
        <div className="container-px">
          <SectionHeader
            eyebrow="Service Locations"
            title={`Where ${service.name} is available`}
            subtitle="Explore city landing pages across North, Central, and South Karnataka."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {primaryLocations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="card card-hover flex items-start gap-3 p-5"
              >
                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
                <div>
                  <h3 className="font-heading text-base font-bold text-charcoal">
                    {service.name} in {loc.displayName}
                  </h3>
                  <p className="mt-1 text-xs text-charcoal/70">
                    {loc.district} District • PIN {loc.pinCodes.join(", ")}
                  </p>
                </div>
              </Link>
            ))}
            {cities.map((c) => (
              <Link
                key={c.slug}
                href={`/${service.legacyMatrix ? `${service.slug}-${c.slug}` : `cities/${c.slug}`}`}
                className="card card-hover flex items-start gap-3 p-5"
              >
                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
                <div>
                  <h3 className="font-heading text-base font-bold text-charcoal">
                    {service.name} in {c.name}
                  </h3>
                  <p className="mt-1 text-xs text-charcoal/70">
                    View service coverage across {c.name}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10">
            <h3 className="font-heading text-lg font-bold text-charcoal">
              Related Services
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="rounded-full border border-charcoal/15 bg-white px-4 py-2 text-sm font-medium text-charcoal/80 hover:border-gold hover:text-gold-dark"
                >
                  {rel.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section bg-cream/50">
        <div className="container-px">
          <SectionHeader
            eyebrow="FAQ"
            title={`${service.name} FAQs`}
          />
          <div className="mt-10">
            <FAQAccordionLazy faqs={detail.faqs} />
          </div>
        </div>
      </section>

      {/* Contact / Quote */}
      <section className="section bg-charcoal text-ivory" id="quote">
        <div className="container-px grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader
              center={false}
              eyebrow="Request Quotation"
              title={
                <span className="text-ivory">
                  Book a {service.name} inspection
                </span>
              }
              subtitle={
                <span className="text-ivory/70">
                  Share your city, locality, and balcony/window requirement for an itemised quote.
                </span>
              }
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <CallButton trackingContext={`service_quote_${service.slug}`} />
              <WhatsAppButton
                message={waMsg}
                trackingContext={`service_quote_${service.slug}`}
              />
            </div>
          </div>
          <div className="text-charcoal">
            <ContactFormLazy
              serviceOptions={serviceNames}
              defaultService={service.name}
            />
          </div>
        </div>
      </section>

      <CTABand
        title={`Need ${service.name} in your area?`}
        message={waMsg}
      />
    </>
  );
}

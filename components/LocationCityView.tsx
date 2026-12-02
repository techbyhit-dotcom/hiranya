import Link from "next/link";
import {
  PrimaryLocation,
  curatedLocalitiesForCity,
} from "@/data/locations";
import { getService, services } from "@/data/services";
import { blogPosts } from "@/data/blog";
import {
  FOUR_STEP_PROCESS,
  PRICING_FACTORS,
} from "@/lib/servicePagesData";
import { heroImage, galleryImages } from "@/lib/imageMap";
import { siteConfig } from "@/lib/config";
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
import { ServiceCard } from "./ServiceCard";
import { ComparisonTable } from "./ComparisonTable";
import { FAQAccordionLazy, ContactFormLazy, GalleryLazy } from "./LazySections";
import { CTABand } from "./CTABand";
import { CallButton, WhatsAppButton } from "./CTAButtons";
import { CheckIcon, ArrowRight, MapPinIcon, ShieldIcon } from "./icons";
import { JsonLd } from "./JsonLd";

const serviceNames = services.map((s) => s.name);

const WHY_CHOOSE_ITEMS = [
  {
    title: "Experienced Installation Team",
    desc: "Trained technicians skilled in drilling, anchoring, and tensioning across concrete, masonry, and metal balcony frames.",
  },
  {
    title: "Customized On-Site Measurements",
    desc: "Every balcony, window, shaft, and veranda is measured individually before quoting — no guesswork or ill-fitting kits.",
  },
  {
    title: "Application-Matched Materials",
    desc: "Choose from marine-grade SS 316/304 stainless steel cables or UV-stabilized HDPE and nylon netting samples.",
  },
  {
    title: "Clean, Unobtrusive Installation",
    desc: "Neat perimeter tracks, uniform wire spacing, and tidy anchor placement that preserve ventilation and building aesthetics.",
  },
  {
    title: "Transparent Itemised Quotations",
    desc: "Clear written breakdown of area, selected material, and hardware before work begins — with zero surprise charges.",
  },
  {
    title: "Regional Karnataka Coverage",
    desc: "Scheduled inspections and installations across primary cities, residential layouts, industrial estates, and nearby towns.",
  },
  {
    title: "After-Installation Support",
    desc: "Guidance on routine cleaning, periodic tension checks, and repair or re-tensioning support when required.",
  },
];

export function LocationCityView({ location }: { location: PrimaryLocation }) {
  const url = `${siteConfig.url}/locations/${location.slug}`;
  const hero = heroImage("invisible-grills", `loc-hero-${location.slug}`);
  const curated = curatedLocalitiesForCity(location.slug);
  const featuredServicesList = location.featuredServiceSlugs
    .map((slug) => getService(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const categorizedGallery = [
    { src: heroImage("balcony-nets", `g-bal-${location.slug}`), caption: `Balcony safety net installation — ${location.name} service category` },
    { src: heroImage("invisible-grills-window", `g-win-${location.slug}`), caption: "Window invisible grill application" },
    { src: heroImage("pigeon-nets", `g-pig-${location.slug}`), caption: "Balcony & duct pigeon protection mesh" },
    { src: heroImage("invisible-grills", `g-inv-${location.slug}`), caption: "SS 316 apartment balcony invisible grill" },
    { src: galleryImages("safety-nets", `g-apt-${location.slug}`, 2)[1] ?? heroImage("safety-nets", `g-apt2-${location.slug}`), caption: "Apartment & high-rise balcony safety netting" },
    { src: heroImage("duct-area-nets", `g-com-${location.slug}`), caption: "Commercial & duct area protective netting" },
  ];

  const relevantBlogs = blogPosts.slice(0, 6);

  const crumbs: Crumb[] = [
    { name: "Home", url: "/" },
    { name: "Locations", url: "/locations" },
    { name: location.displayName, url: `/locations/${location.slug}` },
  ];

  const waMsg = `Hello, I am interested in Safety Nets / Invisible Grills installation in ${location.displayName}. Please provide more details and a quotation.`;

  const schemaAreas = Array.from(
    new Set([
      location.name,
      ...location.altSpellings,
      `${location.district} District, Karnataka`,
      ...location.nearbyTowns.map((t) => `${t.name}, Karnataka`),
    ])
  );

  const schema = graph(
    webPageSchema({
      url,
      name: location.seoTitle,
      description: location.metaDescription,
    }),
    serviceSchema({
      name: `Safety Nets & Invisible Grills in ${location.displayName}`,
      description: location.metaDescription,
      url,
      areaName: schemaAreas,
      serviceType: "Safety Nets & Invisible Grills Installation",
    }),
    faqSchema(location.faqs),
    breadcrumbSchema(crumbs)
  );

  return (
    <>
      <JsonLd data={schema} id="location-city-schema" />
      <Breadcrumbs items={crumbs} />

      {/* Section 1: Hero */}
      <section className="relative overflow-hidden bg-charcoal text-ivory">
        <div className="container-px grid gap-8 py-12 sm:py-16 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="eyebrow bg-gold/15 text-gold-light">
              {location.regionLabel} • PIN {location.pinCodes.join(", ")}
            </span>
            <h1 className="mt-4 text-balance font-heading text-3xl font-extrabold leading-tight text-ivory sm:text-4xl lg:text-5xl">
              {location.h1}
            </h1>
            <p className="mt-4 max-w-xl text-ivory/80">
              {location.heroSubtitle}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#quote" className="btn-gold">
                Get a Free Quote <ArrowRight className="h-4 w-4" />
              </a>
              <CallButton
                label={`Call ${siteConfig.phoneDisplay}`}
                trackingContext={`city_hero_${location.slug}`}
              />
              <WhatsAppButton
                message={waMsg}
                label="WhatsApp Us"
                trackingContext={`city_hero_${location.slug}`}
              />
            </div>
            <div className="mt-6">
              <TrustBadges light />
            </div>
          </div>
          <div>
            <SmartImage
              src={hero}
              alt={`Safety nets and invisible grills in ${location.displayName}`}
              ratioClass="aspect-[4/3]"
              priority
            />
          </div>
        </div>
      </section>

      {/* Section 2: Introduction */}
      <section className="section">
        <div className="container-px grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-heading text-2xl font-bold text-charcoal sm:text-3xl">
              Safety Net &amp; Invisible Grill Services in {location.displayName}
            </h2>
            <div className="prose-section mt-4">
              {location.introParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <p className="mt-2 rounded-xl border border-charcoal/10 bg-cream/60 px-4 py-3 text-xs text-charcoal/80">
              {location.kannadaNote}
            </p>

            <h3 className="mt-7 font-heading text-lg font-bold text-charcoal">
              Properties We Serve in {location.name}
            </h3>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {location.propertyHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 rounded-xl border border-charcoal/10 bg-white px-4 py-3 text-sm text-charcoal/85"
                >
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="card p-6">
              <h3 className="font-heading text-lg font-bold">
                Dedicated {location.name} Guides
              </h3>
              <p className="mt-1 text-xs text-charcoal/65">
                Explore specific services in {location.displayName}:
              </p>
              <ul className="mt-4 space-y-2">
                {location.cityServices.map((cs) => (
                  <li key={cs.serviceSlug}>
                    <Link
                      href={`/locations/${location.slug}/${cs.serviceSlug}`}
                      className="flex items-center justify-between rounded-xl border border-charcoal/10 bg-ivory px-3.5 py-2.5 text-sm font-semibold text-charcoal hover:border-gold hover:text-gold-dark"
                    >
                      <span>{cs.serviceName} in {location.name}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-5 border-t border-charcoal/10 pt-4">
                <a href="#quote" className="btn-gold w-full">
                  Request Site Visit
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Section 3: Available Services */}
      <section className="section bg-cream/50">
        <div className="container-px">
          <SectionHeader
            eyebrow="Available Services"
            title={`Safety Nets & Invisible Grills in ${location.displayName}`}
            subtitle={`Genuine installation categories available across ${location.district} district and nearby towns.`}
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServicesList.map((service) => (
              <ServiceCard
                key={service.slug}
                service={service}
                locationName={location.name}
              />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/services" className="btn-outline">
              Browse All Services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 4: Safety Nets vs Invisible Grills Comparison */}
      <section className="section">
        <div className="container-px">
          <ComparisonTable
            heading={`Safety Nets vs Invisible Grills for ${location.name} Homes`}
            subheading={`Compare materials, visibility, maintenance, installation requirements, and cost factors before booking a measurement in ${location.displayName}.`}
          />
        </div>
      </section>

      {/* Section 5: Why Choose Our Services */}
      <section className="section bg-cream/50">
        <div className="container-px">
          <SectionHeader
            eyebrow="Why Choose Hiranya Enterprises"
            title={`Reliable Local Installation in ${location.displayName}`}
            subtitle="Practical workmanship, suitable material selection, and transparent quotations without exaggerated promises."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div key={item.title} className="card p-5">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-gold/10 text-gold-dark">
                  <ShieldIcon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 font-heading text-base font-bold text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-charcoal/75">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: 4-Step Installation Process */}
      <section className="section bg-charcoal text-ivory">
        <div className="container-px">
          <SectionHeader
            eyebrow="Installation Process"
            title={<span className="text-ivory">4 simple steps in {location.name}</span>}
            subtitle={
              <span className="text-ivory/70">
                From phone enquiry to final balcony cleanup.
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

      {/* Section 7: Pricing Information */}
      <section className="section">
        <div className="container-px">
          <SectionHeader
            eyebrow="Pricing Information"
            title={`What determines installation pricing in ${location.displayName}?`}
            subtitle="Because every balcony, window, and warehouse bay differs in dimensions and wall condition, we prepare personalized quotes after measurement rather than publishing misleading flat rates."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRICING_FACTORS.map((f) => (
              <div key={f.title} className="card p-5">
                <h3 className="font-heading text-base font-bold text-charcoal">
                  {f.title}
                </h3>
                <p className="mt-1.5 text-sm text-charcoal/75">{f.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Project Gallery */}
      <section className="section bg-cream/50">
        <div className="container-px">
          <SectionHeader
            eyebrow="Project Gallery"
            title="Balcony, Window, Pigeon &amp; Commercial Installations"
            subtitle="Representative photographs showing cable finishing, UV net tensioning, and neat perimeter fixing."
          />
          <div className="mt-10">
            <GalleryLazy
              images={categorizedGallery.map((g) => g.src)}
              altBase={`Safety nets and invisible grills installation — ${location.displayName}`}
              captions={categorizedGallery.map((g) => g.caption)}
            />
          </div>
        </div>
      </section>

      {/* Section 9: Nearby Service Areas & Locality Directory */}
      <section className="section">
        <div className="container-px space-y-10">
          <SectionHeader
            eyebrow="Service Area Directory"
            title={`Safety Net Installation Across ${location.name} & Nearby Areas`}
            subtitle={`Verified localities and surrounding towns covered across ${location.district} and neighbouring districts.`}
          />

          {curated.length > 0 && (
            <div>
              <h3 className="font-heading text-lg font-bold text-charcoal">
                Featured {location.name} Locality Guides
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {curated.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/locations/${location.slug}/${loc.slug}`}
                    className="card card-hover p-4"
                  >
                    <div className="flex items-center gap-2">
                      <MapPinIcon className="h-4 w-4 shrink-0 text-gold-dark" />
                      <h4 className="font-heading text-sm font-bold text-charcoal">
                        {loc.name}
                      </h4>
                    </div>
                    <p className="mt-1.5 text-xs text-charcoal/70 line-clamp-2">
                      {loc.localFocus}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="card p-6">
              <h3 className="font-heading text-lg font-bold text-charcoal">
                All {location.name} Localities Covered ({location.allCandidateLocalities.length})
              </h3>
              <p className="mt-1 text-xs text-charcoal/65">
                On-site measurement and installation available across these localities:
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {location.allCandidateLocalities.map((name) => {
                  const match = curated.find(
                    (c) => c.name.toLowerCase() === name.toLowerCase()
                  );
                  if (match) {
                    return (
                      <Link
                        key={name}
                        href={`/locations/${location.slug}/${match.slug}`}
                        className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1.5 text-xs font-semibold text-charcoal hover:bg-gold hover:text-charcoal"
                      >
                        {name}
                      </Link>
                    );
                  }
                  return (
                    <span
                      key={name}
                      className="rounded-full border border-charcoal/10 bg-cream/60 px-3 py-1.5 text-xs text-charcoal/80"
                    >
                      {name}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="card p-6">
              <h3 className="font-heading text-lg font-bold text-charcoal">
                Nearby Towns &amp; Service Areas ({location.nearbyTowns.length})
              </h3>
              <p className="mt-1 text-xs text-charcoal/65">
                Surrounding cities, industrial hubs, and taluk towns served from {location.name}:
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {location.nearbyTowns.map((town) =>
                  town.linkSlug ? (
                    <Link
                      key={town.name}
                      href={`/locations/${town.linkSlug}`}
                      className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1.5 text-xs font-semibold text-charcoal hover:bg-gold"
                    >
                      {town.name} →
                    </Link>
                  ) : (
                    <span
                      key={town.name}
                      className="rounded-full border border-charcoal/10 bg-cream/60 px-3 py-1.5 text-xs text-charcoal/80"
                    >
                      {town.name}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Helpful Educational Guides */}
          <div>
            <h3 className="font-heading text-lg font-bold text-charcoal">
              Helpful Safety &amp; Installation Guides
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {relevantBlogs.map((b) => (
                <Link
                  key={b.slug}
                  href={`/blog/${b.slug}`}
                  className="rounded-xl border border-charcoal/10 bg-white p-4 text-sm font-semibold text-charcoal hover:border-gold hover:text-gold-dark"
                >
                  {b.title} →
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: FAQs */}
      <section className="section bg-cream/50">
        <div className="container-px">
          <SectionHeader
            eyebrow="FAQ"
            title={`Frequently Asked Questions in ${location.displayName}`}
          />
          <div className="mt-10">
            <FAQAccordionLazy faqs={location.faqs} />
          </div>
        </div>
      </section>

      {/* Section 11: Final Conversion Section */}
      <section className="section bg-charcoal text-ivory" id="quote">
        <div className="container-px grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader
              center={false}
              eyebrow="Get a Quote"
              title={
                <span className="text-ivory">
                  Looking for Safety Nets or Invisible Grills in {location.displayName}?
                </span>
              }
              subtitle={
                <span className="text-ivory/75">
                  Share your locality, property type, and optional balcony photo to receive a custom quotation from our Karnataka team.
                </span>
              }
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <CallButton
                label={`Call ${siteConfig.phoneDisplay}`}
                trackingContext={`city_quote_${location.slug}`}
              />
              <WhatsAppButton
                message={waMsg}
                label="WhatsApp Us"
                trackingContext={`city_quote_${location.slug}`}
              />
            </div>
          </div>
          <div className="text-charcoal">
            <ContactFormLazy
              serviceOptions={serviceNames}
              defaultCity={location.displayName}
            />
          </div>
        </div>
      </section>

      <CTABand
        title={`Book Your Inspection in ${location.displayName}`}
        message={waMsg}
      />
    </>
  );
}

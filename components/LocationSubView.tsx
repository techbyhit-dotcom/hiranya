import Link from "next/link";
import {
  PrimaryLocation,
  CityServiceConfig,
  curatedLocalitiesForCity,
} from "@/data/locations";
import type { LocalityProfile } from "@/data/locationLocalities";
import { getService, services } from "@/data/services";
import { FOUR_STEP_PROCESS, PRICING_FACTORS } from "@/lib/servicePagesData";
import { heroImage, galleryImages, galleryCaptions } from "@/lib/imageMap";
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

export function LocationCityServiceView({
  city,
  cityService,
}: {
  city: PrimaryLocation;
  cityService: CityServiceConfig;
}) {
  const url = `${siteConfig.url}/locations/${city.slug}/${cityService.serviceSlug}`;
  const svcObj = getService(cityService.serviceSlug);
  const imageGroup = svcObj?.imageGroup ?? "safety-nets";
  const hero = heroImage(imageGroup, `${city.slug}-${cityService.serviceSlug}`);
  const gallery = galleryImages(
    imageGroup,
    `gal-${city.slug}-${cityService.serviceSlug}`,
    6
  );
  const curatedLocalities = curatedLocalitiesForCity(city.slug);

  const crumbs: Crumb[] = [
    { name: "Home", url: "/" },
    { name: "Locations", url: "/locations" },
    { name: city.displayName, url: `/locations/${city.slug}` },
    { name: cityService.serviceName, url: `/locations/${city.slug}/${cityService.serviceSlug}` },
  ];

  const waMsg = `Hello, I am interested in ${cityService.serviceName} installation in ${city.displayName}. Please provide more details and a quotation.`;

  const faqs = [
    {
      q: `What factors determine ${cityService.serviceName.toLowerCase()} pricing in ${city.displayName}?`,
      a: `Quotes depend on total opening size in square feet, chosen material grade (${cityService.materialRecommendation}), concrete/wall mounting requirements, floor accessibility, and customization. We share an itemised quote after measurement.`,
    },
    {
      q: `Which areas of ${city.name} do you cover for ${cityService.serviceName.toLowerCase()}?`,
      a: `We serve all major localities in ${city.displayName} (${city.allCandidateLocalities.slice(0, 8).join(", ")} and more) along with nearby towns in ${city.district} district.`,
    },
    {
      q: `How long does ${cityService.serviceName.toLowerCase()} installation take?`,
      a: "Typical apartment balconies or window sets are completed within a few hours once measurements and materials are finalised.",
    },
    {
      q: `Can I request a site inspection in ${city.name}?`,
      a: `Yes. Call or WhatsApp ${siteConfig.phoneDisplay} with your locality in ${city.displayName} to schedule measurement and inspect material samples.`,
    },
  ];

  const schema = graph(
    webPageSchema({
      url,
      name: cityService.seoTitle,
      description: cityService.metaDescription,
    }),
    serviceSchema({
      name: `${cityService.serviceName} in ${city.displayName}`,
      description: cityService.metaDescription,
      url,
      areaName: [city.name, ...city.altSpellings, `${city.district} District, Karnataka`],
      serviceType: cityService.serviceName,
    }),
    faqSchema(faqs),
    breadcrumbSchema(crumbs)
  );

  return (
    <>
      <JsonLd data={schema} id="city-service-schema" />
      <Breadcrumbs items={crumbs} />

      <section className="relative overflow-hidden bg-charcoal text-ivory">
        <div className="container-px grid gap-8 py-12 sm:py-16 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="eyebrow bg-gold/15 text-gold-light">
              {city.displayName} • {city.district} District
            </span>
            <h1 className="mt-4 text-balance font-heading text-3xl font-extrabold leading-tight text-ivory sm:text-4xl lg:text-5xl">
              {cityService.headline}
            </h1>
            <p className="mt-4 max-w-xl text-ivory/80">
              {cityService.metaDescription}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#quote" className="btn-gold">
                Get a Free Quote <ArrowRight className="h-4 w-4" />
              </a>
              <CallButton
                label={`Call ${siteConfig.phoneDisplay}`}
                trackingContext={`city_svc_${city.slug}_${cityService.serviceSlug}`}
              />
              <WhatsAppButton
                message={waMsg}
                label="WhatsApp Us"
                trackingContext={`city_svc_${city.slug}_${cityService.serviceSlug}`}
              />
            </div>
            <div className="mt-6">
              <TrustBadges light />
            </div>
          </div>
          <div>
            <SmartImage
              src={hero}
              alt={`${cityService.serviceName} in ${city.displayName}`}
              ratioClass="aspect-[4/3]"
              priority
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-px grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-heading text-2xl font-bold text-charcoal">
              {cityService.serviceName} Solutions in {city.displayName}
            </h2>
            <div className="prose-section mt-4">
              {cityService.introParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-charcoal/10 bg-cream/60 p-4 text-sm text-charcoal/85">
              <strong>Recommended Specification:</strong>{" "}
              {cityService.materialRecommendation}
            </div>

            <h3 className="mt-7 font-heading text-lg font-bold text-charcoal">
              Common Applications in {city.name}
            </h3>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {cityService.applications.map((app) => (
                <li
                  key={app}
                  className="flex items-start gap-2 rounded-xl border border-charcoal/10 bg-white px-4 py-3 text-sm"
                >
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="card p-6">
              <h3 className="font-heading text-lg font-bold">
                Explore {city.name} Services
              </h3>
              <ul className="mt-4 space-y-2">
                {city.cityServices.map((other) => (
                  <li key={other.serviceSlug}>
                    <Link
                      href={`/locations/${city.slug}/${other.serviceSlug}`}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                        other.serviceSlug === cityService.serviceSlug
                          ? "bg-gold/15 text-charcoal"
                          : "border border-charcoal/10 bg-ivory text-charcoal hover:border-gold"
                      }`}
                    >
                      <span>{other.serviceName}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-col gap-2">
                <Link href={`/locations/${city.slug}`} className="btn-outline w-full">
                  All {city.name} Info
                </Link>
                <Link href={`/services/${cityService.serviceSlug}`} className="btn-dark w-full">
                  Main {cityService.serviceName} Guide
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section bg-cream/50">
        <div className="container-px">
          <ComparisonTable />
        </div>
      </section>

      <section className="section bg-charcoal text-ivory">
        <div className="container-px">
          <SectionHeader
            eyebrow="Process"
            title={<span className="text-ivory">4-step installation in {city.name}</span>}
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

      <section className="section">
        <div className="container-px">
          <SectionHeader
            eyebrow="Pricing Factors"
            title={`What determines ${cityService.serviceName.toLowerCase()} cost in ${city.name}?`}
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

      <section className="section bg-cream/50">
        <div className="container-px">
          <SectionHeader
            eyebrow="Gallery"
            title={`${cityService.serviceName} Installation Gallery`}
          />
          <div className="mt-10">
            <GalleryLazy
              images={gallery}
              altBase={`${cityService.serviceName} in ${city.displayName}`}
              captions={galleryCaptions}
            />
          </div>
        </div>
      </section>

      {curatedLocalities.length > 0 && (
        <section className="section">
          <div className="container-px">
            <h2 className="font-heading text-xl font-bold text-charcoal">
              Localities Covered in {city.displayName}
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {curatedLocalities.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${city.slug}/${loc.slug}`}
                  className="rounded-full border border-charcoal/15 bg-white px-3.5 py-1.5 text-xs font-medium text-charcoal/80 hover:border-gold hover:text-gold-dark"
                >
                  {loc.name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section bg-cream/50">
        <div className="container-px">
          <SectionHeader
            eyebrow="FAQ"
            title={`${cityService.serviceName} FAQs — ${city.name}`}
          />
          <div className="mt-10">
            <FAQAccordionLazy faqs={faqs} />
          </div>
        </div>
      </section>

      <section className="section bg-charcoal text-ivory" id="quote">
        <div className="container-px grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader
              center={false}
              eyebrow="Get a Quote"
              title={
                <span className="text-ivory">
                  Request a {cityService.serviceName} quote in {city.name}
                </span>
              }
              subtitle={
                <span className="text-ivory/75">
                  Share your locality and balcony/window requirement for an itemised quotation.
                </span>
              }
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <CallButton trackingContext={`city_svc_quote_${city.slug}`} />
              <WhatsAppButton
                message={waMsg}
                trackingContext={`city_svc_quote_${city.slug}`}
              />
            </div>
          </div>
          <div className="text-charcoal">
            <ContactFormLazy
              serviceOptions={serviceNames}
              defaultService={cityService.serviceName}
              defaultCity={city.displayName}
            />
          </div>
        </div>
      </section>

      <CTABand
        title={`Need ${cityService.serviceName} in ${city.displayName}?`}
        message={waMsg}
      />
    </>
  );
}

export function LocationLocalityView({
  city,
  locality,
}: {
  city: PrimaryLocation;
  locality: LocalityProfile;
}) {
  const url = `${siteConfig.url}/locations/${city.slug}/${locality.slug}`;
  const hero = heroImage("invisible-grills", `locality-${city.slug}-${locality.slug}`);
  const recommended = locality.recommendedServices
    .map((slug) => getService(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const siblingLocalities = curatedLocalitiesForCity(city.slug).filter(
    (l) => l.slug !== locality.slug
  );

  const crumbs: Crumb[] = [
    { name: "Home", url: "/" },
    { name: "Locations", url: "/locations" },
    { name: city.displayName, url: `/locations/${city.slug}` },
    { name: locality.name, url: `/locations/${city.slug}/${locality.slug}` },
  ];

  const waMsg = `Hello, I am interested in Safety Nets / Invisible Grills installation in ${locality.name}, ${city.name}. Please provide more details and a quotation.`;

  const faqs = [
    {
      q: `Do you visit properties in ${locality.name}, ${city.name} for site measurement?`,
      a: `Yes. Our regional team schedules site measurement visits across ${locality.name}${locality.pinCode ? ` (PIN ${locality.pinCode})` : ""} and nearby ${locality.nearbyLocalities.join(", ")}.`,
    },
    {
      q: `Which services are most commonly requested in ${locality.name}?`,
      a: locality.localFocus,
    },
    {
      q: `Should I choose safety nets or invisible grills for a balcony in ${locality.name}?`,
      a: "Choose SS 316 invisible grills when you want a rigid, permanent architectural finish that preserves views, or choose UV-stabilized HDPE/nylon safety nets for pigeon blocking, pet enclosures, ducts, or reversible rental setups.",
    },
    {
      q: `How are installation costs calculated in ${locality.name}, ${city.name}?`,
      a: "Quotes depend on opening size (sq. ft.), selected material grade, anchor surface, balcony accessibility, and custom fitting details. We provide an itemised estimate after inspection.",
    },
  ];

  const schema = graph(
    webPageSchema({
      url,
      name: `${locality.headline} | ${siteConfig.name}`,
      description: locality.metaDescription,
    }),
    serviceSchema({
      name: locality.headline,
      description: locality.metaDescription,
      url,
      areaName: `${locality.name}, ${city.name}, ${city.district}, Karnataka`,
      serviceType: "Safety Nets & Invisible Grills",
    }),
    faqSchema(faqs),
    breadcrumbSchema(crumbs)
  );

  return (
    <>
      <JsonLd data={schema} id="locality-schema" />
      <Breadcrumbs items={crumbs} />

      <section className="relative overflow-hidden bg-charcoal text-ivory">
        <div className="container-px grid gap-8 py-12 sm:py-16 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="eyebrow bg-gold/15 text-gold-light">
              {locality.zoneLabel}
              {locality.pinCode ? ` • PIN ${locality.pinCode}` : ""}
            </span>
            <h1 className="mt-4 text-balance font-heading text-3xl font-extrabold leading-tight text-ivory sm:text-4xl lg:text-5xl">
              {locality.headline}
            </h1>
            <p className="mt-4 max-w-xl text-ivory/80">
              {locality.metaDescription}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#quote" className="btn-gold">
                Get a Free Quote <ArrowRight className="h-4 w-4" />
              </a>
              <CallButton
                label={`Call ${siteConfig.phoneDisplay}`}
                trackingContext={`locality_hero_${city.slug}_${locality.slug}`}
              />
              <WhatsAppButton
                message={waMsg}
                label="WhatsApp Us"
                trackingContext={`locality_hero_${city.slug}_${locality.slug}`}
              />
            </div>
            <div className="mt-6">
              <TrustBadges light />
            </div>
          </div>
          <div>
            <SmartImage
              src={hero}
              alt={`${locality.headline} by ${siteConfig.name}`}
              ratioClass="aspect-[4/3]"
              priority
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-px grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-heading text-2xl font-bold text-charcoal">
              Local Safety Solutions in {locality.name}, {city.name}
            </h2>
            <div className="prose-section mt-4">
              {locality.intro.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-5 flex items-start gap-3 rounded-xl border border-charcoal/10 bg-cream/60 p-4 text-sm text-charcoal/85">
              <ShieldIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
              <div>
                <p className="font-heading font-bold text-charcoal">
                  Typical Requirements in {locality.name}
                </p>
                <p className="mt-1 text-charcoal/80">{locality.localFocus}</p>
              </div>
            </div>

            <h3 className="mt-7 font-heading text-lg font-bold text-charcoal">
              Property Types Served in {locality.name}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {locality.propertyTypes.map((pt) => (
                <li
                  key={pt}
                  className="inline-flex items-center gap-1.5 rounded-full border border-charcoal/10 bg-white px-3.5 py-2 text-xs font-semibold text-charcoal/85"
                >
                  <CheckIcon className="h-3.5 w-3.5 text-gold-dark" /> {pt}
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="card p-6">
              <h3 className="font-heading text-lg font-bold">
                Nearby in {city.name}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {locality.nearbyLocalities.map((near) => {
                  const found = siblingLocalities.find(
                    (s) => s.name.toLowerCase() === near.toLowerCase()
                  );
                  return found ? (
                    <li key={near}>
                      <Link
                        href={`/locations/${city.slug}/${found.slug}`}
                        className="inline-flex items-center gap-1 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-semibold text-charcoal hover:bg-gold"
                      >
                        <MapPinIcon className="h-3 w-3" /> {near}
                      </Link>
                    </li>
                  ) : (
                    <li
                      key={near}
                      className="rounded-full border border-charcoal/10 bg-cream/60 px-3 py-1 text-xs text-charcoal/75"
                    >
                      {near}
                    </li>
                  );
                })}
              </ul>
              <div className="mt-5 space-y-2 border-t border-charcoal/10 pt-4">
                <Link href={`/locations/${city.slug}`} className="btn-dark w-full">
                  All {city.name} Coverage
                </Link>
                <a href="#quote" className="btn-gold w-full">
                  Request Quote in {locality.name}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section bg-cream/50">
        <div className="container-px">
          <SectionHeader
            eyebrow="Recommended Services"
            title={`Popular Services in ${locality.name}, ${city.name}`}
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recommended.map((svc) => (
              <ServiceCard
                key={svc.slug}
                service={svc}
                locationName={`${locality.name}, ${city.name}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-px">
          <SectionHeader
            eyebrow="Installation Process"
            title="4 steps from inspection to completion"
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FOUR_STEP_PROCESS.map((item) => (
              <div key={item.step} className="card p-5">
                <span className="font-heading text-2xl font-extrabold text-gold-dark">
                  {item.step}
                </span>
                <h3 className="mt-2 font-heading text-base font-bold text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-charcoal/75">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream/50">
        <div className="container-px">
          <SectionHeader
            eyebrow="FAQ"
            title={`FAQs for ${locality.name}, ${city.name}`}
          />
          <div className="mt-10">
            <FAQAccordionLazy faqs={faqs} />
          </div>
        </div>
      </section>

      <section className="section bg-charcoal text-ivory" id="quote">
        <div className="container-px grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader
              center={false}
              eyebrow="Get a Quote"
              title={
                <span className="text-ivory">
                  Request an inspection in {locality.name}
                </span>
              }
              subtitle={
                <span className="text-ivory/75">
                  Pre-filled enquiry for {locality.name}, {city.name}.
                </span>
              }
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <CallButton trackingContext={`locality_quote_${city.slug}_${locality.slug}`} />
              <WhatsAppButton
                message={waMsg}
                trackingContext={`locality_quote_${city.slug}_${locality.slug}`}
              />
            </div>
          </div>
          <div className="text-charcoal">
            <ContactFormLazy
              serviceOptions={serviceNames}
              defaultCity={city.displayName}
              defaultLocation={locality.name}
            />
          </div>
        </div>
      </section>

      <CTABand
        title={`Need safety nets or invisible grills in ${locality.name}?`}
        message={waMsg}
      />
    </>
  );
}

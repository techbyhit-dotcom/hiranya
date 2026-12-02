import Link from "next/link";
import { ResolvedPage } from "@/lib/routes";
import { buildPageContent, imageAlt } from "@/lib/seoContent";
import { buildInternalLinks, availableLocationLinks } from "@/lib/internalLinks";
import { getCategory } from "@/data/categories";
import { testimonialsFor } from "@/data/testimonials";
import { galleryImages, heroImage, galleryCaptions } from "@/lib/imageMap";
import { siteConfig, telLink, whatsappLink } from "@/lib/config";
import {
  graph,
  webPageSchema,
  serviceSchema,
  faqSchema,
  breadcrumbSchema,
  localBusinessSchema,
} from "@/lib/schema";

import { Breadcrumbs, Crumb } from "./Breadcrumbs";
import { SmartImage } from "./SmartImage";
import { TrustBadges } from "./TrustBadges";
import { SectionHeader } from "./Section";
import { FAQAccordionLazy, ContactFormLazy, GalleryLazy } from "./LazySections";
import { Testimonials } from "./Testimonials";
import { CTABand } from "./CTABand";
import { LinkGrid, LinkChips } from "./LinkSections";
import { CallButton, WhatsAppButton } from "./CTAButtons";
import { CheckIcon, ShieldIcon } from "./icons";
import { services } from "@/data/services";
import { JsonLd } from "./JsonLd";

const serviceNames = services.map((s) => s.name);

export function ServiceTemplate({ page }: { page: ResolvedPage }) {
  const c = buildPageContent(page);
  const links = buildInternalLinks(page);
  // On plain service hub pages, surface full location coverage (Feather Guard
  // style). Location pages already show nearby areas, so this is hub-only.
  const locationLinks = page.locationName
    ? null
    : availableLocationLinks(page.service);
  const category = getCategory(page.service.categorySlug);
  const url = `${siteConfig.url}/${page.slug}`;
  const alt = imageAlt(c.serviceTitle, c.locationName);

  const hero = heroImage(page.service.imageGroup, page.slug);
  const gallery = galleryImages(page.service.imageGroup, page.slug + "-gal", 6);
  const reviews = testimonialsFor(page.slug.length % 8, 4);

  // Breadcrumbs
  const crumbs: Crumb[] = [{ name: "Home", url: "/" }];
  if (category)
    crumbs.push({ name: category.name, url: `/categories/${category.slug}` });
  crumbs.push({ name: page.service.name, url: `/services/${page.service.slug}` });
  if (page.locationName) {
    if (page.area)
      crumbs.push({ name: page.area.name, url: `/areas/${page.area.slug}` });
    else if (page.city)
      crumbs.push({ name: page.city.name, url: `/cities/${page.city.slug}` });
  }
  if (page.intent)
    crumbs.push({ name: page.intent.label, url: `/${page.slug}` });

  const waMsg = `Hello Hiranya Enterprises, I'm interested in ${c.serviceTitle}${
    c.locationName ? ` in ${c.locationName}` : ""
  }. Please share a quote.`;

  const schemaAreaName =
    page.city?.slug === "bengaluru"
      ? page.area
        ? `${page.area.name}, Bengaluru, Bangalore, Karnataka`
        : "Bengaluru (Bangalore), Karnataka"
      : c.locationName;

  const schema = graph(
    webPageSchema({ url, name: c.h1, description: c.metaDescription }),
    serviceSchema({
      name: c.h1,
      description: c.metaDescription,
      url,
      areaName: schemaAreaName,
      serviceType: category?.name ?? "Home Safety",
    }),
    faqSchema(c.faqs),
    breadcrumbSchema(crumbs),
    localBusinessSchema({
      areaName: c.locationName || undefined,
      geo: page.city?.geo,
    })
  );

  return (
    <>
      <Breadcrumbs items={crumbs} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-charcoal text-ivory">
        <div className="absolute inset-0">
          <SmartImage
            src={hero}
            alt={alt}
            ratioClass="h-full"
            rounded="rounded-none"
            priority
            zoom={false}
            sizes="100vw"
            className="h-full w-full [&>img]:object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/85 to-charcoal/55" />
        </div>
        <div className="container-px relative grid gap-8 py-12 sm:py-16 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="eyebrow bg-gold/15 text-gold-light">
              {category?.name ?? "Home Safety"}
              {c.locationName ? ` • ${c.locationName}` : ""}
            </span>
            <h1 className="mt-4 text-balance font-heading text-3xl font-extrabold leading-tight text-ivory sm:text-4xl lg:text-5xl">
              {c.h1}
            </h1>
            <p className="mt-4 max-w-xl text-ivory/80">{c.heroIntro}</p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold/15 px-4 py-2 text-sm font-semibold text-gold-light">
              <ShieldIcon className="h-4 w-4" /> Free site inspection &
              measurement
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <CallButton label={`Call ${siteConfig.phoneDisplay}`} />
              <WhatsAppButton message={waMsg} />
            </div>
            <div className="mt-6">
              <TrustBadges light />
            </div>
          </div>
          <div className="hidden lg:block">
            <SmartImage src={hero} alt={alt} ratioClass="aspect-[4/3]" />
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="section">
        <div className="container-px grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="prose-section">
              {c.introParagraphs.map((p, i) => (
                <p key={i} className={i === 0 ? "text-lg text-charcoal/80" : ""}>
                  {p}
                </p>
              ))}
            </div>

            <h2 className="mt-8 font-heading text-2xl font-bold">
              {c.whatIsHeading}
            </h2>
            <div className="prose-section mt-3">
              {c.whatIsParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {c.localSeoHeading && c.localSeoParagraphs && (
              <div className="mt-8">
                <h2 className="font-heading text-2xl font-bold">
                  {c.localSeoHeading}
                </h2>
                <div className="prose-section mt-3">
                  {c.localSeoParagraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                {c.localHighlights && c.localHighlights.length > 0 && (
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {c.localHighlights.map((h) => (
                      <div
                        key={h.title}
                        className="rounded-xl border border-charcoal/10 bg-cream/40 p-4"
                      >
                        <h3 className="font-heading text-sm font-bold text-charcoal">
                          {h.title}
                        </h3>
                        <p className="mt-1 text-xs text-charcoal/70">
                          {h.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sticky quote card */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="card p-6">
              <h3 className="font-heading text-lg font-bold">
                Get a Free Quote
              </h3>
              <p className="mt-1 text-sm text-charcoal/70">
                {c.serviceTitle}
                {c.locationName ? ` in ${c.locationName}` : ""}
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
                <Link href="/contact" className="btn-outline w-full">
                  Request Callback
                </Link>
              </div>
              <ul className="mt-5 space-y-2 text-xs text-charcoal/70">
                {["Free inspection", "Premium materials", "Warranty support"].map(
                  (t) => (
                    <li key={t} className="flex items-center gap-2">
                      <CheckIcon className="h-3.5 w-3.5 text-gold-dark" /> {t}
                    </li>
                  )
                )}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Benefits */}
      <section className="section bg-cream/50">
        <div className="container-px">
          <SectionHeader
            eyebrow="Benefits"
            title={`Why choose our ${c.serviceKeyword}?`}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.benefits.map((b) => (
              <div key={b.title} className="card card-hover p-5">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-gold/10 text-gold-dark">
                  <CheckIcon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 font-heading text-base font-bold">
                  {b.title}
                </h3>
                <p className="mt-1 text-sm text-charcoal/70">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Where we install + Materials */}
      <section className="section">
        <div className="container-px grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-2xl font-bold">Where We Install</h2>
            <p className="mt-2 text-sm text-charcoal/70">
              {c.serviceTitle} can be installed across a wide range of spaces:
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-2.5">
              {c.whereInstall.map((w) => (
                <li
                  key={w}
                  className="flex items-center gap-2 rounded-xl border border-charcoal/10 bg-white px-3 py-2.5 text-sm"
                >
                  <CheckIcon className="h-4 w-4 text-gold-dark" /> {w}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-heading text-2xl font-bold">Materials We Use</h2>
            <p className="mt-2 text-sm text-charcoal/70">
              We use premium, corrosion-resistant materials for long-lasting
              performance:
            </p>
            <ul className="mt-5 space-y-2.5">
              {c.materials.map((m) => (
                <li
                  key={m}
                  className="flex items-center gap-2.5 rounded-xl border border-charcoal/10 bg-white px-4 py-3 text-sm"
                >
                  <span className="h-2 w-2 rounded-full bg-gold" /> {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Installation process */}
      <section className="section bg-charcoal text-ivory">
        <div className="container-px">
          <SectionHeader
            eyebrow="How It Works"
            title={<span className="text-ivory">Our installation process</span>}
            subtitle={
              <span className="text-ivory/70">
                A simple, transparent process from inspection to handover.
              </span>
            }
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.installSteps.map((step, i) => (
              <div
                key={step.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <span className="font-heading text-3xl font-extrabold text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-heading text-lg font-bold text-ivory">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm text-ivory/70">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Price + Warranty */}
      <section className="section">
        <div className="container-px grid gap-8 lg:grid-cols-2">
          <div className="card p-7">
            <h2 className="font-heading text-2xl font-bold">{c.priceHeading}</h2>
            <div className="prose-section mt-3">
              {c.priceParagraphs.map((p, i) => (
                <p key={i} className={i === 1 ? "font-semibold text-charcoal" : ""}>
                  {p}
                </p>
              ))}
            </div>
            <CallButton className="mt-2" label="Get Free Estimate" />
          </div>
          <div className="card p-7">
            <h2 className="font-heading text-2xl font-bold">
              Warranty & Support
            </h2>
            <p className="prose-section mt-3 text-charcoal/80">
              {c.warrantyParagraph}
            </p>
            <div className="mt-4 flex items-center gap-3 rounded-xl bg-gold/10 p-4">
              <ShieldIcon className="h-6 w-6 text-gold-dark" />
              <p className="text-sm font-medium text-charcoal">
                Genuine materials, professional fixing and dependable after-sales
                support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section bg-cream/50">
        <div className="container-px">
          <SectionHeader eyebrow="Gallery" title={`${c.serviceTitle} gallery`} />
          <div className="mt-10">
            <GalleryLazy images={gallery} altBase={alt} captions={galleryCaptions} />
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="section">
        <div className="container-px">
          <SectionHeader
            eyebrow="Reviews"
            title="What our customers say"
          />
          <div className="mt-10">
            <Testimonials items={reviews} />
          </div>
        </div>
      </section>

      {/* Internal links */}
      <section className="section bg-cream/50">
        <div className="container-px space-y-10">
          {locationLinks && (
            <div className="space-y-6">
              <LinkChips
                title={`Available locations for ${c.serviceTitle}`}
                links={locationLinks.cityLinks}
              />
              {locationLinks.groups.map((g) => (
                <LinkChips
                  key={g.city.slug}
                  title={`${c.serviceTitle} in ${g.city.name} areas`}
                  links={g.links}
                />
              ))}
            </div>
          )}
          {links.nearby.length > 0 && (
            <LinkGrid
              title={`${c.serviceTitle} in nearby areas`}
              links={links.nearby}
            />
          )}
          <LinkGrid title="Related services" links={links.related} />
          <div className="grid gap-10 lg:grid-cols-2">
            <LinkChips title="Available in other cities" links={links.relatedCities} />
            <LinkChips title="Popular services" links={links.popularServices} />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section">
        <div className="container-px">
          <SectionHeader
            eyebrow="FAQ"
            title={`${c.serviceTitle} FAQs${
              c.locationName ? ` in ${c.locationName}` : ""
            }`}
          />
          <div className="mt-10">
            <FAQAccordionLazy faqs={c.faqs} />
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section bg-charcoal text-ivory" id="contact">
        <div className="container-px grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader
              center={false}
              eyebrow="Contact Us"
              title={
                <span className="text-ivory">
                  Book your free inspection today
                </span>
              }
              subtitle={
                <span className="text-ivory/70">
                  Share your details and we will get back to you on WhatsApp with
                  a quote.
                </span>
              }
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <CallButton />
              <WhatsAppButton message={waMsg} />
            </div>
          </div>
          <div className="text-charcoal">
            <ContactFormLazy
              serviceOptions={serviceNames}
              defaultService={page.service.name}
              defaultLocation={c.locationName}
            />
          </div>
        </div>
      </section>

      <CTABand
        title={`Looking for ${c.serviceTitle}${
          c.locationName ? ` in ${c.locationName}` : ""
        }?`}
        message={waMsg}
      />

      <JsonLd data={schema} id="service-page-schema" />
    </>
  );
}

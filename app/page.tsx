import Link from "next/link";
import { HomeHero } from "@/components/HomeHero";
import { SectionHeader } from "@/components/Section";
import {
  FAQAccordionLazy,
  ContactFormLazy,
  StatsCounterLazy,
  GalleryLazy,
} from "@/components/LazySections";
import { ServiceCard } from "@/components/ServiceCard";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Testimonials } from "@/components/Testimonials";
import { SmartImage } from "@/components/SmartImage";
import { CallButton, WhatsAppButton } from "@/components/CTAButtons";
import { TrustBadges } from "@/components/TrustBadges";
import { JsonLd } from "@/components/JsonLd";
import { ArrowRight, MapPinIcon, CheckIcon } from "@/components/icons";

import { featuredServices, services, getService } from "@/data/services";
import { categories } from "@/data/categories";
import { cities } from "@/data/cities";
import { primaryLocations, curatedLocalitiesForCity } from "@/data/locations";
import { testimonialsFor } from "@/data/testimonials";
import { generateFaqs } from "@/data/faqs";
import { galleryImages, heroImage, firstImage, galleryCaptions } from "@/lib/imageMap";
import { graph, faqSchema, serviceSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/config";
import { areasByCity } from "@/data/areas";

const serviceNames = services.map((s) => s.name);

export default function HomePage() {
  const heroImages = galleryImages("invisible-grills", "home-hero", 3);
  const gallery = [
    heroImage("invisible-grills", "g1"),
    heroImage("safety-nets", "g2"),
    heroImage("invisible-grills-window", "g3"),
    heroImage("cloth-hangers", "g4"),
    heroImage("sports-nets", "g5"),
    heroImage("bird-spikes", "g6"),
  ];
  const homeFaqs = generateFaqs(
    {
      service: "invisible grills and safety nets",
      serviceTitle: "Invisible Grills & Safety Nets",
      location: "",
      materialLine: "marine-grade stainless steel cable",
      seed: "home",
    },
    10
  );
  const reviews = testimonialsFor(0, 4);

  const invisible = getService("invisible-grills")!;
  const safety = getService("safety-nets")!;

  const schema = graph(
    faqSchema(homeFaqs),
    serviceSchema({
      name: "Invisible Grills & Safety Nets",
      description: siteConfig.description,
      url: siteConfig.url,
      areaName: "",
      serviceType: "Home Safety Solutions",
    })
  );

  return (
    <>
      <JsonLd data={schema} id="home-schema" />
      <HomeHero images={heroImages} />

      {/* About */}
      <section className="section" id="about">
        <div className="container-px grid items-center gap-10 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-4">
            <SmartImage
              src={heroImage("invisible-grills", "about1")}
              alt="Invisible grills installation by Hiranya Enterprises"
              ratioClass="aspect-[3/4]"
              className="mt-8"
            />
            <SmartImage
              src={heroImage("safety-nets", "about2")}
              alt="Balcony safety nets by Hiranya Enterprises"
              ratioClass="aspect-[3/4]"
            />
          </div>
          <div>
            <SectionHeader
              center={false}
              eyebrow="About Hiranya Enterprises"
              title="Premium safety solutions, built around your family"
              subtitle="We design, supply and install premium invisible grills, safety nets and bird protection systems for homes, apartments and commercial spaces across Karnataka."
            />
            <div className="prose-section mt-6">
              <p>
                At Hiranya Enterprises, safety is never a compromise on style.
                Our certified team uses marine-grade materials and proven
                installation methods to deliver protection that lasts - without
                blocking your view, light or airflow.
              </p>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <Pillar title="Our Vision" text="To make every home in Karnataka safer with premium, near-invisible solutions." />
              <Pillar title="Our Mission" text="Honest pricing, premium materials and flawless installation, every time." />
              <Pillar title="Our Promise" text="Clean finishing, on-time service and dependable after-sales support." />
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/about" className="btn-dark">
                Learn More <ArrowRight className="h-4 w-4" />
              </Link>
              <CallButton />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="dark-gradient">
        <div className="container-px py-14">
          <StatsCounterLazy />
        </div>
      </section>

      {/* Services grid */}
      <section className="section bg-cream/50" id="services">
        <div className="container-px">
          <SectionHeader
            eyebrow="Our Services"
            title="Complete home & building safety solutions"
            subtitle="From invisible grills to safety nets, bird protection and cloth hangers - everything you need from one trusted team."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.slice(0, 12).map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/services" className="btn-outline">
              View All Services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Invisible Grills featured (strongest) */}
      <FeaturedService
        service={invisible}
        eyebrow="Most Popular"
        title="Invisible Grills – uninterrupted views, total safety"
        points={[
          "Marine-grade SS 316 high-tension cables",
          "Child-safe & pet-safe with tight spacing",
          "Almost invisible from a few feet away",
          "Rust-resistant, low-maintenance and durable",
          "Custom-fitted for balconies, windows & high-rises",
        ]}
        reverse={false}
      />

      {/* Safety Nets featured */}
      <FeaturedService
        service={safety}
        eyebrow="Family Favourite"
        title="Safety Nets – affordable protection that blends in"
        points={[
          "UV-stabilized HDPE & nylon nets",
          "Ideal for children, pets and birds",
          "Transparent mesh that preserves your view",
          "Corrosion-free hooks and even tensioning",
          "Quick, clean and budget-friendly installation",
        ]}
        reverse
        bg="bg-cream/50"
      />

      {/* Why choose us */}
      <section className="section">
        <div className="container-px">
          <SectionHeader
            eyebrow="Why Choose Us"
            title="Trusted by hundreds of families & businesses"
            subtitle="Premium materials, certified installation and honest pricing - the Hiranya Enterprises difference."
          />
          <div className="mt-10">
            <WhyChooseUs />
          </div>
        </div>
      </section>

      {/* Service areas */}
      <section className="section bg-charcoal text-ivory">
        <div className="container-px">
          <SectionHeader
            eyebrow="Areas We Serve"
            title={<span className="text-ivory">Serving Hosapete, Hubballi, Dharwad, Ballari, Bengaluru &amp; Mysuru</span>}
            subtitle={
              <span className="text-ivory/70">
                Custom safety net and invisible grill installation across North, Central, and South Karnataka.
              </span>
            }
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {primaryLocations.slice(0, 4).map((loc) => {
              const localities = curatedLocalitiesForCity(loc.slug).slice(0, 6);
              return (
                <div key={loc.slug} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                  <div className="flex items-center gap-2">
                    <MapPinIcon className="h-5 w-5 shrink-0 text-gold" />
                    <h3 className="font-heading text-lg font-bold text-ivory">
                      {loc.displayName}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs text-ivory/70">
                    {loc.district} District • PIN {loc.pinCodes.join(", ")}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {localities.map((sub) => (
                      <Link
                        key={sub.slug}
                        href={`/locations/${loc.slug}/${sub.slug}`}
                        className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-ivory/85 hover:bg-gold hover:text-charcoal"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold hover:text-gold-light"
                  >
                    Explore {loc.name} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            {primaryLocations.slice(4).map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-ivory hover:bg-gold hover:text-charcoal"
              >
                {loc.displayName} →
              </Link>
            ))}
            <Link
              href="/locations"
              className="rounded-full border border-gold/40 bg-gold/15 px-4 py-1.5 text-xs font-semibold text-gold-light hover:bg-gold hover:text-charcoal"
            >
              View All Locations →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {cities.map((city) => {
              const areas = areasByCity(city.slug).slice(0, 10);
              return (
                <div key={city.slug} className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                  <div className="flex items-center gap-2">
                    <MapPinIcon className="h-5 w-5 text-gold" />
                    <h3 className="font-heading text-xl font-bold text-ivory">
                      {city.name}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm text-ivory/70">{city.intro}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {areas.map((a) => (
                      <Link
                        key={a.slug}
                        href={`/invisible-grills-${a.slug}`}
                        className="rounded-full bg-white/10 px-3 py-1.5 text-xs text-ivory/80 hover:bg-gold hover:text-charcoal"
                      >
                        {a.name}
                      </Link>
                    ))}
                  </div>
                  <Link
                    href={`/cities/${city.slug}`}
                    className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-gold hover:text-gold-light"
                  >
                    Explore {city.name} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section">
        <div className="container-px">
          <SectionHeader
            eyebrow="Our Work"
            title="A glimpse of our recent installations"
            subtitle="Clean finishing and premium materials on every project."
          />
          <div className="mt-10">
            <GalleryLazy
              images={gallery}
              altBase="Hiranya Enterprises installation"
              captions={galleryCaptions}
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-cream/50">
        <div className="container-px">
          <SectionHeader
            eyebrow="Testimonials"
            title="What our customers say"
            subtitle="Real reviews from families and businesses across Bengaluru & Mysuru."
          />
          <div className="mt-10">
            <Testimonials items={reviews} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container-px">
          <SectionHeader
            eyebrow="FAQ"
            title="Frequently asked questions"
          />
          <div className="mt-10">
            <FAQAccordionLazy faqs={homeFaqs} />
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section bg-charcoal text-ivory" id="contact">
        <div className="container-px grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader
              center={false}
              eyebrow="Get In Touch"
              title={<span className="text-ivory">Request your free quote</span>}
              subtitle={
                <span className="text-ivory/70">
                  Fill the form and we will reach out on WhatsApp, or call us
                  directly for an instant response.
                </span>
              }
            />
            <div className="mt-6">
              <TrustBadges light />
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <CallButton />
              <WhatsAppButton />
            </div>
            <ul className="mt-8 space-y-3 text-sm text-ivory/80">
              {[
                "Free site inspection & measurement",
                "Transparent, itemised pricing",
                "Certified technicians & premium materials",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CheckIcon className="h-4 w-4 text-gold" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="text-charcoal">
            <ContactFormLazy serviceOptions={serviceNames} />
          </div>
        </div>
      </section>
    </>
  );
}

function Pillar({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-xl border border-charcoal/10 bg-white p-4">
      <h4 className="font-heading text-sm font-bold text-gold-dark">{title}</h4>
      <p className="mt-1 text-xs text-charcoal/70">{text}</p>
    </div>
  );
}

function FeaturedService({
  service,
  eyebrow,
  title,
  points,
  reverse,
  bg = "",
}: {
  service: ReturnType<typeof getService>;
  eyebrow: string;
  title: string;
  points: string[];
  reverse: boolean;
  bg?: string;
}) {
  if (!service) return null;
  const imgs = galleryImages(service.imageGroup, service.slug + "-feat", 2);
  return (
    <section className={`section ${bg}`}>
      <div className="container-px grid items-center gap-10 lg:grid-cols-2">
        <div className={`grid grid-cols-2 gap-4 ${reverse ? "lg:order-2" : ""}`}>
          <SmartImage src={imgs[0]} alt={`${service.name} by Hiranya Enterprises`} ratioClass="aspect-[3/4]" className="mt-8" />
          <SmartImage src={imgs[1] ?? imgs[0]} alt={`${service.name} closeup`} ratioClass="aspect-[3/4]" />
        </div>
        <div className={reverse ? "lg:order-1" : ""}>
          <span className="eyebrow mb-4">{eyebrow}</span>
          <h2 className="text-balance text-3xl font-bold sm:text-4xl">{title}</h2>
          <p className="mt-4 text-charcoal/70">{service.shortDescription}</p>
          <ul className="mt-6 space-y-2.5">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-sm text-charcoal/80">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={`/services/${service.slug}`} className="btn-gold">
              Explore {service.name} <ArrowRight className="h-4 w-4" />
            </Link>
            <CallButton />
          </div>
        </div>
      </div>
    </section>
  );
}

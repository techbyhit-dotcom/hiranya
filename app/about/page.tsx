import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/Section";
import { StatsCounterLazy } from "@/components/LazySections";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { SmartImage } from "@/components/SmartImage";
import { CTABand } from "@/components/CTABand";
import { CallButton, WhatsAppButton } from "@/components/CTAButtons";
import { buildMetadata } from "@/lib/metadata";
import { heroImage } from "@/lib/imageMap";
import { siteConfig } from "@/lib/config";
import { CheckIcon } from "@/components/icons";

export const metadata: Metadata = buildMetadata({
  title: `About ${siteConfig.name} | Premium Safety Solutions in Karnataka`,
  description: `Learn about ${siteConfig.name} - a trusted provider of premium invisible grills, safety nets and bird protection across Bengaluru and Mysuru. Certified installation, premium materials, honest pricing.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Premium safety solutions, engineered around your family"
        subtitle={`${siteConfig.name} designs, supplies and installs premium invisible grills, safety nets and bird protection for homes, apartments and businesses across Karnataka.`}
        crumbs={[
          { name: "Home", url: "/" },
          { name: "About", url: "/about" },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <CallButton />
          <WhatsAppButton />
        </div>
      </PageHero>

      <section className="section">
        <div className="container-px grid items-center gap-10 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-4">
            <SmartImage src={heroImage("invisible-grills", "about-a")} alt="Invisible grills work" ratioClass="aspect-[3/4]" className="mt-8" />
            <SmartImage src={heroImage("safety-nets", "about-b")} alt="Safety nets work" ratioClass="aspect-[3/4]" />
          </div>
          <div className="prose-section">
            <SectionHeader
              center={false}
              eyebrow="Our Story"
              title="Safety without compromise"
            />
            <p className="mt-6">
              Hiranya Enterprises was founded with a simple belief: families
              should never have to choose between safety and beauty. Over the
              years, we have helped thousands of homes and businesses across
              Bengaluru and Mysuru protect what matters most.
            </p>
            <p>
              From near-invisible balcony grills to durable safety nets and
              humane bird protection, every solution we install is custom-fitted,
              built with premium materials and finished to the highest standard.
            </p>
          </div>
        </div>
      </section>

      <section className="dark-gradient">
        <div className="container-px py-14">
          <StatsCounterLazy />
        </div>
      </section>

      <section className="section bg-cream/50">
        <div className="container-px grid gap-6 sm:grid-cols-3">
          {[
            { t: "Our Vision", d: "To make every home and building in Karnataka safer with premium, near-invisible protection solutions that last for years." },
            { t: "Our Mission", d: "To deliver honest pricing, premium materials and flawless installation, backed by dependable after-sales support." },
            { t: "Customer Commitment", d: "Clean finishing, on-time service and complete transparency from inspection to handover - every single time." },
          ].map((x) => (
            <div key={x.t} className="card p-7">
              <h3 className="font-heading text-lg font-bold text-gold-dark">{x.t}</h3>
              <p className="mt-2 text-sm text-charcoal/70">{x.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container-px">
          <SectionHeader eyebrow="Why Choose Us" title="The Hiranya Enterprises difference" />
          <div className="mt-10">
            <WhyChooseUs />
          </div>
        </div>
      </section>

      <section className="section bg-cream/50">
        <div className="container-px">
          <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-soft">
            <h2 className="font-heading text-2xl font-bold">What we promise</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                "Free site inspection & measurement",
                "Marine-grade, UV-stabilized materials",
                "Certified, experienced technicians",
                "Transparent, itemised pricing",
                "Clean, gap-free finishing",
                "Warranty & maintenance support",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2 text-sm text-charcoal/80">
                  <CheckIcon className="h-4 w-4 text-gold-dark" /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Link href="/services" className="btn-dark">Explore our services</Link>
            </div>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}

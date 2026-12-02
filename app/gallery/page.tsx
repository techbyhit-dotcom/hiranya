import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { GalleryLazy } from "@/components/LazySections";
import { CTABand } from "@/components/CTABand";
import { buildMetadata } from "@/lib/metadata";
import { groupImages } from "@/lib/imageMap";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = buildMetadata({
  title: `Gallery | Our Installations | ${siteConfig.name}`,
  description:
    "Browse our gallery of invisible grills, safety nets, balcony nets, cloth hangers, sports nets and bird spikes installations across Bengaluru & Mysuru.",
  path: "/gallery",
});

const groups: { group: string; label: string }[] = [
  { group: "invisible-grills", label: "Invisible Grills" },
  { group: "invisible-grills-window", label: "Window Invisible Grills" },
  { group: "safety-nets", label: "Safety Nets" },
  { group: "children-safety-nets", label: "Child Safety Nets" },
  { group: "pet-safety-nets", label: "Pet Safety Nets" },
  { group: "duct-area-nets", label: "Duct & Industrial Nets" },
  { group: "cloth-hangers", label: "Cloth Hangers" },
  { group: "sports-nets", label: "Sports Nets" },
  { group: "bird-spikes", label: "Bird Spikes" },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="A showcase of our premium installations"
        subtitle="Real projects across Bengaluru & Mysuru - clean finishing, premium materials and complete safety."
        crumbs={[
          { name: "Home", url: "/" },
          { name: "Gallery", url: "/gallery" },
        ]}
      />

      {groups.map((g, i) => {
        const imgs = groupImages(g.group).slice(0, 9);
        if (!imgs.length) return null;
        return (
          <section key={g.group} className={`section ${i % 2 ? "bg-cream/50" : ""}`}>
            <div className="container-px">
              <h2 className="mb-8 font-heading text-2xl font-bold">{g.label}</h2>
              <GalleryLazy images={imgs} altBase={`${g.label} by ${siteConfig.name}`} />
            </div>
          </section>
        );
      })}

      <CTABand />
    </>
  );
}

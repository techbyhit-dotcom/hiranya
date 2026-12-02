import { pickMany } from "@/lib/slugify";
import { siteConfig } from "@/lib/config";

export interface FAQ {
  q: string;
  a: string;
}

interface FaqContext {
  service: string; // e.g. "invisible grills"
  serviceTitle: string; // e.g. "Invisible Grills"
  location: string; // e.g. "Whitefield" or "Bengaluru" ("" for generic)
  materialLine: string; // first material summary
  seed: string;
}

function loc(location: string): string {
  return location ? ` in ${location}` : "";
}

export function generateFaqs(ctx: FaqContext, count = 12): FAQ[] {
  const { service, serviceTitle, location, materialLine, seed } = ctx;
  const where = location || siteConfig.state;

  const pool: FAQ[] = [
    {
      q: `What is the cost of ${service}${loc(location)}?`,
      a: `The cost of ${service}${loc(
        location
      )} depends on the area size, material grade, installation height and fixing method. After a free site inspection, Hiranya Enterprises shares a transparent, itemised quote. Call ${siteConfig.phoneDisplay} for an estimate.`,
    },
    {
      q: `Do you provide ${service}${loc(location)}?`,
      a: `Yes. Hiranya Enterprises provides professional ${service} supply and installation${loc(
        location
      )} for homes, apartments, villas and commercial properties.`,
    },
    {
      q: `How long does ${service} installation take${loc(location)}?`,
      a: `Most residential installations are completed within a few hours to a day, depending on the area size and access. Larger or commercial projects are scheduled after measurement.`,
    },
    {
      q: `Do you offer a warranty on ${service}?`,
      a: `Yes. Warranty and after-sales support depend on the selected material and installation type. The exact terms are explained in writing before installation.`,
    },
    {
      q: `Are your ${service} products rust-proof and durable?`,
      a: `We use ${materialLine.toLowerCase()} and other premium, corrosion-resistant materials chosen for long life in local weather conditions.`,
    },
    {
      q: `Do you provide free inspection${loc(location)}?`,
      a: `Yes, Hiranya Enterprises offers a free site inspection and measurement${loc(
        location
      )} before sharing a final quote. There is no obligation to proceed.`,
    },
    {
      q: `Which areas do you serve near ${where}?`,
      a: `We serve ${where} and all surrounding neighbourhoods across Bengaluru and Mysuru. Share your exact location on WhatsApp and we will confirm availability.`,
    },
    {
      q: `Is ${service} suitable for children?`,
      a: `Yes. When installed with the recommended spacing and tension, ${service} is a safe, reliable solution for homes with young children.`,
    },
    {
      q: `Is ${service} suitable for pets?`,
      a: `Yes. ${serviceTitle} is commonly installed in homes with cats and dogs to keep pets safe on balconies and near windows.`,
    },
    {
      q: `Do you provide same-day or next-day installation${loc(location)}?`,
      a: `Subject to availability and material readiness, fast-track installation can often be arranged. Contact us early in the day on ${siteConfig.phoneDisplay} to check slots.`,
    },
    {
      q: `Which material is used for ${service}?`,
      a: `We use ${materialLine.toLowerCase()} along with rust-resistant fittings and fasteners. The exact material is finalised based on your requirement and budget.`,
    },
    {
      q: `Can ${service} be customised to my space?`,
      a: `Absolutely. Every installation is custom-measured and fitted to your balcony, window or area for a clean, gap-free finish.`,
    },
    {
      q: `How can I book ${service} installation${loc(location)}?`,
      a: `Booking is simple: call or WhatsApp ${siteConfig.phoneDisplay}, share a few photos and your location, and we will arrange a free inspection.`,
    },
    {
      q: `Do you provide maintenance for ${service}?`,
      a: `Yes, we offer periodic maintenance, cleaning and tension or fitting checks to keep your ${service} performing like new.`,
    },
    {
      q: `Do you provide repair service${loc(location)}?`,
      a: `Yes. We repair, re-tension and replace damaged sections of ${service}${loc(
        location
      )} to restore full safety and appearance.`,
    },
    {
      q: `Why choose Hiranya Enterprises for ${service}?`,
      a: `Hiranya Enterprises combines premium materials, certified technicians, transparent pricing, clean finishing and dependable after-sales support - making us a trusted choice${loc(
        location
      )}.`,
    },
  ];

  // Always include the first two anchor FAQs, then a stable rotating selection.
  const anchors = pool.slice(0, 2);
  const rest = pickMany(pool.slice(2), seed, Math.max(0, count - 2));
  return [...anchors, ...rest];
}

import dynamic from "next/dynamic";

const faqSkeleton = (
  <div
    className="mx-auto max-w-3xl animate-pulse space-y-3 rounded-2xl border border-charcoal/10 bg-white p-5"
    aria-busy="true"
    aria-label="Loading FAQs"
  >
    {Array.from({ length: 4 }, (_, i) => (
      <div key={i} className="h-12 rounded-lg bg-cream" />
    ))}
  </div>
);

const formSkeleton = (
  <div
    className="animate-pulse rounded-2xl border border-charcoal/10 bg-white p-6"
    aria-busy="true"
    aria-label="Loading form"
  >
    <div className="h-10 rounded-lg bg-cream" />
    <div className="mt-3 h-10 rounded-lg bg-cream" />
    <div className="mt-3 h-24 rounded-lg bg-cream" />
    <div className="mt-4 h-11 w-32 rounded-full bg-cream" />
  </div>
);

const statsSkeleton = (
  <div
    className="grid animate-pulse grid-cols-2 gap-4 sm:grid-cols-4"
    aria-busy="true"
  >
    {Array.from({ length: 4 }, (_, i) => (
      <div key={i} className="h-20 rounded-xl bg-cream" />
    ))}
  </div>
);

/** Below-the-fold FAQ — code-split, no SSR hydration cost on first paint. */
export const FAQAccordionLazy = dynamic(
  () => import("./FAQAccordion").then((m) => m.FAQAccordion),
  { loading: () => faqSkeleton }
);

/** Contact form — deferred until section is near viewport. */
export const ContactFormLazy = dynamic(
  () => import("./ContactForm").then((m) => m.ContactForm),
  { loading: () => formSkeleton }
);

/** Animated stats — homepage only, deferred. */
export const StatsCounterLazy = dynamic(
  () => import("./StatsCounter").then((m) => m.StatsCounter),
  { loading: () => statsSkeleton }
);

export { GalleryLazy } from "./GalleryLazy";

import Link from "next/link";
import { featuredServices } from "@/data/services";
import { CallButton, WhatsAppButton } from "@/components/CTAButtons";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-px flex flex-col items-center py-16 text-center">
        <span className="font-heading text-7xl font-extrabold text-gold">404</span>
        <h1 className="mt-4 font-heading text-3xl font-bold">Page not found</h1>
        <p className="mt-3 max-w-md text-charcoal/70">
          The page you are looking for may have moved. Explore our popular
          services or get in touch for a free quote.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-dark">Back to Home</Link>
          <CallButton />
          <WhatsAppButton />
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {featuredServices.slice(0, 8).map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="rounded-full border border-charcoal/10 bg-white px-4 py-2 text-sm text-charcoal/75 hover:border-gold hover:text-gold-dark"
            >
              {s.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

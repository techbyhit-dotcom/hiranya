import { CallButton, WhatsAppButton } from "./CTAButtons";
import { siteConfig } from "@/lib/config";

export function CTABand({
  title = "Get a Free Site Inspection Today",
  subtitle,
  message,
}: {
  title?: string;
  subtitle?: string;
  message?: string;
}) {
  return (
    <section className="section">
      <div className="container-px">
        <div className="dark-gradient relative overflow-hidden rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-gold/10 blur-3xl" />
          <h2 className="relative mx-auto max-w-2xl text-balance text-2xl font-bold text-ivory sm:text-3xl">
            {title}
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl text-sm text-ivory/70 sm:text-base">
            {subtitle ??
              `Talk to Hiranya Enterprises for premium materials, certified installation and honest pricing. Call ${siteConfig.phoneDisplay} or message us on WhatsApp.`}
          </p>
          <div className="relative mt-7 flex flex-wrap justify-center gap-3">
            <CallButton label={`Call ${siteConfig.phoneDisplay}`} />
            <WhatsAppButton message={message} />
          </div>
        </div>
      </div>
    </section>
  );
}

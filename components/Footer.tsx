import Link from "next/link";
import { Logo } from "./Logo";
import { siteConfig, telLink, mailLink, whatsappLink } from "@/lib/config";
import { footerColumns, footerUtilityLinks } from "@/lib/footerLinks";
import { PhoneIcon, MailIcon, WhatsAppIcon, MapPinIcon } from "./icons";

export function Footer() {
  const year = new Date().getFullYear();
  const columns = footerColumns();

  return (
    <footer className="mt-10 bg-charcoal text-ivory/80">
      <div className="container-px grid gap-10 py-14 lg:grid-cols-12">
        {/* About */}
        <div className="lg:col-span-3">
          <Logo light priority={false} />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/70">
            {siteConfig.name} provides invisible grills, safety nets,
            balcony nets, bird &amp; pigeon nets, cloth hangers, sports nets and bird
            spikes across Hosapete, Hubballi, Dharwad, Ballari, Koppal,
            Gangavathi, Sandur, Bengaluru and Mysuru.
          </p>
          <ul className="mt-5 space-y-2 text-sm">
            <li>
              <a href={telLink} className="flex items-center gap-2 hover:text-gold-light">
                <PhoneIcon className="h-4 w-4 text-gold" /> {siteConfig.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={mailLink} className="flex items-center gap-2 hover:text-gold-light">
                <MailIcon className="h-4 w-4 text-gold" /> {siteConfig.email}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink("Hello Hiranya Enterprises, I would like a free quote.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-gold-light"
              >
                <WhatsAppIcon className="h-4 w-4 text-gold" /> WhatsApp Chat
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPinIcon className="h-4 w-4 text-gold" /> Hosapete, Hubballi, Dharwad, Ballari, Bengaluru &amp; Mysuru
            </li>
            {siteConfig.googleBusinessProfileUrl && (
              <li>
                <a
                  href={siteConfig.googleBusinessProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold-light hover:underline"
                >
                  View Google Business Profile →
                </a>
              </li>
            )}
          </ul>
        </div>

        {/* SEO link columns (services, service-location pages, area hubs) */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-5">
          {columns.map((col) => (
            <FooterCol key={col.title} title={col.title}>
              {col.links.map((l) => (
                <FooterLink key={l.href} href={l.href}>
                  {l.label}
                </FooterLink>
              ))}
            </FooterCol>
          ))}
        </div>
      </div>

      {/* Quick links / sitemap row */}
      <div className="border-t border-white/10">
        <div className="container-px flex flex-wrap gap-x-6 gap-y-2 py-5 text-sm">
          {footerUtilityLinks.map((l) => (
            <Link key={l.href} href={l.href} className="text-ivory/70 hover:text-gold-light">
              {l.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Social + bottom */}
      <div className="border-t border-white/10">
        <div className="container-px flex flex-col items-center justify-between gap-3 py-5 text-xs text-ivory/60 sm:flex-row">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">Facebook</a>
            <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">Instagram</a>
            <a href={siteConfig.social.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">YouTube</a>
          </div>
          <p>
            Designed by{" "}
            <a
              href={siteConfig.credit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold hover:text-gold-light"
            >
              {siteConfig.credit.label}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-ivory">
        {title}
      </h3>
      <ul className="mt-4 space-y-2 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-ivory/70 hover:text-gold-light">
        {children}
      </Link>
    </li>
  );
}

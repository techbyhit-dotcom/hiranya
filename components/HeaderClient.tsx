"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { ChevronDown, MenuIcon, CloseIcon, PhoneIcon, WhatsAppIcon } from "./icons";
import { mainNav, type MegaAreaColumn, type MegaServiceColumn } from "@/lib/nav";
import { telLink, whatsappLink, siteConfig } from "@/lib/config";

const quoteMessage = "Hello Hiranya Enterprises, I would like a free quote.";

export function HeaderClient({
  services,
  areas,
}: {
  services: MegaServiceColumn[];
  areas: MegaAreaColumn[];
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<null | "services" | "areas">(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpen(null);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", mobileOpen);
    return () => document.body.classList.remove("menu-open");
  }, [mobileOpen]);

  const openMenu = (menu: "services" | "areas") => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(menu);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(null), 250);
  };
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full overflow-visible border-b border-brand-navy/8 transition-all duration-300 ${
        scrolled ? "bg-white shadow-soft" : "bg-white"
      }`}
    >
      <div className="hidden bg-brand-navy text-ivory lg:block">
        <div className="container-px flex h-9 items-center justify-between text-xs">
          <p className="text-ivory/85">
            Safety Nets &amp; Invisible Grills across Hosapete, Hubballi, Dharwad, Ballari, Bengaluru &amp; Mysuru
          </p>
          <div className="flex items-center gap-5">
            <a href={`mailto:${siteConfig.email}`} className="hover:text-brand-gold-light">
              {siteConfig.email}
            </a>
            <a href={telLink} className="flex items-center gap-1.5 font-semibold hover:text-brand-gold-light">
              <PhoneIcon className="h-3.5 w-3.5" /> {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <div className="flex min-h-[90px] items-center justify-between px-4 sm:px-5 lg:min-h-[110px] lg:px-8">
        <div className="flex flex-1 items-center overflow-visible">
          <Logo />
        </div>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          <NavLink href="/" label="Home" pathname={pathname} />
          <NavLink href="/about" label="About" pathname={pathname} />

          <div
            className="relative"
            onMouseEnter={() => {
              cancelClose();
              openMenu("services");
            }}
            onMouseLeave={scheduleClose}
          >
            <button
              type="button"
              className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold text-brand-navy/85 hover:text-brand-gold"
              aria-expanded={open === "services"}
              aria-haspopup="true"
              onClick={() => setOpen(open === "services" ? null : "services")}
            >
              Services
              <ChevronDown className={`h-4 w-4 transition-transform ${open === "services" ? "rotate-180" : ""}`} />
            </button>
          </div>

          <div
            className="relative"
            onMouseEnter={() => {
              cancelClose();
              openMenu("areas");
            }}
            onMouseLeave={scheduleClose}
          >
            <button
              type="button"
              className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold text-brand-navy/85 hover:text-brand-gold"
              aria-expanded={open === "areas"}
              aria-haspopup="true"
              onClick={() => setOpen(open === "areas" ? null : "areas")}
            >
              Areas
              <ChevronDown className={`h-4 w-4 transition-transform ${open === "areas" ? "rotate-180" : ""}`} />
            </button>
          </div>

          <NavLink href="/gallery" label="Gallery" pathname={pathname} />
          <NavLink href="/blog" label="Blog" pathname={pathname} />
          <NavLink href="/contact" label="Contact" pathname={pathname} />
        </nav>

        <div className="relative z-10 ml-2 flex shrink-0 items-center gap-2">
          <a
            href={whatsappLink(quoteMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white sm:flex"
            aria-label="WhatsApp"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          <a href={telLink} className="btn-gold hidden h-10 px-5 py-0 sm:inline-flex">
            <PhoneIcon className="h-4 w-4" />
            <span className="hidden md:inline">Call Now</span>
            <span className="md:hidden">Call</span>
          </a>
          <button
            type="button"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-brand-navy/15 text-brand-navy lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
          >
            <MenuIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      {open === "services" && (
        <div
          className="desktop-mega-menu absolute inset-x-0 top-full z-[60] -mt-1 hidden pt-3 lg:block"
          onMouseEnter={() => {
            cancelClose();
            openMenu("services");
          }}
          onMouseLeave={scheduleClose}
        >
          <div className="container-px">
            <div className="rounded-2xl border border-charcoal/5 bg-white p-6 shadow-card">
              <div className="grid grid-cols-2 gap-x-6 gap-y-4 xl:grid-cols-4">
                {services.map((col) => (
                  <div key={col.category.slug} className="min-w-0">
                    <Link
                      href={`/categories/${col.category.slug}`}
                      className="flex items-center gap-2 border-b border-charcoal/10 pb-2 font-heading text-sm font-bold text-charcoal hover:text-gold-dark"
                    >
                      {col.category.name}
                    </Link>
                    <ul className="mt-2 space-y-1">
                      {col.services.slice(0, 7).map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/services/${s.slug}`}
                            className="block truncate rounded px-1 py-1 text-[13px] text-charcoal/70 hover:bg-cream hover:text-gold-dark"
                          >
                            {s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between rounded-xl bg-cream px-4 py-3">
                <span className="text-sm font-semibold text-charcoal">
                  Need help choosing the right solution?
                </span>
                <Link href="/services" className="text-sm font-bold text-gold-dark hover:underline">
                  View all services →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {open === "areas" && (
        <div
          className="desktop-mega-menu absolute inset-x-0 top-full z-[60] -mt-1 hidden pt-3 lg:block"
          onMouseEnter={() => {
            cancelClose();
            openMenu("areas");
          }}
          onMouseLeave={scheduleClose}
        >
          <div className="container-px">
            <div className="rounded-2xl border border-charcoal/5 bg-white p-6 shadow-card">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {areas.map((col) => (
                  <div key={col.city.slug}>
                    <Link
                      href={col.city.href}
                      className="flex items-center gap-2 border-b border-charcoal/10 pb-2 font-heading text-sm font-bold text-charcoal hover:text-gold-dark"
                    >
                      {col.city.name}
                    </Link>
                    <ul className="mt-3 grid grid-cols-2 gap-1">
                      {col.areas.map((a) => (
                        <li key={a.slug}>
                          <Link
                            href={a.href}
                            className="block truncate rounded px-1 py-1 text-[13px] text-charcoal/70 hover:bg-cream hover:text-gold-dark"
                          >
                            {a.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        services={services}
        areas={areas}
      />
    </header>
  );
}

function NavLink({
  href,
  label,
  pathname,
}: {
  href: string;
  label: string;
  pathname: string;
}) {
  const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
  return (
    <Link
      href={href}
      className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
        active ? "text-brand-gold" : "text-brand-navy/85 hover:text-brand-gold"
      }`}
    >
      {label}
    </Link>
  );
}

function MobileMenu({
  open,
  onClose,
  services,
  areas,
}: {
  open: boolean;
  onClose: () => void;
  services: MegaServiceColumn[];
  areas: MegaAreaColumn[];
}) {
  const [section, setSection] = useState<null | "services" | "areas">(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) setSection(null);
  }, [open]);

  if (!mounted) return null;

  return createPortal(
    <>
      <div
        className={`mobile-menu-backdrop fixed inset-0 z-[60] bg-charcoal/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        aria-hidden={!open}
      />

      <aside
        className={`mobile-drawer fixed top-0 right-0 z-[70] flex h-[100dvh] w-[90%] max-w-[360px] flex-col bg-brand-cream shadow-2xl transition-transform duration-300 ease-out lg:hidden ${
          open ? "translate-x-0" : "pointer-events-none translate-x-full"
        }`}
        aria-label="Mobile menu"
        aria-hidden={!open}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-charcoal/10 px-4 py-3">
          <Logo compact />
          <button
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-charcoal/10 text-charcoal"
            aria-label="Close menu"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <nav
          className="flex-1 overflow-y-auto overscroll-contain px-4 py-3"
          aria-label="Mobile"
        >
          <ul className="space-y-0.5">
            {mainNav
              .filter((n) => !["Services", "Locations"].includes(n.label))
              .map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    onClick={onClose}
                    className="block rounded-lg px-3 py-3 text-[15px] font-semibold text-charcoal hover:bg-cream"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}

            <li>
              <Accordion
                title="Services"
                isOpen={section === "services"}
                onToggle={() => setSection(section === "services" ? null : "services")}
              >
                <div className="mobile-drawer-dropdown relative z-[80] space-y-3 pb-2">
                  {services.map((col) => (
                    <div key={col.category.slug}>
                      <Link
                        href={`/categories/${col.category.slug}`}
                        onClick={onClose}
                        className="block py-1 text-sm font-bold text-gold-dark"
                      >
                        {col.category.name}
                      </Link>
                      <ul className="ml-2 border-l border-charcoal/10 pl-3">
                        {col.services.slice(0, 6).map((s) => (
                          <li key={s.slug}>
                            <Link
                              href={`/services/${s.slug}`}
                              onClick={onClose}
                              className="block py-1.5 text-[13px] text-charcoal/75 hover:text-gold-dark"
                            >
                              {s.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Accordion>
            </li>

            <li>
              <Accordion
                title="Areas We Serve"
                isOpen={section === "areas"}
                onToggle={() => setSection(section === "areas" ? null : "areas")}
              >
                <div className="mobile-drawer-dropdown relative z-[80] space-y-3 pb-2">
                  {areas.map((col) => (
                    <div key={col.city.slug}>
                      <Link
                        href={col.city.href}
                        onClick={onClose}
                        className="block py-1 text-sm font-bold text-gold-dark"
                      >
                        {col.city.name}
                      </Link>
                      <ul className="ml-2 grid grid-cols-2 gap-x-2 border-l border-charcoal/10 pl-3">
                        {col.areas.map((a) => (
                          <li key={a.slug}>
                            <Link
                              href={a.href}
                              onClick={onClose}
                              className="block py-1.5 text-[13px] text-charcoal/75 hover:text-gold-dark"
                            >
                              {a.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Accordion>
            </li>
          </ul>
        </nav>

        <div className="mobile-drawer-footer shrink-0 grid grid-cols-2 gap-2 border-t border-charcoal/10 bg-ivory p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <a href={telLink} className="btn-gold px-3 py-2.5 text-xs sm:text-sm">
            <PhoneIcon className="h-4 w-4" /> Call Now
          </a>
          <a
            href={whatsappLink(quoteMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp px-3 py-2.5 text-xs sm:text-sm"
          >
            <WhatsAppIcon className="h-4 w-4" /> WhatsApp
          </a>
        </div>
      </aside>
    </>,
    document.body
  );
}

function Accordion({
  title,
  isOpen,
  onToggle,
  children,
}: {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-[15px] font-semibold text-charcoal hover:bg-cream"
        aria-expanded={isOpen}
      >
        {title}
        <ChevronDown className={`h-4 w-4 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
      </button>
      {isOpen && <div className="px-1">{children}</div>}
    </div>
  );
}

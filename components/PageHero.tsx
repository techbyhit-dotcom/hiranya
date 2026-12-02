import { ReactNode } from "react";
import { Breadcrumbs, Crumb } from "./Breadcrumbs";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  crumbs,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
}) {
  return (
    <>
      <div className="bg-cream/60">
        <Breadcrumbs items={crumbs} />
      </div>
      <section className="dark-gradient relative overflow-hidden">
        <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
        <div className="container-px relative py-14 sm:py-20">
          {eyebrow && (
            <span className="eyebrow bg-gold/15 text-gold-light">{eyebrow}</span>
          )}
          <h1 className="mt-4 max-w-3xl text-balance font-heading text-3xl font-extrabold leading-tight text-ivory sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 max-w-2xl text-ivory/75 sm:text-lg">{subtitle}</p>
          )}
          {children && <div className="mt-7">{children}</div>}
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import { SmartImage } from "./SmartImage";
import { serviceCardImage } from "@/lib/imageMap";
import { telLink } from "@/lib/config";
import { PhoneIcon, ArrowRight } from "./icons";
import type { Service } from "@/data/services";

export function ServiceCard({
  service,
  href,
  locationName,
}: {
  service: Service;
  href?: string;
  locationName?: string;
}) {
  const link = href ?? `/services/${service.slug}`;
  const title = locationName ? `${service.name} in ${locationName}` : service.name;
  return (
    <article className="card card-hover group flex flex-col overflow-hidden">
      <Link href={link} className="block" aria-label={title}>
        <SmartImage
          src={serviceCardImage(service)}
          alt={`${title} by Hiranya Enterprises`}
          ratioClass="aspect-[16/11]"
          rounded="rounded-none"
          className="rounded-none"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-lg font-bold text-charcoal">
          <Link href={link} className="hover:text-gold-dark">
            {title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm text-charcoal/70">
          {service.shortDescription}
        </p>
        <div className="mt-4 flex items-center gap-2">
          <Link href={link} className="btn-dark px-4 py-2 text-xs">
            View Details <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <a href={telLink} className="btn-outline px-4 py-2 text-xs" aria-label="Call now">
            <PhoneIcon className="h-3.5 w-3.5" /> Call
          </a>
        </div>
      </div>
    </article>
  );
}

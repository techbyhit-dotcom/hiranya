"use client";

import Link from "next/link";
import { telLink, whatsappLink, mailLink, siteConfig } from "@/lib/config";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";
import { PhoneIcon, WhatsAppIcon, MailIcon } from "./icons";

export function CallButton({
  className = "",
  label = "Call Now",
  trackingContext = "cta_button",
}: {
  className?: string;
  label?: string;
  trackingContext?: string;
}) {
  return (
    <a
      href={telLink}
      onClick={() => trackPhoneClick(trackingContext)}
      className={`btn-gold ${className}`}
      aria-label={`Call ${siteConfig.phoneDisplay}`}
    >
      <PhoneIcon className="h-4 w-4" />
      {label}
    </a>
  );
}

export function WhatsAppButton({
  className = "",
  label = "WhatsApp Now",
  message,
  trackingContext = "cta_button",
}: {
  className?: string;
  label?: string;
  message?: string;
  trackingContext?: string;
}) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(trackingContext)}
      className={`btn-whatsapp ${className}`}
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon className="h-4 w-4" />
      {label}
    </a>
  );
}

export function QuoteButton({
  className = "",
  label = "Get Free Quote",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <Link href="/contact" className={`btn-dark ${className}`}>
      {label}
    </Link>
  );
}

export function EmailButton({ className = "" }: { className?: string }) {
  return (
    <a href={mailLink} className={`btn-outline ${className}`} aria-label="Email us">
      <MailIcon className="h-4 w-4" />
      Email Us
    </a>
  );
}

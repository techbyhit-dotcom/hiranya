"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { telLink, whatsappLink, siteConfig } from "@/lib/config";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";
import { PhoneIcon, WhatsAppIcon } from "./icons";

const quoteMessage = "Hello Hiranya Enterprises, I would like a free quote.";

/**
 * Mobile floating action buttons — portaled to document.body so they stay
 * fixed while scrolling (avoids overflow/stacking bugs on iOS Safari).
 * Hidden when mobile menu is open via body.menu-open in globals.css.
 */
export function FloatingCTA() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return createPortal(
    <div
      className="floating-cta flex flex-col items-center gap-2.5 touch-manipulation lg:hidden"
      style={{
        right: "max(0.75rem, env(safe-area-inset-right))",
        bottom: "max(0.75rem, env(safe-area-inset-bottom))",
      }}
      aria-label="Quick contact"
    >
      <a
        href={whatsappLink(quoteMessage)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick("floating_cta")}
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_4px_16px_rgba(37,211,102,0.5)] transition-transform active:scale-95"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
      <a
        href={telLink}
        onClick={() => trackPhoneClick("floating_cta")}
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gold text-charcoal shadow-[0_4px_16px_rgba(212,175,55,0.45)] transition-transform active:scale-95"
        aria-label={`Call ${siteConfig.phoneDisplay}`}
      >
        <PhoneIcon className="h-6 w-6" />
      </a>
    </div>,
    document.body
  );
}

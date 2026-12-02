declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: string,
  params: Record<string, string | number | boolean | undefined> = {}
): void {
  if (typeof window === "undefined") return;
  const cleanParams: Record<string, unknown> = {
    page_path: window.location.pathname,
  };
  for (const [key, val] of Object.entries(params)) {
    if (val !== undefined && val !== "") {
      cleanParams[key] = val;
    }
  }
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...cleanParams });
  }
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, cleanParams);
  }
}

export function trackPhoneClick(source: string, service?: string, location?: string): void {
  trackEvent("phone_click", {
    cta_source: source,
    service_name: service,
    location_name: location,
  });
}

export function trackWhatsAppClick(source: string, service?: string, location?: string): void {
  trackEvent("whatsapp_click", {
    cta_source: source,
    service_name: service,
    location_name: location,
  });
}

export function trackQuoteSubmit(params: {
  service?: string;
  city?: string;
  locality?: string;
  propertyType?: string;
  hasPhoto?: boolean;
  utmSource?: string;
  utmCampaign?: string;
}): void {
  trackEvent("quote_form_submit", {
    service_name: params.service,
    city_name: params.city,
    locality_name: params.locality,
    property_type: params.propertyType,
    has_photo: params.hasPhoto,
    utm_source: params.utmSource,
    utm_campaign: params.utmCampaign,
  });
}

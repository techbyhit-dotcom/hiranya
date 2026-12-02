"use client";

import { useEffect, useState } from "react";
import { whatsappLink, telLink, mailLink, siteConfig } from "@/lib/config";
import {
  trackPhoneClick,
  trackQuoteSubmit,
  trackWhatsAppClick,
} from "@/lib/analytics";
import { PhoneIcon, WhatsAppIcon, MailIcon, ArrowRight } from "./icons";

const DEFAULT_CITIES = [
  "Hosapete (Hospet)",
  "Hubballi (Hubli)",
  "Ballari (Bellary)",
  "Dharwad",
  "Koppal",
  "Gangavathi",
  "Sandur",
  "Bengaluru",
  "Mysuru",
  "Other Karnataka Location",
];

const PROPERTY_TYPES = [
  "Apartment / Flat",
  "Independent House / Villa",
  "Gated Community",
  "Student Hostel / PG",
  "Commercial Building / Office",
  "Warehouse / Industrial Unit",
  "Educational Campus / Hospital",
];

interface ContactFormProps {
  defaultService?: string;
  defaultLocation?: string;
  defaultCity?: string;
  serviceOptions: string[];
  cityOptions?: string[];
  compact?: boolean;
}

export function ContactForm({
  defaultService = "",
  defaultLocation = "",
  defaultCity = "",
  serviceOptions,
  cityOptions = DEFAULT_CITIES,
  compact = false,
}: ContactFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(defaultService);
  const [city, setCity] = useState(defaultCity);
  const [location, setLocation] = useState(defaultLocation);
  const [propertyType, setPropertyType] = useState("");
  const [photoName, setPhotoName] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [sourceMeta, setSourceMeta] = useState<{
    path: string;
    utmSource: string;
    utmMedium: string;
    utmCampaign: string;
  }>({
    path: "/",
    utmSource: "",
    utmMedium: "",
    utmCampaign: "",
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    setSourceMeta({
      path: window.location.pathname,
      utmSource: params.get("utm_source") ?? "",
      utmMedium: params.get("utm_medium") ?? "",
      utmCampaign: params.get("utm_campaign") ?? "",
    });
  }, []);

  const normalizedPhone = phone.replace(/\D/g, "").slice(-10);

  const buildMessage = () => {
    const locParts = [location.trim(), city.trim()].filter(Boolean).join(", ");
    const base = `Hello, I am interested in ${service || "Safety Nets / Invisible Grills"} installation${
      locParts ? ` in ${locParts}` : ""
    }. Please provide more details and a quotation.`;

    const details: string[] = [];
    if (name.trim()) details.push(`Name: ${name.trim()}`);
    if (normalizedPhone || phone.trim()) {
      details.push(`Phone: ${normalizedPhone || phone.trim()}`);
    }
    if (propertyType) details.push(`Property: ${propertyType}`);
    if (photoName) details.push(`Photo ready to attach: ${photoName}`);
    if (message.trim()) details.push(`Requirement: ${message.trim()}`);
    if (sourceMeta.path) details.push(`Source Page: ${sourceMeta.path}`);
    if (sourceMeta.utmCampaign || sourceMeta.utmSource) {
      details.push(
        `Campaign: ${[sourceMeta.utmSource, sourceMeta.utmMedium, sourceMeta.utmCampaign]
          .filter(Boolean)
          .join(" / ")}`
      );
    }
    return details.length ? `${base}\n\n${details.join("\n")}` : base;
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError("");
    const file = e.target.files?.[0];
    if (!file) {
      setPhotoName("");
      return;
    }
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file (JPG, PNG, or WEBP).");
      e.target.value = "";
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("Selected photo must be under 10 MB.");
      e.target.value = "";
      return;
    }
    setPhotoName(file.name);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim()) {
      return;
    }
    if (!name.trim() || name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (normalizedPhone.length !== 10 || !/^[6-9]\d{9}$/.test(normalizedPhone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    setError("");
    trackQuoteSubmit({
      service: service || undefined,
      city: city || undefined,
      locality: location || undefined,
      propertyType: propertyType || undefined,
      hasPhoto: Boolean(photoName),
      utmSource: sourceMeta.utmSource || undefined,
      utmCampaign: sourceMeta.utmCampaign || undefined,
    });
    window.open(whatsappLink(buildMessage()), "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={onSubmit}
      className={`card p-6 sm:p-8 ${compact ? "" : "shadow-card"}`}
      aria-label="Contact form"
      noValidate
    >
      {/* Honeypot spam prevention field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="cf-company-fax">Leave this field blank</label>
        <input
          id="cf-company-fax"
          name="companyFax"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name *" htmlFor="cf-name">
          <input
            id="cf-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </Field>
        <Field label="Phone Number *" htmlFor="cf-phone">
          <input
            id="cf-phone"
            type="tel"
            required
            inputMode="numeric"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile number"
            className={inputClass}
          />
        </Field>
        <Field label="Service Required" htmlFor="cf-service">
          <select
            id="cf-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={inputClass}
          >
            <option value="">Select a service</option>
            {serviceOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
        <Field label="City / Region" htmlFor="cf-city">
          <select
            id="cf-city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className={inputClass}
          >
            <option value="">Select city</option>
            {cityOptions.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Locality / Area" htmlFor="cf-location">
          <input
            id="cf-location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Vidyanagar, Gandhi Nagar, JP Nagar"
            className={inputClass}
          />
        </Field>
        {!compact && (
          <Field label="Property Type (Optional)" htmlFor="cf-property">
            <select
              id="cf-property"
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className={inputClass}
            >
              <option value="">Select property type</option>
              {PROPERTY_TYPES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </Field>
        )}
      </div>

      {!compact && (
        <Field
          label="Balcony / Installation Photo (Optional)"
          htmlFor="cf-photo"
          className="mt-4"
        >
          <input
            id="cf-photo"
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="w-full rounded-xl border border-dashed border-charcoal/20 bg-ivory px-3 py-2 text-xs text-charcoal/75 file:mr-3 file:rounded-lg file:border-0 file:bg-gold/20 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-charcoal hover:file:bg-gold/30"
          />
          {photoName && (
            <p className="mt-1 text-xs text-charcoal/70">
              Selected: <strong>{photoName}</strong> (please attach this image when WhatsApp opens).
            </p>
          )}
        </Field>
      )}

      <Field label="Message / Dimensions (Optional)" htmlFor="cf-message" className="mt-4">
        <textarea
          id="cf-message"
          rows={compact ? 2 : 3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your balcony, window or property requirement..."
          className={inputClass}
        />
      </Field>

      {error && (
        <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700" role="alert">
          {error}
        </p>
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        <button type="submit" className="btn-gold flex-1 sm:flex-none">
          Request Quote <ArrowRight className="h-4 w-4" />
        </button>
        <a
          href={whatsappLink(buildMessage())}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick("contact_form_direct", service, location || city)}
          className="btn-whatsapp"
        >
          <WhatsAppIcon className="h-4 w-4" /> WhatsApp
        </a>
        <a
          href={telLink}
          onClick={() => trackPhoneClick("contact_form", service, location || city)}
          className="btn-outline"
        >
          <PhoneIcon className="h-4 w-4" /> Call Now
        </a>
        <a href={mailLink} className="btn-outline">
          <MailIcon className="h-4 w-4" /> Email
        </a>
      </div>
      <p className="mt-3 text-xs text-charcoal/55">
        Submitting opens WhatsApp with your details pre-filled to{" "}
        {siteConfig.phoneDisplay}. We only use your details to prepare your quotation and never share your information with third parties.
      </p>
    </form>
  );
}

const inputClass =
  "w-full rounded-xl border border-charcoal/15 bg-ivory px-4 py-2.5 text-sm text-charcoal outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30";

function Field({
  label,
  htmlFor,
  children,
  className = "",
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-semibold text-charcoal/70">
        {label}
      </label>
      {children}
    </div>
  );
}

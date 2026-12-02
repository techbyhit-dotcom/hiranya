export const siteConfig = {

  name: "Hiranya Enterprises",

  shortName: "Hiranya",

  legalName: "Hiranya Enterprises",

  tagline: "Premium Invisible Grills & Safety Nets Solutions",

  description:

    "Hiranya Enterprises provides safety nets, invisible grills, balcony nets, bird & pigeon nets, cloth hangers, sports nets and bird spikes across Hosapete (Hospet), Hubballi (Hubli), Dharwad, Ballari (Bellary), Koppal, Gangavathi, Sandur, Bengaluru and Mysuru in Karnataka.",

  url: "https://hiranyaenterprises.in",

  locale: "en_IN",

  phone: "9483143997",

  phoneDisplay: "+91 94831 43997",

  phoneIntl: "+919483143997",

  whatsapp: "919483143997",

  email: "hiranyaenterprises75@gmail.com",

  state: "Karnataka",

  country: "India",

  countryCode: "IN",

  serviceRegions: [
    "Hosapete (Hospet)",
    "Hubballi (Hubli)",
    "Dharwad",
    "Ballari (Bellary)",
    "Koppal",
    "Gangavathi",
    "Sandur",
    "Bengaluru",
    "Mysuru",
  ],

  // Required for LocalBusiness schema + Google Business Profile alignment.

  // Fill in your registered office address before production deploy.

  address: {

    streetAddress: "", // e.g. "No. 12, 4th Cross, MG Road"

    locality: "Bengaluru",

    postalCode: "", // e.g. "560001"

  },

  geo: {

    // Approximate Bengaluru coordinates for LocalBusiness schema

    latitude: 12.9716,

    longitude: 77.5946,

  },

  openingHours: "Mo-Su 08:00-20:00",

  // Set via environment variables when connecting Search Console, GA4, GTM, or verified Google Business Profile.

  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "",

  gaMeasurementId: process.env.NEXT_PUBLIC_GA_ID ?? "",

  gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "",

  googleBusinessProfileUrl: process.env.NEXT_PUBLIC_GBP_URL ?? "",

  credit: {

    label: "TechByHit.com",

    url: "https://techbyhit.com",

  },

  // Replace these with your real, full profile URLs (e.g. https://facebook.com/hiranyaenterprises).

  // Bare-domain placeholders are automatically excluded from schema `sameAs`.

  social: {

    facebook: "https://facebook.com/",

    instagram: "https://instagram.com/",

    youtube: "https://youtube.com/",

    x: "https://x.com/",

  },

};



/** Only social URLs that point to a real profile path (not a bare domain). */

export const realSocialLinks = (): string[] =>

  Object.values(siteConfig.social).filter((u) =>

    /^https?:\/\/[^/]+\/.+/.test(u)

  );



export const whatsappLink = (message?: string) =>

  `https://wa.me/${siteConfig.whatsapp}${

    message ? `?text=${encodeURIComponent(message)}` : ""

  }`;



export const telLink = `tel:${siteConfig.phoneIntl}`;

export const mailLink = `mailto:${siteConfig.email}`;



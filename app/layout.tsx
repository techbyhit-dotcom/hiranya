import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AreasServedSection } from "@/components/AreasServedLazy";
import { FloatingCTALazy } from "@/components/FloatingCTALazy";
import { JsonLd } from "@/components/JsonLd";
import { graph, organizationSchema, websiteSchema, localBusinessSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/config";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  keywords: [
    "safety nets Karnataka",
    "invisible grills Karnataka",
    "safety nets Hosapete",
    "safety nets Hospet",
    "safety nets Hubballi",
    "balcony safety nets Hubli",
    "invisible grills Ballari",
    "safety nets Dharwad",
    "invisible grills Bengaluru",
    "invisible grills Bangalore",
    "safety nets Bengaluru",
    "pigeon safety nets",
    "invisible grills Mysuru",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  verification: siteConfig.googleSiteVerification
    ? { google: siteConfig.googleSiteVerification }
    : {},
};

export const viewport: Viewport = {
  themeColor: "#1E1E1E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const schema = graph(
    organizationSchema(),
    websiteSchema(),
    localBusinessSchema({ includeRating: false })
  );

  return (
    <html lang="en-IN" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-body antialiased pb-[5.5rem] lg:pb-0">
        {siteConfig.gtmId && (
          <Script id="gtm-script" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${siteConfig.gtmId}');`}
          </Script>
        )}
        {siteConfig.gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${siteConfig.gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${siteConfig.gaMeasurementId}');`}
            </Script>
          </>
        )}
        <JsonLd data={schema} id="global-schema" />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-charcoal focus:px-4 focus:py-2 focus:text-ivory"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="min-w-0 max-w-full overflow-x-clip">{children}</main>
        <AreasServedSection />
        <Footer />
        <FloatingCTALazy />
      </body>
    </html>
  );
}

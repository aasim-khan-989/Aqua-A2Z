import type { Metadata } from "next";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";
import { LanguageProvider } from "../components/LanguageProvider";
import { site } from "../data/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Aqua A2Z | RO Service, RO Parts & Water Solutions in Aurangabad",
    template: "%s | Aqua A2Z"
  },
  description: "Aqua A2Z is an RO and water solutions store in Aurangabad (Chhatrapati Sambhajinagar), Maharashtra. Domestic RO, commercial RO service, RO spare parts, PP filters, water jars, caps and bottles.",
  keywords: [
    "RO service Aurangabad", "RO parts Aurangabad", "RO water purifier Aurangabad",
    "commercial RO service Aurangabad", "PP filter Aurangabad", "water jar Aurangabad",
    "RO service Marathwada", "RO spare parts Maharashtra"
  ],
  alternates: {
    canonical: "/",
    languages: {"en-IN": "/", "mr-IN": "/", "hi-IN": "/"}
  },
  openGraph: {
    title: "Aqua A2Z | RO & Water Solutions",
    description: "RO products, spare parts and service in Aurangabad and Marathwada.",
    url: site.url,
    siteName: site.name,
    locale: "en_IN",
    type: "website"
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  description: "RO systems, RO spare parts, PP filters, water jars and RO service.",
  url: site.url,
  telephone: site.phone,
  email: site.email,
  address: {"@type":"PostalAddress","streetAddress":site.address,"addressLocality":"Chhatrapati Sambhajinagar","addressRegion":"Maharashtra","addressCountry":"IN"},
  areaServed: [
    {"@type":"City","name":"Chhatrapati Sambhajinagar"},
    {"@type":"AdministrativeArea","name":"Marathwada"},
    {"@type":"State","name":"Maharashtra"}
  ],
  priceRange: "₹₹"
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return <html lang="en-IN">
    <head><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}} /></head>
    <body>
      <LanguageProvider>
        <ScrollReveal/>
        <Header/>
        <main>{children}</main>
        <Footer/>
      </LanguageProvider>
    </body>
  </html>;
}
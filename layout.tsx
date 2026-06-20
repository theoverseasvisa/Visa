import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site-data";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import WhatsAppFab from "@/components/WhatsAppFab";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: "The Overseas Visa | Visa Consultant in Karnal, Haryana",
    template: "%s | The Overseas Visa",
  },
  description:
    "The Overseas Visa, led by Veer Singh, is a Karnal-based visa consultancy covering UK, USA, Canada, Australia, New Zealand and Schengen countries. Early appointment slots, UK PAP assistance, flight and hotel booking for visa filing.",
  keywords: [
    "visa consultant Karnal",
    "UK USA Canada visa agent Haryana",
    "Schengen visa appointment slots",
    "tourist visa consultant India",
    "UK PAP visa help",
    "visa agent Karnal Haryana",
  ],
  authors: [{ name: "Veer Singh" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.domain,
    siteName: SITE.name,
    title: "The Overseas Visa | Visa Consultant in Karnal, Haryana",
    description:
      "Tourist, business and visitor visas for almost every country, plus early appointment slots, UK PAP assistance, and flight/hotel booking for visa filing.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "The Overseas Visa" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Overseas Visa | Visa Consultant in Karnal, Haryana",
    description:
      "Visa & immigration consultancy covering UK, USA, Canada, Australia, New Zealand and Schengen countries.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE.domain}/#business`,
  name: SITE.name,
  description:
    "Visa and immigration consultancy covering UK, USA, Canada, Australia, New Zealand and Schengen countries.",
  url: SITE.domain,
  telephone: SITE.phone,
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "5532, Shiv Colony, Gali No 9, Kaithal Road",
    addressLocality: "Karnal",
    addressRegion: "Haryana",
    postalCode: "132001",
    addressCountry: "IN",
  },
  founder: {
    "@type": "Person",
    name: SITE.founder,
  },
  areaServed: ["United Kingdom", "United States", "Canada", "Australia", "New Zealand", "Schengen Area"],
  priceRange: "$$",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased">
        {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
        {children}
        <WhatsAppFab />
      </body>
    </html>
  );
}

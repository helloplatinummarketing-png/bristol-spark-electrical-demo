import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import "./globals.css";
import ScrollProgress from "@/components/ScrollProgress";
import FloatingCTA from "@/components/FloatingCTA";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bristol Spark Electrical | NICEIC Approved Electrician Bristol | 24/7 Emergency",
  description:
    "NICEIC approved electrician in Bristol. Consumer unit upgrades, EV charger installation, emergency electrical. Free quotes. Call 0117 000 0000.",
  keywords: [
    "electrician Bristol",
    "NICEIC approved electrician",
    "emergency electrician Bristol",
    "consumer unit upgrade Bristol",
    "EV charger installation Bristol",
    "Part P certified electrician",
  ],
  openGraph: {
    title: "Bristol Spark Electrical | NICEIC Approved Electrician Bristol",
    description:
      "NICEIC approved electrician in Bristol. Free quotes. 24/7 emergency cover. Call 0117 000 0000.",
    locale: "en_GB",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Bristol Spark Electrical",
  description:
    "NICEIC approved electrician in Bristol offering consumer unit upgrades, EV charger installation, fault finding, emergency electrical, commercial electrical, and solar panel wiring.",
  telephone: "0117 000 0000",
  email: "hello@bristolsparkelectrical.co.uk",
  url: "https://bristolsparkelectrical.co.uk",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bristol",
    addressCountry: "GB",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 51.4545,
    longitude: -2.5879,
  },
  openingHours: "Mo-Su 00:00-23:59",
  priceRange: "££",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: "94",
  },
  hasCredential: [
    { "@type": "EducationalOccupationalCredential", credentialCategory: "NICEIC Approved Contractor" },
    { "@type": "EducationalOccupationalCredential", credentialCategory: "Part P Certified" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmSans.variable} antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#111827] text-white overflow-x-hidden">
        <ScrollProgress />
        {children}
        <FloatingCTA />
      </body>
    </html>
  );
}

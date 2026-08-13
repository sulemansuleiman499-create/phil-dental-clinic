import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

// Update this to your real custom domain once acquired
const SITE_URL = "https://phil-dental-clinic.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "PHIL Dental Clinic | 24/7 Quality Dental Care in Ikeja, Lagos",
  description:
    "Professional, patient-focused dental care in Ikeja. Open 24 hours for emergency care, scaling & polishing, tooth extraction, and smile restoration.",
  keywords: [
    "Dental Clinic Ikeja",
    "Dentist in Lagos",
    "24 Hour Dentist Ikeja",
    "Emergency Dental Care Lagos",
    "PHIL Dental Clinic",
  ],
  authors: [{ name: "PHIL Dental Clinic" }],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "PHIL Dental Clinic | Quality Dental Care in Ikeja",
    description:
      "24/7 professional and patient-focused dental services in Ikeja, Lagos.",
    url: SITE_URL,
    siteName: "PHIL Dental Clinic",
    locale: "en_NG",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`, // Replace with actual branded clinic photo when available
        width: 1200,
        height: 630,
        alt: "PHIL Dental Clinic Ikeja",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PHIL Dental Clinic | 24/7 Dental Care in Ikeja",
    description: "Compassionate, high-quality dental care in Ikeja, Lagos. Open 24 hours.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD Schema for Local Google Business SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "name": "PHIL Dental Clinic",
    "image": `${SITE_URL}/og-image.jpg`,
    "@id": SITE_URL,
    "url": SITE_URL,
    "telephone": "+2348066310546",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Ste B1, Lagos Airport Hotel, Ekiti Plaza, 111 Awolowo Way",
      "addressLocality": "Ikeja",
      "addressRegion": "Lagos",
      "postalCode": "100261",
      "addressCountry": "NG"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 6.5965,
      "longitude": 3.3522
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "reviewCount": "38"
    }
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${jakarta.variable} font-sans antialiased bg-white text-slate-900`}>
        {children}
      </body>
    </html>
  );
}
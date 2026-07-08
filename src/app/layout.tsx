import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { SiteChrome } from "@/components/site-chrome";
import { company } from "@/lib/site";
import "./globals.css";

/* ─── Global SEO metadata ─── */
const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://makeyourtour.pk";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  /* Favicon / icons */
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/favicon.svg",
    shortcut: "/favicon.svg",
  },

  /* Title */
  title: {
    default:
      "Make Your Tour Pvt Ltd | Pakistan Group Tours – Hunza, Skardu, Kashmir, Naran, Kumrat, Fairy Meadows",
    template: "%s | Make Your Tour Pvt Ltd",
  },

  /* Description */
  description:
    "Government-registered Pakistan group tours departing every week from Lahore. Hunza, Skardu, Naran, Babusar, Fairy Meadows, Kumrat, Neelam Valley, Swat & weekend escapes. Luxury transport, hotels, meals, guide & first aid included. WhatsApp 0307-4570096.",

  /* Canonical */
  alternates: { canonical: BASE_URL },

  /* Keywords */
  keywords: [
    "Pakistan Group Tours",
    "Hunza Tour Package",
    "Skardu Tour Package",
    "Naran Babusar Tour",
    "Fairy Meadows Tour",
    "Kumrat Valley Tour",
    "Neelam Valley Tour",
    "Azad Kashmir Tour",
    "Swat Kalam Tour",
    "Family Tours Pakistan",
    "Adventure Tours Pakistan",
    "Weekend Tours Pakistan",
    "Make Your Tour Pvt Ltd",
    "Pakistan Tourism",
    "Northern Pakistan Travel",
  ],

  /* Author / Publisher */
  authors: [{ name: company.name, url: BASE_URL }],
  publisher: company.name,
  creator: company.name,

  /* Robots */
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  /* Open Graph */
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: company.name,
    title:
      "Make Your Tour Pvt Ltd | Pakistan Group Tours – Hunza, Skardu, Naran, Kashmir & More",
    description:
      "Weekly group departures from Lahore to Hunza, Skardu, Naran, Babusar, Fairy Meadows, Kumrat, Kashmir and Swat. All-inclusive with transport, meals, hotel and guide. Book on WhatsApp 0307-4570096.",
    images: [
      {
        url: company.heroImage,
        width: 1200,
        height: 630,
        alt: "Make Your Tour – Snow-capped Hunza mountains Pakistan",
      },
    ],
  },

  /* Twitter / X */
  twitter: {
    card: "summary_large_image",
    site: "@makeyourtour",
    creator: "@makeyourtour",
    title:
      "Make Your Tour Pvt Ltd | Weekly Pakistan Group Tours",
    description:
      "Hunza, Skardu, Naran, Kashmir, Kumrat & Fairy Meadows tours with meals, guide, transport included. WhatsApp 0307-4570096.",
    images: [company.heroImage],
  },

  /* Verification placeholders (add keys from Search Console) */
  // verification: { google: "YOUR_GOOGLE_VERIFICATION_CODE" },

  /* App links / theme */
  appleWebApp: { capable: true, statusBarStyle: "default", title: company.name },
  formatDetection: { telephone: true, email: true, address: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f3d2e",
};

/* ─── Structured-data helpers ─── */
const orgSchema = {
  "@context": "https://schema.org",
  "@type": ["TravelAgency", "Organization"],
  "@id": `${BASE_URL}/#organization`,
  name: company.name,
  url: BASE_URL,
  logo: `${BASE_URL}/logo.png`,
  image: company.heroImage,
  description:
    "Government-registered Pakistan group tour operator offering weekly departures to Hunza, Skardu, Naran, Fairy Meadows, Kumrat, Kashmir and Swat.",
  telephone: company.phone,
  email: company.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "PSO Petrol Pump, Thokar Niaz Baig",
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  sameAs: [
    "https://www.facebook.com/makeyourtour.pvtltd",
    "https://www.instagram.com/makeyourtour.pvtltd/",
    company.socials.tiktok,
    company.socials.youtube,
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "09:00",
      closes: "22:00",
    },
  ],
  priceRange: "PKR 9,000 – PKR 85,000",
  hasMap: company.mapEmbed,
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_URL}/#website`,
  url: BASE_URL,
  name: company.name,
  description: "Pakistan group tours with weekly departures from Lahore.",
  publisher: { "@id": `${BASE_URL}/#organization` },
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${BASE_URL}/tours?search={search_term_string}` },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-PK" dir="ltr">
      <head>
        {/* Structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([orgSchema, websiteSchema]) }}
        />

        {/* Favicon */}
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/favicon.svg" />

        {/* Font preconnect */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Hero image preload */}
        <link rel="preload" as="image" href={company.heroImage} />

        {/* Canonical */}
        <link rel="canonical" href={BASE_URL} />

        {/* Security & performance meta */}
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta name="referrer" content="strict-origin-when-cross-origin" />

        {/* Geo meta for Pakistan SEO */}
        <meta name="geo.region" content="PK-PB" />
        <meta name="geo.placename" content="Lahore, Pakistan" />
        <meta name="language" content="English" />
        <meta name="revisit-after" content="7 days" />
        <meta name="rating" content="general" />

        {/* PWA */}
        <meta name="application-name" content={company.name} />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body className="min-h-screen bg-white text-[#17211d] antialiased">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}

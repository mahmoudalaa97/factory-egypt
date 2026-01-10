import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "../styles/globals.css";
import GoogleAnalytics from "../components/analytics/GoogleAnalytics";
import { OrganizationJsonLd } from "../components/seo/JsonLd";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Factory Egypt - Industrial Solutions & Engineering Services",
    template: "%s | Factory Egypt",
  },
  description:
    "Factory Egypt provides comprehensive industrial solutions, engineering services, and manufacturing expertise. Discover our innovative projects and industry-leading services.",
  keywords: [
    "Factory Egypt",
    "Industrial Solutions",
    "Engineering Services",
    "Manufacturing",
    "Industrial Equipment",
    "Egypt Manufacturing",
  ],
  authors: [{ name: "Factory Egypt" }],
  creator: "Factory Egypt",
  publisher: "Factory Egypt",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_WEB_URL || "http://localhost:3000",
  ),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Factory Egypt",
    title: "Factory Egypt - Industrial Solutions & Engineering Services",
    description:
      "Factory Egypt provides comprehensive industrial solutions, engineering services, and manufacturing expertise.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Factory Egypt",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Factory Egypt - Industrial Solutions & Engineering Services",
    description:
      "Factory Egypt provides comprehensive industrial solutions, engineering services, and manufacturing expertise.",
    images: ["/og-image.jpg"],
  },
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
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

import MainLayout from "../components/layout/MainLayout";

const baseUrl = process.env.NEXT_PUBLIC_WEB_URL || "http://localhost:3000";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        <OrganizationJsonLd
          data={{
            name: "Factory Egypt",
            url: baseUrl,
            logo: `${baseUrl}/logo.png`,
            description:
              "Leading provider of industrial solutions and engineering services in Egypt",
            address: {
              addressLocality: "Cairo",
              addressCountry: "EG",
            },
            contactPoint: {
              telephone: "+201234567890",
              email: "info@factory-egypt.com",
            },
            sameAs: [
              "https://linkedin.com/company/factory-egypt",
              "https://facebook.com/factory-egypt",
            ],
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <GoogleAnalytics />
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  );
}

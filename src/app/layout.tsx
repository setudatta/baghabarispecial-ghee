
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

// Primary Website URL
const siteUrl = "https://anilghoshbaghabarighee.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  // Website Title
  title: {
    default:
      "Anil Ghosh's Baghabari Special Ghee | Authentic Baghabari Gawa Ghee Since 1992",
    template: "%s | Anil Ghosh's Baghabari Special Ghee",
  },

  // Website Description
  description:
    "Anil Ghosh's Baghabari Special Ghee — authentic Baghabari Gawa Ghee since 1992. BSTI Approved (BDS 908:2012), 100% pure and hygienic. Available in Bangladesh and abroad.",

  // SEO Keywords
  keywords: [
    "Baghabari Ghee",
    "Baghabari Gawa Ghee",
    "Anil Ghosh Ghee",
    "Gawa Ghee Bangladesh",
    "Pure Ghee Bangladesh",
    "Authentic Baghabari Ghee",
    "Original Baghabari Ghee",
    "Best Ghee in Bangladesh",
  ],

  applicationName: "Anil Ghosh's Baghabari Special Ghee",

  authors: [
    {
      name: "Anil Ghosh's Baghabari Special Ghee",
    },
  ],

  creator: "Anil Ghosh's Baghabari Special Ghee",
  publisher: "Anil Ghosh's Baghabari Special Ghee",

  // Canonical URL
  alternates: {
    canonical: "/",
  },

  // Google Indexing Instructions
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  // Open Graph SEO
  openGraph: {
    type: "website",
    locale: "bn_BD",
    url: siteUrl,
    siteName: "Anil Ghosh's Baghabari Special Ghee",

    title:
      "Anil Ghosh's Baghabari Special Ghee | Authentic Baghabari Gawa Ghee",

    description:
      "Authentic Baghabari Gawa Ghee Since 1992. BSTI Approved, 100% Pure & Hygienic.",

    images: [
      {
        url: "/uploads/favicon_io/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Anil Ghosh's Baghabari Special Ghee",
      },
    ],
  },

  // Twitter / Social Media SEO
  twitter: {
    card: "summary_large_image",

    title: "Anil Ghosh's Baghabari Special Ghee",

    description:
      "Authentic Baghabari Gawa Ghee Since 1992.",

    images: [
      "/uploads/favicon_io/og-image.jpg",
    ],
  },

  // Website Favicon and Icons
  icons: {
    icon: [
      {
        url: "/uploads/favicon_io/favicon.ico",
        type: "image/x-icon",
      },
      {
        url: "/uploads/favicon_io/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/uploads/favicon_io/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/uploads/favicon_io/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/uploads/favicon_io/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],

    apple: [
      {
        url: "/uploads/favicon_io/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} min-h-screen bg-brand-cream antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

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

export const metadata: Metadata = {
  title: {
    default:
      "Anil Ghosh's Baghabari Special Ghee | Authentic Baghabari Gawa Ghee Since 1992",
    template: "%s | Anil Ghosh's Baghabari Special Ghee",
  },

  description:
    "Anil Ghosh's Baghabari Special Ghee — authentic Baghabari Gawa Ghee since 1992. BSTI Approved (BDS 908:2012), 100% pure and hygienic. Available in Bangladesh and abroad.",

  keywords: [
    "Baghabari Ghee",
    "Baghabari Gawa Ghee",
    "Anil Ghosh Ghee",
    "Gawa Ghee Bangladesh",
    "Pure Ghee Bangladesh",
    "Authentic Baghabari Ghee",
  ],

  applicationName: "Anil Ghosh's Baghabari Special Ghee",

  authors: [
    {
      name: "Anil Ghosh's Baghabari Special Ghee",
    },
  ],

  creator: "Anil Ghosh's Baghabari Special Ghee",
  publisher: "Anil Ghosh's Baghabari Special Ghee",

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

  openGraph: {
    type: "website",
    locale: "bn_BD",
    siteName: "Anil Ghosh's Baghabari Special Ghee",
    title: "Anil Ghosh's Baghabari Special Ghee",
    description:
      "Authentic Baghabari Gawa Ghee Since 1992. BSTI Approved, 100% Pure & Hygienic.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Anil Ghosh's Baghabari Special Ghee",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Anil Ghosh's Baghabari Special Ghee",
    description:
      "Authentic Baghabari Gawa Ghee Since 1992.",
    images: ["/og-image.jpg"],
  },

  // Company logo for browser tab (favicon)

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
import type { Metadata, Viewport } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";

// Display font - Bold, geometric, modern
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

// Body font - Clean, readable
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "OXME | Premium Watches, Glasses & Belts",
    template: "%s | OXME",
  },
  description:
    "Discover OXME's curated collection of luxury watches, designer glasses, and premium belts. Crafted for those who demand excellence.",
  keywords: [
    "luxury watches",
    "designer glasses",
    "premium belts",
    "OXME",
    "luxury accessories",
    "rose gold watches",
    "premium eyewear",
  ],
  authors: [{ name: "OXME" }],
  creator: "OXME",
  publisher: "OXME",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://oxme.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://oxme.com",
    siteName: "OXME",
    title: "OXME | Premium Watches, Glasses & Belts",
    description:
      "Discover OXME's curated collection of luxury watches, designer glasses, and premium belts.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "OXME - Premium Accessories",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OXME | Premium Watches, Glasses & Belts",
    description:
      "Discover OXME's curated collection of luxury watches, designer glasses, and premium belts.",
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
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${manrope.variable} ${inter.variable} bg-surface-base text-text-primary antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

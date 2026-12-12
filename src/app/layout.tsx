import type { Metadata } from "next";
import { Geist, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ÉLAN · The Private Beauty Atelier & Luxury Parlor",
  description: "An appointment-only private beauty sanctuary dedicated to bespoke aesthetic rituals, cellular facial sculpting, Japanese cranial head spa, and haute bridal coiffure.",
  keywords: [
    "luxury beauty parlor",
    "private beauty salon",
    "exclusive bridal makeup parlor",
    "bespoke facial sculpting",
    "cranial head spa",
    "biologique cellular facial",
    "haute coiffure studio",
    "appointment only beauty salon",
    "couture beauty atelier",
    "quiet luxury salon"
  ],
  authors: [{ name: "ÉLAN Beauty Atelier" }],
  openGraph: {
    title: "ÉLAN · Private Beauty Atelier & Sanctuary",
    description: "Private suites, singular attention, and bespoke aesthetic rituals tailored exclusively for discerning women.",
    url: "https://elan-beautyparlor.com",
    siteName: "ÉLAN Beauty Atelier",
    locale: "en_US",
    type: "website",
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
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${cormorantGaramond.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF8F5] text-[#1C1917] selection:bg-[#C5A880]/30 selection:text-[#1C1917]">
        {children}
      </body>
    </html>
  );
}

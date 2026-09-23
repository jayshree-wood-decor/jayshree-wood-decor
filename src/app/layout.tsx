import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { COMPANY } from "@/constants";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.siteUrl),
  title: {
    default: `${COMPANY.name} — Timber, Plywood, CNC & Mouldings in Ahmedabad`,
    template: `%s | ${COMPANY.name}`,
  },
  description: COMPANY.description,
  keywords: [
    "Jayshree Wood Decor",
    "plywood Ahmedabad",
    "timber supplier Ahmedabad",
    "teak wood",
    "MDF mouldings",
    "fluted panels",
    "CNC design",
    "laminates",
    "block board",
    "flush doors",
  ],
  openGraph: {
    type: "website",
    siteName: COMPANY.name,
    title: COMPANY.name,
    description: COMPANY.description,
    images: ["/images/fluted/fluted-19.jpg"],
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF7F2",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}

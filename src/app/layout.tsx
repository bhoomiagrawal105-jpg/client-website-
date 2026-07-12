import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { JsonLd } from "@/components/ui/JsonLd";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { organizationSchema, localBusinessSchema } from "@/lib/seo";
import { SITE } from "@/lib/site";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600"],
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: "CBG Consultant | Compressed Bio Gas & Waste to Energy Consultants in India",
    template: "%s | CBG Consultant",
  },
  description: SITE.description,
  keywords: [
    "Compressed Bio Gas Consultant",
    "CBG Consultant India",
    "Bio-CNG Consultant",
    "Waste to Energy Consultant",
    "Organic Waste Consultant",
    "Napier Grass Consultant",
    "Compressed Biogas Plant",
    "Bio Gas Plant Consultancy",
    "Waste Management Consultancy",
    "Renewable Energy Consultant",
  ],
  authors: [{ name: SITE.name }],
  robots: { index: true, follow: true },
  alternates: { canonical: SITE.domain },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans antialiased">
        <JsonLd data={organizationSchema()} />
        <JsonLd data={localBusinessSchema()} />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}

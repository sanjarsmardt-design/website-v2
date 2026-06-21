import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { seoKeywords, site } from "@/lib/site-data";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "APV Compliance | Pressure Vessel Compliance Australia",
    template: "%s | APV Compliance",
  },
  description: site.description,
  keywords: seoKeywords,
  openGraph: {
    title: "APV Compliance | Pressure Vessel Compliance Australia",
    description: site.description,
    url: site.url,
    siteName: site.businessName,
    images: [{ url: "/images/pv-elite-hero.jpg", width: 1916, height: 986 }],
    locale: "en_AU",
    type: "website",
  },
  alternates: {
    canonical: site.url,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

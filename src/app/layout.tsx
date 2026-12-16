import type { Metadata, Viewport } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import { ImageGuard } from "@/components/image-guard";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { company, offices } from "@/lib/company";
import { getCatalogue, productPath } from "@/lib/products";
import { PublicOnly } from "@/components/public-only";
import "./globals.css";

const display = Red_Hat_Display({ variable: "--font-red-hat-display", subsets: ["latin"], display: "swap" });
const text = Red_Hat_Text({ variable: "--font-red-hat-text", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: "Lexicare Pharma Pvt. Ltd. | Nutraceutical and ayurvedic manufacturer, Gujarat",
    template: "%s | Lexicare Pharma Pvt. Ltd.",
  },
  description:
    "Lexicare Pharma Pvt. Ltd. is a manufacturer, third-party manufacturer and exporter of nutraceutical and ayurvedic products, based in Ankleshwar, Gujarat, India since 2005.",
  openGraph: { type: "website", siteName: company.name, locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#101a3c" };

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  url: company.url,
  logo: `${company.url}/lexicare-logo.svg`,
  foundingDate: company.established,
  email: company.email,
  telephone: company.phone.href.replace("tel:", ""),
  address: offices.map((o) => ({
    "@type": "PostalAddress",
    name: o.title,
    streetAddress: o.lines.slice(0, 2).join(", "),
    addressLocality: o.lines[2],
    addressRegion: "Gujarat",
    addressCountry: "IN",
  })),
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { products } = await getCatalogue();
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only z-50 rounded-ctl bg-white px-5 py-3 font-semibold text-brand start-3 top-3 focus:not-sr-only focus:fixed">
          Skip to content
        </a>
        <PublicOnly>
          <SiteHeader products={products.map((p) => ({ title: p.name, href: productPath(p), text: [p.category, p.form].join(", ") }))} />
        </PublicOnly>
        <main id="main">{children}</main>
        <PublicOnly>
          <SiteFooter />
          <ImageGuard />
          <ScrollReveal />
        </PublicOnly>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      </body>
    </html>
  );
}

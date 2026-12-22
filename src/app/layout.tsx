import type { Metadata, Viewport } from "next"
import { Inter, Manrope } from "next/font/google"
import "./globals.css"
import { SiteHeader } from "@/components/layout/site-header"
import { Footer } from "@/components/layout/footer"
import { Providers } from "@/components/providers"
import { ConsentAndAnalytics } from "@/components/consent"
import { site } from "@/lib/site"

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" })
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "G-enov8 Technologies | Enterprise AI & Digital Transformation Partner — Philippines",
    template: "%s | G-enov8 Technologies",
  },
  description: site.description,
  keywords: [
    "Enterprise AI Solutions",
    "Enterprise AI Philippines",
    "Generative AI Consulting",
    "Intelligent Automation",
    "AI Readiness Assessment",
    "IT Consulting Philippines",
    "Digital Transformation Consulting",
    "Cloud Cost Optimization",
    "FinOps",
    "Software Development Philippines",
    "Digital Payment Solutions",
    "ERP and CRM Systems",
    "IoT Solutions",
    "SME Digital Transformation",
  ],
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: site.url,
    title: "G-enov8 Technologies — Enterprise Innovation. Made Accessible.",
    description: site.description,
  },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  // Google Search Console: set GOOGLE_SITE_VERIFICATION to the HTML-tag token.
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
}

export const viewport: Viewport = {
  themeColor: "#172334",
}

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/brand/logo-dark.png`,
  email: site.email,
  slogan: site.tagline,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line1,
    addressLocality: "Taguig City",
    addressRegion: "Metro Manila",
    addressCountry: "PH",
  },
  sameAs: [site.social.linkedin, site.social.facebook],
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="flex min-h-screen flex-col overflow-x-clip">
        <a href="#main" className="sr-only z-[100] rounded-lg bg-brand px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4">
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <Providers>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <ConsentAndAnalytics />
        </Providers>
      </body>
    </html>
  )
}

import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import "@/styles/phone-mock.css";
import "@/styles/legal.css";
import { ConsentBanner } from "@/components/consent/ConsentBanner";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { QuoteBar } from "@/components/shared/QuoteBar";
import { QuoteBarGate } from "@/components/shared/QuoteBarGate";
import { COMPANY, SITE } from "@/lib/site";
import { ThemeProvider } from "@/providers/ThemeProvider";

// Titres : Montserrat 700 et 800. Texte : Poppins 400, 500, 600.
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

// Titre, description, adresse canonique et blocs de partage : propres à chaque page (src/lib/metadata.ts), jamais dans le layout.
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "Business",
  keywords: [
    "application Android",
    "site web",
    "Mobile Money",
    "paiement Mobile Money",
    "Abidjan",
    "Côte d’Ivoire",
    "RSINC",
  ],
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/icons/icon-512.png`,
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: COMPANY.city,
      addressCountry: "CI",
      streetAddress: COMPANY.district,
    },
    sameAs: [SITE.facebookUrl, SITE.linkedinUrl],
  };

  return (
    <html lang="fr" className={`${montserrat.variable} ${poppins.variable}`} suppressHydrationWarning>
      <body>
        <Script id="ld-organization" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify(organizationLd)}
        </Script>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-btn-sm focus:bg-ink focus:px-[18px] focus:py-3 focus:font-semibold focus:text-paper"
          >
            Aller au contenu
          </a>
          <ConsentBanner />
          <SiteHeader />
          <main id="main">
            {children}
            <QuoteBarGate>
              <QuoteBar />
            </QuoteBarGate>
          </main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}

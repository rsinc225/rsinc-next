import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/providers/ThemeProvider";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rsincdigital.online"),
  title: {
    default: "RSINC - Rehoboth Sther.Inc | Agence Digitale Premium",
    template: "%s | RSINC",
  },
  applicationName: "RSINC Digital",
  description:
    "Agence digitale en Côte d’Ivoire spécialisée en développement web et mobile, intégration Mobile Money, UX/UI et automatisation pour maximiser le ROI.",
  authors: [{ name: "RSINC Digital", url: "https://rsincdigital.online" }],
  creator: "RSINC Digital",
  publisher: "RSINC Digital",
  category: "Business",
  keywords: [
    "agence digitale",
    "développement web",
    "développement mobile",
    "Mobile Money",
    "UX UI",
    "SEO",
    "Abidjan",
    "Côte d’Ivoire",
    "RSINC",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    title: "RSINC Digital | Accélérez votre croissance",
    description:
      "Solutions digitales ROI-first : web, mobile, Mobile Money et automatisation pour convertir plus vite.",
    siteName: "RSINC Digital",
    locale: "fr_FR",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "RSINC Digital",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RSINC Digital | Accélérez votre croissance",
    description:
      "Solutions digitales ROI-first : web, mobile, Mobile Money et automatisation pour convertir plus vite.",
    images: ["/og-image.png"],
  },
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
  const gtmId = "GTM-KKVPPRKW";
  const organizationLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "RSINC Digital",
    url: "https://rsincdigital.online",
    logo: "https://rsincdigital.online/icons/icon-512.png",
    email: "contact@rsincdigital.online",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Abidjan",
      addressCountry: "CI",
      streetAddress: "Port-Bouet Adjoufou",
    },
    sameAs: [
      "https://www.facebook.com/share/17nr1gf1mJ/",
      "https://www.linkedin.com/in/assemien-ines-martial-d-n-douba-087482377/",
    ],
  };

  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${montserrat.variable} font-sans antialiased`}>
        <Script id="gtm-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});`}
        </Script>
        <Script
          src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
          strategy="afterInteractive"
        />
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Script id="ld-organization" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify(organizationLd)}
        </Script>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

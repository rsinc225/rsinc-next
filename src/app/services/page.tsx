import Services from "@/components/sections/Services";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nos Services | RSINC",
  description: "Découvrez nos services digitaux premium : développement web, mobile, SEO, IA et automatisation.",
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    url: "/services",
    title: "Nos Services | RSINC",
    description:
      "Sites, applications, Mobile Money, automatisations. Services digitaux premium depuis Abidjan.",
    siteName: "RSINC Digital",
    locale: "fr_CI",
    images: [
      {
        url: "/og/services.jpg",
        width: 1200,
        height: 630,
        alt: "RSINC - Sites, applications, Mobile Money, automatisations",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nos Services | RSINC",
    description:
      "Sites, applications, Mobile Money, automatisations. Services digitaux premium depuis Abidjan.",
    images: ["/og/services.jpg"],
  },
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-light-background dark:bg-dark-background text-light-text dark:text-dark-text">
      <Navbar />
      <div className="pt-20">
        <h1 className="sr-only">Nos Services</h1>
        <Services />
      </div>
      <Footer />
    </main>
  );
}

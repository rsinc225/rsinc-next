import Portfolio from "@/components/sections/Portfolio";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Notre Portfolio | RSINC",
  description: "Découvrez nos réalisations et projets clients en développement web et mobile.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    type: "website",
    url: "/portfolio",
    title: "Nos Réalisations | RSINC",
    description:
      "Projets internes, open source, et un projet en production. RSINC+, Grahik, VibeShop, PostFlow.io.",
    siteName: "RSINC Digital",
    locale: "fr_CI",
    images: [
      {
        url: "/og/portfolio.jpg",
        width: 1200,
        height: 630,
        alt: "RSINC - Projets internes, open source, et un projet en production",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nos Réalisations | RSINC",
    description:
      "Projets internes, open source, et un projet en production. RSINC+, Grahik, VibeShop, PostFlow.io.",
    images: ["/og/portfolio.jpg"],
  },
};

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-light-background dark:bg-dark-background text-light-text dark:text-dark-text">
      <Navbar />
      <div className="pt-20">
        <h1 className="sr-only">Notre Portfolio</h1>
        <Portfolio />
      </div>
      <Footer />
    </main>
  );
}

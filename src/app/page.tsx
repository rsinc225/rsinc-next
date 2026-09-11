import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Portfolio";
import About from "@/components/sections/About";
import CallToAction from "@/components/sections/CallToAction";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "RSINC Digital | Accélérez votre croissance",
  description:
    "Agence digitale en Côte d'Ivoire spécialisée en développement web et mobile, intégration Mobile Money, UX/UI et automatisation pour maximiser le ROI.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: "RSINC Digital | Accélérez votre croissance",
    description:
      "Sites, applications, Mobile Money. Depuis Abidjan, pour la Côte d'Ivoire.",
    siteName: "RSINC Digital",
    locale: "fr_CI",
    images: [
      {
        url: "/og/home.jpg",
        width: 1200,
        height: 630,
        alt: "RSINC Digital - Sites, applications, Mobile Money",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RSINC Digital | Accélérez votre croissance",
    description:
      "Sites, applications, Mobile Money. Depuis Abidjan, pour la Côte d'Ivoire.",
    images: ["/og/home.jpg"],
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-light-background dark:bg-dark-background text-light-text dark:text-dark-text overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services isHomePage={true} />
      <Portfolio isHomePage={true} />
      <About isHomePage={true} />
      <CallToAction />
      <Footer />
    </main>
  );
}

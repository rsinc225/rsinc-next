import About from "@/components/sections/About";
import Boutique from "@/components/sections/Boutique";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "À Propos | RSINC",
  description: "Agence digitale ivoirienne spécialisée en développement Full Stack et solutions sur mesure.",
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    url: "/about",
    title: "À Propos de RSINC",
    description:
      "Rehoboth Sther Inc. N'douba Assemien Martial, fondateur. Agence digitale et boutique de services, basée à Abidjan.",
    siteName: "RSINC Digital",
    locale: "fr_CI",
    images: [
      {
        url: "/og/about.jpg",
        width: 1200,
        height: 630,
        alt: "RSINC - À propos, fondé par N'douba Assemien Martial",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "À Propos de RSINC",
    description:
      "Rehoboth Sther Inc. N'douba Assemien Martial, fondateur. Agence digitale et boutique de services, basée à Abidjan.",
    images: ["/og/about.jpg"],
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-light-background dark:bg-dark-background text-light-text dark:text-dark-text">
      <Navbar />
      <div className="pt-20">
        <h1 className="sr-only">À Propos de RSINC</h1>
        <About />
      </div>
      <Boutique />
      <Footer />
    </main>
  );
}

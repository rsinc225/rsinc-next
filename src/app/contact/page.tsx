import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact | RSINC",
  description: "Contactez RSINC, agence digitale ivoirienne. Discutons de votre projet web, mobile ou Mobile Money. Réponse sous 24h ouvrées.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    url: "/contact",
    title: "Contact | RSINC",
    description:
      "Réponse sous 48h ouvrées. contact@rsincdigital.online",
    siteName: "RSINC Digital",
    locale: "fr_CI",
    images: [
      {
        url: "/og/contact.jpg",
        width: 1200,
        height: 630,
        alt: "RSINC - Contact, réponse sous 48h ouvrées",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | RSINC",
    description:
      "Réponse sous 48h ouvrées. Contactez-nous via le formulaire.",
    images: ["/og/contact.jpg"],
  },
};

export default function ContactPage() {
  return <ContactClient />;
}

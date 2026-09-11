"use client";

import { Brain, Smartphone, Store, TrendingUp, ArrowRight } from "lucide-react";
import ServiceCard from "@/components/ui/ServiceCard";
import Link from "next/link";

const services = [
  {
    icon: Store,
    title: "E-Commerce & Encaissement",
    description:
      "Boutique en ligne avec paiement Mobile Money intégré : Orange Money, MTN MoMo, Wave. Pas de redirection bancaire.",
    technologies: ["WooCommerce", "Shopify", "Mobile Money", "API Paiement"],
  },
  {
    icon: Smartphone,
    title: "Apps Mobiles Rentables",
    description:
      "Application iOS et Android. Notifications push, programmes de fidélité, suivi de la valeur client dans le temps (LTV).",
    technologies: ["Flutter", "iOS", "Android", "PWA"],
  },
  {
    icon: TrendingUp,
    title: "Acquisition & ROI",
    description:
      "Campagnes Google Ads et Facebook Ads. Suivi des leads et tableau de bord des coûts par acquisition.",
    technologies: ["Google Ads", "Facebook Ads", "SEO", "Analytics"],
  },
  {
    icon: Brain,
    title: "Automatisation & Marge",
    description:
      "Automatisations simples : rappels WhatsApp, traitement de commandes, synchronisation avec votre CRM.",
    technologies: ["Chatbots", "WhatsApp Business", "CRM", "API"],
  },
];

type ServicesProps = {
  isHomePage?: boolean;
};

export default function Services({ isHomePage = false }: ServicesProps) {
  return (
    <section id="services" className="bg-light-background dark:bg-dark-background py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-light-text dark:text-dark-text">
          {isHomePage ? "Ce que nous faisons" : "Nos services"}
        </h2>
        <p className="mt-4 text-lg text-light-textSecondary dark:text-dark-textSecondary max-w-3xl mx-auto">
          {isHomePage
            ? "Sites web, applications, Mobile Money et automatisations pour PME ivoiriennes."
            : "Sites, applications, acquisition client et automatisations."
          }
        </p>
        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
        
        {isHomePage && (
          <div className="mt-12">
            <Link 
              href="/services" 
              className="inline-flex items-center gap-2 font-semibold text-primary hover:text-primary-dark transition-colors"
            >
              Voir tous nos services détaillés <ArrowRight size={20} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

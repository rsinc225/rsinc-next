"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import {
  MapPin,
  Printer,
  LifeBuoy,
  Package,
  Tv,
  Users,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type BoutiqueService = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const services: BoutiqueService[] = [
  {
    icon: Tv,
    title: "Réabonnements Canal+",
    description: "Activation et encaissements des abonnements Canal+.",
  },
  {
    icon: Printer,
    title: "Imprimerie",
    description: "Impressions, photocopies, reliure, plastification.",
  },
  {
    icon: Users,
    title: "Accueil & Orientation",
    description: "Accueil et orientation des clients en boutique.",
  },
  {
    icon: LifeBuoy,
    title: "SAV & Réclamations",
    description: "Écoute et relais des réclamations clients.",
  },
  {
    icon: Wallet,
    title: "Caisse & Encaissements",
    description: "Encaissements des ventes, tenue de la caisse journalière.",
  },
  {
    icon: Package,
    title: "Organisation",
    description: "Aide à l'organisation et au rangement de la boutique.",
  },
];

const location =
  "Port-Bouët, Adjoufou Casier Belleville — Abidjan, Côte d'Ivoire";

export default function Boutique() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        transition: { duration: 0.5 },
        viewport: { once: true },
      };

  return (
    <section
      id="boutique"
      className="relative bg-light-surfaceElevated dark:bg-dark-surfaceElevated py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUp} className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6">
            Notre Boutique
          </div>
          <h2 className="text-h2 text-light-text dark:text-dark-text mb-6">
            Boutique RSINC — Port-Bouët
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-light-textSecondary dark:text-dark-textSecondary leading-relaxed">
            RSINC, c&apos;est aussi une boutique physique de services de
            proximité à Port-Bouët : accueil, Canal+, imprimerie et SAV, au
            contact direct de nos clients.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {services.map(({ icon: Icon, title, description }, idx) => (
            <motion.div
              key={title}
              {...(shouldReduceMotion
                ? {}
                : {
                    initial: { opacity: 0, y: 20 },
                    whileInView: { opacity: 1, y: 0 },
                    transition: { duration: 0.5, delay: idx * 0.05 },
                    viewport: { once: true },
                  })}
              className="rounded-2xl border border-light-border dark:border-dark-border bg-light-background dark:bg-dark-surface p-6"
            >
              <span
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-primary-softer dark:bg-primary/20 text-primary mb-4"
                aria-hidden="true"
              >
                <Icon size={20} />
              </span>
              <h3 className="text-base font-semibold text-light-text dark:text-dark-text mb-2">
                {title}
              </h3>
              <p className="text-sm text-light-textSecondary dark:text-dark-textSecondary leading-relaxed">
                {description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          {...fadeUp}
          className="max-w-2xl mx-auto flex flex-col sm:flex-row items-center gap-5 rounded-3xl border border-light-border dark:border-dark-border bg-light-background dark:bg-dark-surface p-6 shadow-lg"
        >
          <div className="relative w-20 h-20 flex-none rounded-2xl overflow-hidden border-2 border-primary/20 shadow-md">
            <Image
              src="/team/laetitia.jpg"
              alt="Laetitia Gbakoula, Assistante Boutique"
              fill
              className="object-cover"
            />
          </div>
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-bold text-light-text dark:text-dark-text">
              Laetitia Gbakoula — Assistante Boutique
            </h3>
            <p className="text-sm text-light-textSecondary dark:text-dark-textSecondary leading-relaxed mt-1">
              Votre interlocutrice en boutique : accueil, Canal+, imprimerie et
              suivi de vos demandes.
            </p>
          </div>
        </motion.div>

        <p className="mt-8 flex items-center justify-center gap-2 text-sm font-medium text-light-textSecondary dark:text-dark-textSecondary">
          <MapPin size={16} className="text-primary flex-none" aria-hidden="true" />
          {location}
        </p>
      </div>
    </section>
  );
}
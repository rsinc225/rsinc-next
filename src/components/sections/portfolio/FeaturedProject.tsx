"use client";

import { motion } from "framer-motion";
import {
  Download,
  ShieldCheck,
  Server,
  Database,
  ExternalLink,
  Tv,
  Wallet,
  Wrench,
  Smartphone,
  Check,
} from "lucide-react";
import Screenshots from "./Screenshots";

const badges = [
  { icon: Download, label: "500+ téléchargements" },
  { icon: ShieldCheck, label: "Code PIN" },
  { icon: Server, label: "VPS" },
  { icon: Database, label: "Backup" },
];

const techs = ["Flutter", "Node.js", "Prisma", "PostgreSQL", "Redis"];

const services = [
  {
    icon: Tv,
    title: "Abonnement Canal+",
    description: "Souscrivez, renouvelez, modifiez votre formule.",
  },
  {
    icon: Wallet,
    title: "Gestion de caisse",
    description: "Entrées, sorties, totaux, export, accès hors ligne.",
  },
  {
    icon: Wrench,
    title: "Services IT",
    description: "Technicien agréé pour installation et maintenance.",
  },
  {
    icon: Smartphone,
    title: "Paiements mobile",
    description: "Orange, MTN, Wave. Rechargez en quelques clics.",
  },
];

const benefits = [
  "Interface rapide, adaptée aux faibles connexions",
  "Historique complet de vos transactions",
  "Alertes pour éviter les erreurs de caisse",
];

type FeaturedProjectProps = {
  featuredAnim: any;
  shotAnim: (idx: number) => any;
};

export default function FeaturedProject({
  featuredAnim,
  shotAnim,
}: FeaturedProjectProps) {
  return (
    <motion.div
      {...featuredAnim}
      className="rounded-3xl border border-light-border dark:border-dark-border bg-light-surfaceElevated dark:bg-dark-surfaceElevated p-8 lg:p-12 shadow-primary-md overflow-hidden relative group"
    >
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] -z-10 group-hover:bg-primary/15 transition-all duration-500 pointer-events-none" />

      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] items-center">
        {/* Colonne gauche : contenu texte */}
        <div className="space-y-5">
          <h3 className="text-h3 text-light-text dark:text-dark-text">
            RSINC+
          </h3>

          <p className="text-base lg:text-lg text-light-textSecondary dark:text-dark-textSecondary leading-relaxed">
            Votre guichet unique pour les services numériques en Côte
            d&apos;Ivoire : Canal+, gestion de caisse, services IT et paiements
            Mobile Money.
          </p>

          {/* Bloc 4 services — 2x2 desktop, 1 col mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            {services.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex items-start gap-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-background dark:bg-dark-surface p-2.5"
              >
                <span
                  className="flex-none inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary-softer dark:bg-primary/20 text-primary"
                  aria-hidden="true"
                >
                  <Icon size={16} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold text-light-text dark:text-dark-text leading-tight">
                    {title}
                  </span>
                  <span className="block text-[11px] text-light-textSecondary dark:text-dark-textSecondary leading-snug mt-0.5">
                    {description}
                  </span>
                </span>
              </div>
            ))}
          </div>

          {/* Pourquoi RSINC+ */}
          <ul className="space-y-1.5 pt-1">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-2 text-sm text-light-textSecondary dark:text-dark-textSecondary"
              >
                <Check
                  size={14}
                  className="flex-none mt-0.5 text-primary"
                  aria-hidden="true"
                />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>

          {/* Badges */}
          <div className="flex flex-wrap gap-2">
            {badges.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-softer dark:bg-primary/20 text-primary text-xs font-semibold"
              >
                <Icon size={12} aria-hidden="true" />
                {label}
              </span>
            ))}
          </div>

          {/* Stack technique */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-light-textSecondary dark:text-dark-textSecondary mb-2">
              Stack technique
            </p>
            <div className="flex flex-wrap gap-2">
              {techs.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg bg-light-background dark:bg-dark-surface border border-light-border dark:border-dark-border text-xs font-medium text-light-text dark:text-white"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="pt-2">
            <a
              href="https://play.google.com/store/apps/details?id=com.rsinc.rsinc_canalplus"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 min-h-12 px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold shadow-primary-sm hover:shadow-primary-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Découvrir l&apos;app
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          </div>

          {/* Disclaimer légal */}
          <p className="text-[10px] text-light-textSecondary dark:text-dark-textSecondary italic pt-4 mt-2 border-t border-light-border/50 dark:border-dark-border/50">
            RSINC+ n&apos;est pas une application officielle de CANAL+. Les
            marques et logos appartiennent à leurs propriétaires respectifs.
            Service indépendant d&apos;assistance et de facilitation de
            paiement.
          </p>
        </div>

        {/* Colonne droite : 3 screenshots */}
        <Screenshots
          screenshots={[
            { src: "/portfolio/rsinc-home-1.jpg", label: "Accueil" },
            { src: "/portfolio/rsinc-home-2.jpg", label: "Accueil secondaire" },
            { src: "/portfolio/rsinc-login-1.jpg", label: "Connexion" },
          ]}
          shotAnim={shotAnim}
        />
      </div>
    </motion.div>
  );
}

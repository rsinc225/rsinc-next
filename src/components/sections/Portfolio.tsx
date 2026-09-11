"use client";

import { motion } from "framer-motion";
import { ArrowRight, Layout, ShieldCheck, CalendarClock, Store, Palette } from "lucide-react";
import Link from "next/link";
import { usePortfolioAnimations } from "./portfolio/animations";
import FeaturedProject from "./portfolio/FeaturedProject";
import ProjectsGrid from "./portfolio/ProjectsGrid";
import type { OtherProject, PortfolioProps } from "./portfolio/types";

const otherProjects: OtherProject[] = [
  {
    title: "Backend Node.js (PostgreSQL + Prisma)",
    description:
      "Backend robuste orienté production : API REST, authentification, persistance PostgreSQL et ORM Prisma. Pensé pour scaler et sécuriser les transactions.",
    technologies: ["Node.js", "PostgreSQL", "Prisma", "API REST"],
    icon: Layout,
  },
  {
    title: "Bot Python de Paiement",
    description:
      "Outil d'automatisation interne écrit en Python.",
    technologies: ["Python", "Automatisation", "Backend"],
    icon: ShieldCheck,
  },
  {
    title: "PostFlow.io (Open Source)",
    description:
      "Plateforme SaaS open source pour planifier et publier du contenu sur plusieurs réseaux sociaux depuis un seul dashboard. (Contributeur)",
    href: "https://github.com/Kether-Labs/PostFlow.io",
    technologies: ["Next.js", "TypeScript", "Tailwind", "Zustand"],
    icon: CalendarClock,
  },
  {
    title: "VibeShop (Alpha)",
    description:
      "Plateforme e-commerce mobile-first pour marchands africains. Vibe AI (photo + vocal), escrow + OTP livraison, KYC vendeur, portefeuille VibeSolde.",
    technologies: ["Flutter", "Node.js", "PostgreSQL", "IA"],
    icon: Store,
  },
  {
    title: "Grahik (Alpha)",
    description:
      "Marketplace en Côte d'Ivoire reliant graphistes, imprimeries et clients. Positionnement tiers de confiance avec mécanisme escrow-like jusqu'à validation livraison.",
    href: "https://grahik.com",
    technologies: ["Flutter", "NestJS", "Escrow-like"],
    icon: Palette,
  },
];

export default function Portfolio({ isHomePage = false }: PortfolioProps) {
  const { h2Anim, pAnim, featuredAnim, shotAnim, cardAnim, ctaAnim } =
    usePortfolioAnimations();

  const projectsToDisplay = isHomePage
    ? [
        otherProjects[0],
        otherProjects[1],
        otherProjects[2],
        otherProjects[4],
      ].filter(Boolean)
    : otherProjects;

  return (
    <section
      id="portfolio"
      className="relative bg-gradient-to-br from-light-surface via-white to-primary/5 dark:from-dark-background dark:via-dark-surface dark:to-primary/10 py-24 overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            {...h2Anim}
            className="text-h2 text-light-text dark:text-dark-text mb-6"
          >
            Nos réalisations
          </motion.h2>
          <motion.p
            {...pAnim}
            className="text-lg text-light-textSecondary dark:text-dark-textSecondary"
          >
            {isHomePage
              ? "Projets internes, contributions open source et un projet en production."
              : "Applications mobiles, backends, automatisations et contributions open source."
            }
          </motion.p>
        </div>

        {/* Featured Project Card */}
        <FeaturedProject featuredAnim={featuredAnim} shotAnim={shotAnim} />

        {/* Other Projects - Grid Layout */}
        <ProjectsGrid
          projects={projectsToDisplay}
          isHomePage={isHomePage}
          cardAnim={cardAnim}
        />

        {isHomePage && (
          <motion.div
            {...ctaAnim}
            className="mt-16 text-center"
          >
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-light-surfaceElevated dark:bg-dark-surfaceElevated border border-light-border dark:border-dark-border hover:border-primary/50 text-light-text dark:text-dark-text font-semibold transition-all hover:shadow-lg hover:-translate-y-1 group"
            >
              Découvrir tous nos projets
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform text-primary" />
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
}

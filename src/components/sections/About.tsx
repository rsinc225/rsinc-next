"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import TeamMemberCard, { type TeamMember } from "./TeamMemberCard";

const team: TeamMember[] = [
  {
    name: "N'douba Assemien Martial",
    role: "Fondateur & Développeur",
    photo: "/team/ceo.jpg",
    tags: ["Mobile", "Full Stack"],
    badge: "Disponible — réponse sous 48h",
    spinning: true,
  },
  {
    name: "Laetitia Gbakoula",
    role: "Assistante Boutique",
    photo: "/team/laetitia.jpg",
    tags: ["Canal+", "Imprimerie", "Accueil"],
  },
];

const stats = [
  { value: "500+", label: "Téléchargements RSINC+" },
  { value: "5", label: "Projets en développement" },
  { value: "48h", label: "Temps de réponse" },
];

const skills = [
  "Architecture Scalable",
  "Paiement Mobile Money",
  "Sécurité & Conformité",
  "Design System & UX",
];

type AboutProps = {
  isHomePage?: boolean;
};

export default function About({ isHomePage = false }: AboutProps) {
  const shouldReduceMotion = useReducedMotion();

  const slideLeft = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, x: -20 },
        whileInView: { opacity: 1, x: 0 },
        transition: { duration: 0.6 },
        viewport: { once: true },
      };

  const slideRight = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, x: 20 },
        whileInView: { opacity: 1, x: 0 },
        transition: { duration: 0.6, delay: 0.2 },
        viewport: { once: true },
      };

  return (
    <section
      id="about"
      className="relative bg-light-background dark:bg-dark-background py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Content Column */}
          <motion.div
            {...slideLeft}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6">
              Notre Expertise
            </div>

            <h2 className="text-h2 text-light-text dark:text-dark-text mb-6">
              {isHomePage
                ? "Une agence digitale ivoirienne. Un seul interlocuteur technique."
                : "Notre fonctionnement"
              }
            </h2>
            
            <div className="space-y-6 text-lg text-light-textSecondary dark:text-dark-textSecondary leading-relaxed">
              {isHomePage ? (
                <>
                  <p>
                    Dans un monde digital saturé, la performance n&apos;est pas une option. 
                    Chez RSINC, nous ne nous contentons pas de livrer du code : nous bâtissons des infrastructures 
                    robustes pensées pour scaler votre business.
                  </p>
                  <p>
                    Notre force ? Une maîtrise totale de la chaîne de valeur, du design pixel-perfect 
                    à l&apos;architecture serveur sécurisée.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Rehoboth Sther.Inc est une entité légale enregistrée en Côte d&apos;Ivoire (RCCM: CI-ABJ-03-2024-B13-01933), 
                    garantissant un cadre professionnel et contractuel fiable pour tous vos projets.
                  </p>
                  <p>
                  Je suis N&apos;douba Assemien Martial, fondateur et Développeur. Mon approche est directe :
                    supprimer les intermédiaires inutiles pour offrir une expertise technique directe,
                    une réactivité sans faille et une qualité de code maintenable et testé.
                  </p>
                </>
              )}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {skills.map((skill, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="text-primary flex-shrink-0" size={20} />
                  <span className="font-medium text-light-text dark:text-dark-text">{skill}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-10 border-t border-light-border/10 dark:border-dark-border/10 grid grid-cols-2 md:grid-cols-3 gap-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-bold text-primary mb-1">{stat.value}</p>
                  <p className="text-xs font-medium uppercase tracking-wide text-light-textSecondary dark:text-dark-textSecondary">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
            
            {isHomePage && (
              <div className="mt-10">
                <Link 
                   href="/about" 
                   className="inline-flex items-center gap-2 font-bold text-light-text dark:text-dark-text hover:text-primary transition-colors group"
                 >
                   Découvrir notre histoire
                   <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform text-primary" />
                 </Link>
              </div>
            )}
          </motion.div>

          {/* Visual Column — Team */}
          <motion.div
            {...slideRight}
            className="relative lg:h-[600px] flex items-center justify-center"
          >
            {/* Abstract Background Shapes */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-[3rem] rotate-3 scale-95 opacity-50" />
            <div className="absolute inset-0 bg-light-surfaceElevated dark:bg-dark-surfaceElevated rounded-[3rem] -rotate-3 border border-light-border dark:border-dark-border shadow-2xl" />

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full p-8">
              {team.map((member, idx) => (
                <TeamMemberCard
                  key={member.name}
                  member={member}
                  priority={idx === 0}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const LABELS = {
  know: "Ce que je sais faire",
  did: "Ce que j’ai fait",
  change: "Ce que ça change pour vous",
} as const;

type RegistryProps = {
  /** RegistryRow et, pour Services, RegistryGroup */
  children: ReactNode;
  className?: string;
};

/**
 * Registre : l'expertise se lit comme le livre de caisse de RSINC+. Trait fort en haut et en bas, filets fins,
 * en-tête de colonnes une seule fois (collant en bureau, légende en mobile), filet vert continu sur la colonne du client.
 * Les en-têtes sont décoratifs (aria-hidden) : chaque ligne porte ses propres préfixes pour les lecteurs d'écran.
 */
export function Registry({ children, className }: RegistryProps) {
  return (
    <div className={cn("mt-9 border-y-2 border-ink desk:mt-14", className)}>
      <div
        aria-hidden="true"
        className="reg-head sticky top-[72px] z-[5] hidden grid-cols-12 gap-x-8 border-b border-rule bg-paper text-[14px] font-semibold text-ink-soft desk:grid"
      >
        <span className="col-span-4 py-3.5">{LABELS.know}</span>
        <span className="col-span-4 py-3.5">{LABELS.did}</span>
        <span className="col-span-4 py-3.5 pl-6 shadow-bar-green">{LABELS.change}</span>
      </div>
      <div
        aria-hidden="true"
        className="reg-legend flex flex-wrap gap-x-6 gap-y-1.5 border-b border-rule py-3.5 text-[14px] font-medium text-ink-soft desk:hidden"
      >
        <span className="flex items-center gap-2.5 before:h-[18px] before:w-[3px] before:rounded-sm before:bg-rule before:content-['']">
          {LABELS.did}
        </span>
        <span className="flex items-center gap-2.5 before:h-[18px] before:w-[3px] before:rounded-sm before:bg-rule-green before:content-['']">
          {LABELS.change}
        </span>
      </div>
      {children}
    </div>
  );
}

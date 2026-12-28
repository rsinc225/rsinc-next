import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionProps = {
  /** id du titre de la section (aria-labelledby) */
  labelledBy?: string;
  /** nom de la section quand elle n'a pas de titre unique (alternative à labelledBy) */
  ariaLabel?: string;
  id?: string;
  /** both : espace en haut et en bas ; bottom : en bas seulement (suite d'une section qui finit par un titre) ; none */
  pad?: "both" | "bottom" | "none";
  /** classes du conteneur .wrap (ex. « g12 » pour la grille de 12 colonnes) */
  wrapClassName?: string;
  className?: string;
  children: ReactNode;
};

const PAD = {
  both: "py-[72px] desk:py-28",
  bottom: "pb-[72px] desk:pb-28",
  none: "",
} as const;

/** Section de page : espacement vertical (jamais de marge entre sections) et conteneur de 1280 px. */
export function Section({ labelledBy, ariaLabel, id, pad = "both", wrapClassName, className, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} aria-label={ariaLabel} className={cn(PAD[pad], `sec-${pad}`, className)}>
      <div className={cn("wrap", wrapClassName)}>{children}</div>
    </section>
  );
}

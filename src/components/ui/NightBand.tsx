import type { ReactNode } from "react";

type NightBandProps = {
  labelledBy?: string;
  id?: string;
  children: ReactNode;
};

/**
 * Bandeau sombre : un seul par page (RSINC+ sur l'accueil et le portfolio, la boutique sur À propos).
 * Les variables de texte sont redéfinies (.band-night) : text-ink, border-line, text-action-text… s'adaptent seuls.
 */
export function NightBand({ labelledBy, id, children }: NightBandProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className="band-night sec-night scroll-mt-16 bg-night pb-14 pt-[72px] text-ink desk:scroll-mt-[72px] desk:pb-[72px] desk:pt-28"
    >
      <div className="wrap">{children}</div>
    </section>
  );
}

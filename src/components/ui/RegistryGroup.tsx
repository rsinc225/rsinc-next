type RegistryGroupProps = {
  /** Ancre du chapitre (ex. « construire ») */
  id?: string;
  /** Intitulé du chapitre (h2) */
  title: string;
  intro: string;
  /** Premier chapitre du registre : moins d'espace au-dessus */
  first?: boolean;
};

/** Intitulé de chapitre dans un registre (Services : Construire, Encaisser et gérer, Faire tourner). */
export function RegistryGroup({ id, title, intro, first = false }: RegistryGroupProps) {
  return (
    <div
      id={id}
      className={`reg-group scroll-mt-20 border-b border-rule pb-1 desk:scroll-mt-[72px] desk:grid desk:grid-cols-12 desk:items-baseline desk:gap-x-8 desk:pb-5 ${
        first ? "pt-7 desk:pt-11" : "pt-10 desk:pt-16"
      }`}
    >
      <h2 className="text-[26px] font-extrabold leading-[1.15] tracking-[-0.025em] desk:col-span-4 desk:text-[30px]">{title}</h2>
      <p className="mb-4 mt-1.5 text-[15px] text-ink-soft desk:col-span-8 desk:m-0">{intro}</p>
    </div>
  );
}

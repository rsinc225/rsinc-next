import type { ReactNode } from "react";

type SectionHeadProps = {
  id: string;
  title: ReactNode;
  /** Chapeau : colonnes 8 à 12 en bureau, sous le titre en mobile */
  lede?: ReactNode;
};

/** En-tête de section : titre (h2) sur 7 colonnes, chapeau sur 5, alignés en bas. */
export function SectionHead({ id, title, lede }: SectionHeadProps) {
  return (
    <div className="sec-head g12 items-end">
      <h2 id={id} className="h-sec desk:col-span-7">
        {title}
      </h2>
      {lede ? <p className="lede mt-4 text-[17px] desk:col-span-5 desk:mt-0">{lede}</p> : null}
    </div>
  );
}

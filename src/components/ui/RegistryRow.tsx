import type { ReactNode } from "react";

type RegistryRowProps = {
  /** Ancre de la ligne (ex. « x1 » sur Services) : le titre passe en couleur d'action quand la ligne est ciblée */
  id?: string;
  /** Savoir-faire (intitulé, niveau h3) */
  title: string;
  /** Ce que j'ai fait */
  proof: ReactNode;
  /** Ce que ça change pour vous */
  forYou: ReactNode;
};

/** Ligne du registre : 3 colonnes en bureau (4 + 4 + 4 sur 12), empilées en mobile avec un filet à gauche. */
export function RegistryRow({ id, title, proof, forYou }: RegistryRowProps) {
  return (
    <article
      id={id}
      className="reg-row grid scroll-mt-24 gap-3 border-b border-line pb-7 pt-[26px] last:border-b-0 desk:scroll-mt-[140px] desk:grid-cols-12 desk:gap-x-8 desk:gap-y-0 desk:p-0 [&:target>h3]:text-action-text"
    >
      <h3 className="text-balance text-[21px] font-bold leading-[1.25] tracking-[-0.015em] desk:col-span-4 desk:pb-8 desk:pr-6 desk:pt-[30px] desk:text-[22px]">
        {title}
      </h3>
      <p className="pl-4 text-[16px] leading-[1.6] text-ink-soft shadow-bar-rule desk:col-span-4 desk:py-8 desk:pl-0 desk:shadow-none [&_a]:font-semibold [&_a]:text-ink [&_a]:underline [&_a]:decoration-field [&_a]:decoration-1 [&_a]:underline-offset-4 [&_a:hover]:text-action-text [&_a:hover]:decoration-current">
        <span className="sr-only">Ce que j’ai fait : </span>
        {proof}
      </p>
      <p className="pl-4 text-[16px] font-medium leading-[1.6] text-ink shadow-bar-green desk:col-span-4 desk:py-8 desk:pl-6">
        <span className="sr-only">Ce que ça change pour vous : </span>
        {forYou}
      </p>
    </article>
  );
}

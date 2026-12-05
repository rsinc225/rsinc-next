import { SITE } from "@/lib/site";

/** En-tête de la page : titre et une ligne d'accroche (textes de la maquette contact.html). */
export function PageHead() {
  return (
    <section aria-labelledby="h-page" className="pb-12 pt-10 desk:pb-16 desk:pt-[72px]">
      <div className="wrap">
        <h1 id="h-page" className="display">
          <span>Demander un devis</span>
        </h1>
        <p className="lede mt-[18px]">Décrivez votre projet en quelques lignes. {SITE.freeQuote}. Réponse {SITE.responseTime}.</p>
      </div>
    </section>
  );
}

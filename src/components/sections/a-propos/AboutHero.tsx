import { COMPANY } from "@/lib/site";

/** En-tête de la page : texte seul, à la première personne (les photos sont dans « L’équipe »). */
export function AboutHero() {
  return (
    <section aria-labelledby="h-page" className="border-b border-line pb-14 pt-10 desk:pb-24 desk:pt-[88px]">
      <div className="wrap g12">
        <div className="desk:col-span-10">
          <h1 id="h-page" className="display">
            <span>J’ai construit RSINC+.</span> <span>Je l’exploite chaque&nbsp;jour.</span>
          </h1>
          <p className="lede mt-5">
            Je suis N’douba Assemien Martial, fondateur et développeur de {COMPANY.name}, à Abidjan. Mon approche est directe :
            pas d’intermédiaire, vous parlez à celui qui conçoit, code et met en ligne votre projet.
          </p>
          <p className="lede mt-3 font-medium text-ink">Ce que j’ai fait tourner pour mon produit, je peux le faire pour le vôtre.</p>
        </div>
      </div>
    </section>
  );
}

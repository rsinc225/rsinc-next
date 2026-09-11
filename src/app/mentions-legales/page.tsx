import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Mentions Légales | RSINC",
  description: "Mentions légales de Rehoboth Sther.Inc (RSINC), agence digitale ivoirienne. Informations sur l'éditeur, l'hébergeur et la propriété intellectuelle.",
};

export default function MentionsLegalesPage() {
  return (
    <main className="min-h-screen bg-light-background dark:bg-dark-background text-light-text dark:text-dark-text">
      <Navbar />
      <article className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto prose dark:prose-invert">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-primary">Mentions Légales</h1>

        <section className="space-y-4 text-light-textSecondary dark:text-dark-textSecondary">
          <h2 className="text-2xl font-bold text-light-text dark:text-dark-text">1. Éditeur du site</h2>
          <p>
            Le présent site est édité par <strong className="text-light-text dark:text-dark-text">Rehoboth Sther.Inc</strong> (RSINC),
            société à responsabilité limitée (SARL) de droit ivoirien, au capital de 1 000 000 FCFA.
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>RCCM : CI-ABJ-03-2024-B13-01933</li>
            <li>N° Contribuable : 2400695Y</li>
            <li>Siège social : Port-Bouet Adjoufou, Abidjan, Côte d&apos;Ivoire</li>
            <li>Téléphone : +225 07 88 32 91 17</li>
            <li>Email : contact@rsincdigital.online</li>
            <li>Directeur de la publication : N&apos;douba Assemien Martial</li>
          </ul>

          <h2 className="text-2xl font-bold text-light-text dark:text-dark-text pt-4">2. Hébergeur</h2>
          <p>
            Le site est hébergé par un prestataire professionnel dont les coordonnées peuvent être communiquées
            sur demande écrite adressée à l&apos;éditeur.
          </p>

          <h2 className="text-2xl font-bold text-light-text dark:text-dark-text pt-4">3. Propriété intellectuelle</h2>
          <p>
            L&apos;ensemble des éléments du site (textes, images, logos, code source, charte graphique) est la propriété
            exclusive de Rehoboth Sther.Inc, sauf mention contraire. Toute reproduction, représentation ou diffusion,
            totale ou partielle, est interdite sans autorisation écrite préalable.
          </p>

          <h2 className="text-2xl font-bold text-light-text dark:text-dark-text pt-4">4. Responsabilité</h2>
          <p>
            RSINC s&apos;efforce d&apos;assurer l&apos;exactitude des informations diffusées sur le site. Toutefois,
            l&apos;éditeur ne saurait être tenu responsable des erreurs, d&apos;une absence de disponibilité
            des informations ou de la présence de virus sur le site.
          </p>

          <h2 className="text-2xl font-bold text-light-text dark:text-dark-text pt-4">5. Droit applicable</h2>
          <p>
            Le présent site est soumis au droit ivoirien. En cas de litige et après tentative de recherche
            d&apos;une solution amiable, les tribunaux ivoiriens seront seuls compétents pour connaître de
            ce litige.
          </p>
        </section>
      </article>
      <Footer />
    </main>
  );
}

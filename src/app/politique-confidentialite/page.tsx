import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Politique de Confidentialité | RSINC",
  description: "Politique de confidentialité de RSINC : données collectées, finalités, durée de conservation et droits des utilisateurs.",
};

export default function PolitiqueConfidentialitePage() {
  return (
    <main className="min-h-screen bg-light-background dark:bg-dark-background text-light-text dark:text-dark-text">
      <Navbar />
      <article className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto prose dark:prose-invert">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-primary">Politique de Confidentialité</h1>

        <section className="space-y-4 text-light-textSecondary dark:text-dark-textSecondary">
          <p>
            La présente politique décrit la manière dont Rehoboth Sther.Inc (RSINC) collecte, utilise
            et protège les données personnelles des utilisateurs du site.
          </p>

          <h2 className="text-2xl font-bold text-light-text dark:text-dark-text pt-4">1. Données collectées</h2>
          <p>Lors de votre navigation ou d&apos;une prise de contact, RSINC peut être amenée à collecter :</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Données d&apos;identification : nom, prénom, entreprise</li>
            <li>Données de contact : email, téléphone, adresse</li>
            <li>Données techniques : adresse IP, navigateur, pages visitées</li>
            <li>Contenu du message que vous nous adressez via le formulaire de contact</li>
          </ul>

          <h2 className="text-2xl font-bold text-light-text dark:text-dark-text pt-4">2. Finalités</h2>
          <p>Vos données sont utilisées exclusivement pour :</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Répondre à vos demandes de devis ou de contact</li>
            <li>Assurer le suivi de la relation client</li>
            <li>Améliorer la qualité du site et de nos services</li>
            <li>Respecter nos obligations légales et comptables</li>
          </ul>

          <h2 className="text-2xl font-bold text-light-text dark:text-dark-text pt-4">3. Durée de conservation</h2>
          <p>
            Les données de contact sont conservées pendant une durée maximale de trois (3) ans à compter
            du dernier échange. Les données comptables et contractuelles sont conservées conformément
            aux obligations légales applicables en Côte d&apos;Ivoire (dix ans pour les documents comptables).
          </p>

          <h2 className="text-2xl font-bold text-light-text dark:text-dark-text pt-4">4. Vos droits</h2>
          <p>
            Conformément à la réglementation applicable, vous disposez d&apos;un droit d&apos;accès, de rectification,
            d&apos;opposition, de suppression et de portabilité de vos données personnelles. Pour exercer
            ces droits, contactez-nous à : <strong className="text-light-text dark:text-dark-text">contact@rsincdigital.online</strong>.
          </p>
          <p>
            En cas de réclamation, vous pouvez saisir l&apos;Autorité de Protection des Données à Caractère
            Personnel de Côte d&apos;Ivoire (ARTCI / CNIL locale compétente).
          </p>

          <h2 className="text-2xl font-bold text-light-text dark:text-dark-text pt-4">5. Sécurité</h2>
          <p>
            RSINC met en œuvre les mesures techniques et organisationnelles appropriées pour protéger
            vos données contre tout accès non autorisé, altération, divulgation ou destruction.
          </p>

          <h2 className="text-2xl font-bold text-light-text dark:text-dark-text pt-4">6. Contact DPO</h2>
          <p>
            Pour toute question relative à la protection de vos données : <strong className="text-light-text dark:text-dark-text">contact@rsincdigital.online</strong>.
          </p>
        </section>
      </article>
      <Footer />
    </main>
  );
}

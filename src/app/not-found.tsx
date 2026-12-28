import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { ROUTES } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Page introuvable — RSINC Digital" },
  description: "Cette page est introuvable sur rsincdigital.online.",
  robots: { index: false, follow: true },
};

/** Page 404 : habillée par le layout (barre, pied de page). Un seul bouton plein, un lien vers les services. */
export default function NotFound() {
  return (
    <Section labelledBy="h-404" className="min-h-[60vh]">
      <p className="meta font-semibold uppercase tracking-[.08em]">Erreur 404</p>
      <h1 id="h-404" className="display mt-3">
        <span>Page introuvable</span>
      </h1>
      <p className="lede mt-4">Le lien est invalide ou la page a été déplacée.</p>
      <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
        <Button href={ROUTES.home}>Retour à l’accueil</Button>
        <Button href={ROUTES.services} variant="secondary">Voir les services</Button>
      </div>
    </Section>
  );
}

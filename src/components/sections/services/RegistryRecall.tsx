import { Button } from "@/components/ui/Button";
import { WhatsAppTextLink } from "@/components/shared/ContactLinks";
import { ROUTES } from "@/lib/site";

/**
 * Rappel après le chapitre « Construire » : bouton à contour (le seul bouton plein de la page est dans l'en-tête).
 * Le lien WhatsApp n'est pas rendu sans NEXT_PUBLIC_CONTACT_PHONE.
 */
export function RegistryRecall() {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-line py-6">
      <p className="basis-full font-semibold sm:basis-auto">Un projet de ce type ?</p>
      <Button href={ROUTES.contact} variant="secondary" size="sm">
        Demander un devis
      </Button>
      <WhatsAppTextLink />
    </div>
  );
}

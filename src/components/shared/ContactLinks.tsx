import type { ButtonVariant } from "@/components/ui/Button";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { SITE, mailtoUrl, whatsappUrl } from "@/lib/site";

type WhatsAppButtonProps = {
  variant?: ButtonVariant;
  /** Message prérempli facultatif */
  message?: string;
  className?: string;
  children?: string;
};

/** Bouton WhatsApp. Le numéro vient de NEXT_PUBLIC_CONTACT_PHONE ; variable absente : rien n'est rendu (aucun lien mort). */
export function WhatsAppButton({ variant = "secondary", message, className, children = "Écrire sur WhatsApp" }: WhatsAppButtonProps) {
  const url = whatsappUrl(message);
  if (!url) return null;
  return (
    <Button href={url} variant={variant} icon="wa" newTab className={className}>
      {children}
    </Button>
  );
}

/** Adresse e-mail du site en lien (zone de toucher de 48 px). */
export function EmailLink({ className }: { className?: string }) {
  return (
    <TextLink href={mailtoUrl()} block className={className}>
      {SITE.email}
    </TextLink>
  );
}

/** Lien texte WhatsApp (zone de toucher de 48 px). Rien n'est rendu sans NEXT_PUBLIC_CONTACT_PHONE. */
export function WhatsAppTextLink({ message, className, children = "Écrire sur WhatsApp" }: WhatsAppButtonProps) {
  const url = whatsappUrl(message);
  if (!url) return null;
  return (
    <TextLink href={url} block newTab className={className}>
      {children}
    </TextLink>
  );
}

import { EmailLink, WhatsAppButton } from "@/components/shared/ContactLinks";
import { ReceiptList } from "@/components/ui/ReceiptList";
import { TextLink } from "@/components/ui/TextLink";
import { COMPANY, SITE } from "@/lib/site";

/** Colonne « Écrire directement » : WhatsApp (absent sans numéro configuré), e-mail, boutique, réseaux. */
export function DirectContact() {
  return (
    <aside aria-labelledby="h-direct" className="desk:col-span-4 desk:col-start-9 desk:self-start">
      <h2 id="h-direct" className="text-[26px] font-extrabold tracking-[-0.02em]">
        Écrire directement
      </h2>
      <div className="mt-5 flex flex-col items-stretch">
        <WhatsAppButton className="w-full" />
        <p className="mt-2 first:mt-0">
          <EmailLink />
        </p>
      </div>
      <ReceiptList
        className="mt-5"
        items={[
          { label: "Boutique", value: COMPANY.boutiqueAddress },
          { label: "Réponse", value: SITE.responseTime },
        ]}
      />
      <p className="mt-4 flex gap-6">
        <TextLink href={SITE.facebookUrl} block newTab>
          Facebook
        </TextLink>
        <TextLink href={SITE.linkedinUrl} block newTab>
          LinkedIn
        </TextLink>
      </p>
    </aside>
  );
}

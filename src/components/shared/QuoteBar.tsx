import { Button } from "@/components/ui/Button";
import { EmailLink, WhatsAppButton } from "@/components/shared/ContactLinks";
import { ROUTES, SITE } from "@/lib/site";

/** Fermeture commune à toutes les pages (sauf Contact) : un titre, un bouton plein, WhatsApp, l'adresse e-mail. Rendue par le layout. */
export function QuoteBar() {
  return (
    <section aria-labelledby="h-close" className="border-t border-line bg-surface py-[72px] desk:py-28">
      <div className="wrap grid gap-7 desk:grid-cols-12 desk:items-end desk:gap-x-8">
        <div className="desk:col-span-7">
          <h2
            id="h-close"
            className="text-balance text-[clamp(34px,4.4vw+6px,60px)] font-extrabold leading-[1.02] tracking-[-0.035em]"
          >
            Un site, une appli, un devis.
          </h2>
          <p className="lede mt-4 text-[18px]">Dites-moi ce dont vous avez besoin. {SITE.freeQuote}, réponse {SITE.responseTime}.</p>
        </div>
        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center desk:col-span-5 desk:justify-end">
          <Button href={ROUTES.contact}>Demander un devis</Button>
          <WhatsAppButton />
          <EmailLink className="self-start sm:basis-full desk:basis-auto" />
        </div>
      </div>
    </section>
  );
}

import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/shared/ContactLinks";
import { PhoneFrame } from "@/components/shared/PhoneFrame";
import { ROUTES } from "@/lib/site";

const TOC = [
  { href: "#construire", label: "Construire" },
  { href: "#encaisser", label: "Encaisser et gérer" },
  { href: "#faire-tourner", label: "Faire tourner" },
  { href: "#x11", label: "La boutique" },
] as const;

/**
 * En-tête de Services : titre, contact visible sans défilement en mobile, sommaire de la page.
 * L'Historique de l'application est posé sur le filet en bas (bureau, dès 1024 px).
 */
export function ServicesHeader() {
  return (
    <section aria-labelledby="h-page" className="overflow-hidden border-b border-line pt-8 desk:pt-[72px]">
      <div className="wrap g12">
        <div className="pb-10 desk:col-span-12 lg:col-span-7 lg:row-start-1 lg:self-end lg:pb-[72px] xl:col-span-8">
          <h1 id="h-page" className="display text-[clamp(32px,5vw+12px,48px)] desk:text-[clamp(44px,4.4vw,56px)]">
            <span>Ce que j’ai déjà construit, et ce que je peux faire pour&nbsp;vous</span>
          </h1>
          <p className="lede mt-[18px]">
            Chaque savoir-faire s’appuie sur quelque chose qui existe et qui tourne : l’application RSINC+, un projet du
            portfolio, ou la boutique de Port-Bouët.
          </p>
          <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button href={ROUTES.contact}>Demander un devis</Button>
            <WhatsAppButton />
          </div>
          <nav aria-label="Sur cette page" className="mt-7 flex flex-wrap gap-x-6 border-t border-line pt-2">
            {TOC.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-12 items-center text-[15px] font-semibold text-ink underline decoration-rule decoration-1 underline-offset-[5px] hover:text-action-text hover:decoration-current"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="hidden h-[540px] items-start justify-end overflow-hidden lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:flex lg:self-end xl:col-span-4 xl:col-start-9">
          <PhoneFrame screen="historique" />
        </div>
      </div>
    </section>
  );
}

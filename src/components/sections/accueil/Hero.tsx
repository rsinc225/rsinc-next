import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { WhatsAppButton } from "@/components/shared/ContactLinks";
import { PhoneFrame } from "@/components/shared/PhoneFrame";
import { RSINC_PLUS_FACTS } from "@/content/rsinc-plus";
import { ROUTES, SITE } from "@/lib/site";

/**
 * Héros : le client d'abord, RSINC+ en preuve. Un seul bouton plein.
 * Porte la seule animation du site (entrée : classes enter-rise / enter-lift, coupées si prefers-reduced-motion).
 */
export function Hero() {
  return (
    <section aria-labelledby="h-hero" className="overflow-hidden border-b border-line pt-7 desk:pt-16 lg:pt-[72px]">
      <div className="hero wrap grid desk:grid-cols-12 desk:gap-x-8">
        <div className="hero-text desk:col-span-12 lg:col-span-7 lg:self-center lg:pb-16 xl:col-span-8">
          <h1 id="h-hero" className="display display-l">
            <span className="enter-rise">Je construis votre application, votre site ou votre outil de&nbsp;paiement.</span>
          </h1>
          <p className="enter-rise enter-rise-1 mt-3.5 max-w-[34ch] text-balance font-display text-[19px] font-bold leading-[1.35] tracking-[-0.01em] desk:mt-5 desk:text-[24px]">
            J’ai construit RSINC+ et je l’exploite chaque jour : c’est ma&nbsp;preuve.
          </p>
          <p className="lede enter-rise enter-rise-2 mt-4">
            Pour les commerçants et PME de Côte d’Ivoire : une application Android à votre nom, un site lisible sur téléphone,
            le paiement Mobile Money pour vos clients. Depuis Abidjan.
          </p>
          <div className="enter-rise enter-rise-3 mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button href={ROUTES.contact}>Demander un devis</Button>
            <WhatsAppButton />
          </div>
          <a
            href={SITE.playStoreUrl}
            className="group mt-6 flex min-h-14 items-center gap-3.5 border-t border-line pt-4 no-underline"
          >
            <span className="grid h-11 w-11 flex-none place-items-center rounded-btn bg-surface text-action-text shadow-ring-rule">
              <Icon name="down" />
            </span>
            <span>
              <b className="block text-[15px] font-semibold leading-[1.3] text-ink underline decoration-rule decoration-1 underline-offset-4 group-hover:decoration-current">
                RSINC+ sur Google Play
              </b>
              <small className="block text-[14px] leading-[1.4] text-ink-soft">Android · {RSINC_PLUS_FACTS.downloads} téléchargements</small>
            </span>
          </a>
        </div>
        <div className="hero-phone mt-10 flex h-[480px] justify-center overflow-hidden desk:col-span-12 lg:col-span-5 lg:mt-0 lg:h-[620px] lg:items-start lg:self-end lg:justify-end xl:col-span-4">
          <PhoneFrame screen="accueil" className="enter-lift" priority />
        </div>
      </div>
    </section>
  );
}

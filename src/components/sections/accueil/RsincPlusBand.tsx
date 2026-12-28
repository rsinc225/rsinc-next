import { Button } from "@/components/ui/Button";
import { NightBand } from "@/components/ui/NightBand";
import { ReceiptList } from "@/components/ui/ReceiptList";
import { TextLink } from "@/components/ui/TextLink";
import { PhoneFrame } from "@/components/shared/PhoneFrame";
import { PhoneRail } from "@/components/shared/PhoneRail";
import { PromoVideo } from "@/components/shared/PromoVideo";
import { ScreensNote } from "@/components/shared/ScreensNote";
import { HOME_FACTS } from "@/content/rsinc-plus";
import type { ScreenId } from "@/lib/screens";
import { ROUTES, SITE } from "@/lib/site";

const STEPS: readonly ScreenId[] = ["recharge-vide", "recharge-remplie", "recapitulatif"];

/** RSINC+ : la preuve, seul moment sombre de l'accueil. Le deuxième téléphone est relevé. */
export function RsincPlusBand() {
  return (
    <NightBand labelledBy="h-ink">
      <div className="band-head g12 items-start">
        <div className="desk:col-span-6">
          <h2 id="h-ink" className="h-sec">RSINC+, mon application en service</h2>
          <p className="lede mt-[18px]">
            Un produit réel, publié sur Google Play, que j’ai construit et que je fais tourner. Ci-dessous, son parcours de paiement : on
            recharge son solde en Mobile Money, puis on paie avec le solde.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href={SITE.playStoreUrl} variant="night">Voir RSINC+ sur Google Play</Button>
            <TextLink href={`${ROUTES.portfolio}#rsinc-plus`} block>La fiche complète</TextLink>
          </div>
        </div>
        <ReceiptList items={HOME_FACTS} className="mt-8 desk:col-span-5 desk:col-start-8 desk:mt-1.5" />
      </div>
      <PhoneRail label="Parcours de paiement de RSINC+ : trois écrans" three>
        {STEPS.map((screen) => (
          <PhoneFrame key={screen} screen={screen} withCaption />
        ))}
      </PhoneRail>
      <ScreensNote />
      <PromoVideo className="mt-[72px]" />
    </NightBand>
  );
}

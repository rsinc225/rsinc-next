import { AppDocuments } from "@/components/sections/portfolio/AppDocuments";
import { FeatureList } from "@/components/sections/portfolio/FeatureList";
import { ScreenFlow } from "@/components/sections/portfolio/ScreenFlow";
import { ToolsRow } from "@/components/sections/portfolio/ToolsRow";
import { FLOWS, RECEIPT } from "@/content/rsinc-plus";
import { PromoVideo } from "@/components/shared/PromoVideo";
import { ScreensNote } from "@/components/shared/ScreensNote";
import { Button } from "@/components/ui/Button";
import { NightBand } from "@/components/ui/NightBand";
import { ReceiptList } from "@/components/ui/ReceiptList";
import { SITE } from "@/lib/site";

/** Fiche RSINC+ : le seul bandeau sombre de la page. Reçu, sept fonctions, vidéo, cinq parcours en douze écrans, technologies. */
export function RsincPlusSheet() {
  return (
    <NightBand id="rsinc-plus" labelledBy="h-ink">
      <div className="band-head g12 items-start">
        <div className="desk:col-span-6">
          <h2 id="h-ink" className="h-sec">RSINC+, mon application en service</h2>
          <p className="lede mt-[18px]">
            Un guichet unique pour les services numériques en Côte d’Ivoire. On recharge son solde en Mobile Money, puis on paie
            avec le solde. Je l’ai construite et je la fais tourner.
          </p>
          <div className="mt-8">
            <Button href={SITE.playStoreUrl} variant="night">Voir RSINC+ sur Google Play</Button>
          </div>
        </div>
        <ReceiptList items={RECEIPT} className="mt-8 desk:col-span-5 desk:col-start-8 desk:mt-1.5" />
      </div>
      <FeatureList />
      <PromoVideo className="mt-[72px]" />
      {FLOWS.map((flow) => (
        <ScreenFlow key={flow.title} flow={flow} />
      ))}
      <ToolsRow />
      <AppDocuments />
      <ScreensNote withIndependenceNote className="mt-12" />
    </NightBand>
  );
}

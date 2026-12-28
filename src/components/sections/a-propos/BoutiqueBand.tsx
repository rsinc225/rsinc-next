import { NightBand } from "@/components/ui/NightBand";
import { ReceiptList } from "@/components/ui/ReceiptList";
import { COMPANY } from "@/lib/site";

const SERVICES = [
  { title: "Réabonnements Canal+", text: "Activation et encaissement des abonnements Canal+." },
  { title: "Imprimerie", text: "Impressions, photocopies, reliure, plastification." },
  { title: "Accueil et orientation", text: "Accueil et orientation des clients en boutique." },
  { title: "SAV et réclamations", text: "Écoute et relais des réclamations clients." },
] as const;

/** La boutique de Port-Bouët : le moment sombre de la page (ancre #boutique, visée par la navigation et le pied de page). */
export function BoutiqueBand() {
  return (
    <NightBand id="boutique" labelledBy="h-bout">
      <div className="band-head g12 desk:items-start">
        <div className="desk:col-span-6">
          <h2 id="h-bout" className="h-sec">La boutique de Port-Bouët</h2>
          <p className="lede mt-[18px]">RSINC, c’est aussi une boutique de services de proximité, au contact direct de nos clients.</p>
        </div>
        <ReceiptList
          className="mt-8 desk:col-span-5 desk:col-start-8 desk:mt-1.5"
          items={[
            { label: "Adresse", value: COMPANY.boutiqueAddress },
            { label: "Sur place", value: "Laetitia, assistante boutique" },
          ]}
        />
      </div>
      <dl className="two-col mt-14 grid border-t border-line desk:grid-cols-2 desk:gap-x-8">
        {SERVICES.map((service) => (
          <div key={service.title} className="border-b border-line py-5">
            <dt className="font-display text-[19px] font-bold leading-[1.3] tracking-[-0.01em]">{service.title}</dt>
            <dd className="mt-1.5 text-[16px] text-ink-soft">{service.text}</dd>
          </div>
        ))}
      </dl>
    </NightBand>
  );
}

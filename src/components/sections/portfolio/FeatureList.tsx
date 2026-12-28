import { FEATURES } from "@/content/rsinc-plus";

/** Les sept fonctions de RSINC+ : titre et une ligne, séparés par des filets (deux colonnes dès 900 px). */
export function FeatureList() {
  return (
    <dl className="two-col mt-14 grid border-t border-line desk:grid-cols-2 desk:gap-x-8">
      {FEATURES.map((feature) => (
        <div key={feature.title} className="border-b border-line py-5">
          <dt className="font-display text-[19px] font-bold leading-[1.3] tracking-[-0.01em]">{feature.title}</dt>
          <dd className="mt-1.5 text-[16px] text-ink-soft">{feature.text}</dd>
        </div>
      ))}
    </dl>
  );
}

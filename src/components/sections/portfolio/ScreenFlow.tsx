import { PhoneFrame } from "@/components/shared/PhoneFrame";
import { PhoneRail } from "@/components/shared/PhoneRail";
import type { Flow } from "@/content/rsinc-plus";
import { cn } from "@/lib/cn";

type ScreenFlowProps = { flow: Flow };

/**
 * Un parcours : titre, phrase, rangée de téléphones (chacun un emplacement de capture déclaré dans src/lib/screens.ts).
 * Espace au-dessus de la rangée : 32 px (104 px pour trois téléphones dès 1140 px), comme la maquette.
 */
export function ScreenFlow({ flow }: ScreenFlowProps) {
  return (
    <div id={flow.id} className="flow mt-[72px] scroll-mt-20 desk:grid desk:grid-cols-12 desk:gap-x-8">
      <h3 className="text-[clamp(24px,1.6vw+12px,30px)] font-extrabold leading-[1.15] tracking-[-0.025em] desk:col-span-7">
        {flow.title}
      </h3>
      <p className="mt-2 max-w-[60ch] text-ink-soft desk:col-span-7">{flow.intro}</p>
      <div className="desk:col-span-12">
        <PhoneRail label={flow.railLabel} three={flow.three} className={cn("mt-8", flow.three && "wide:mt-[104px]")}>
          {flow.screens.map((screen) => (
            <PhoneFrame key={screen} screen={screen} withCaption />
          ))}
        </PhoneRail>
      </div>
    </div>
  );
}

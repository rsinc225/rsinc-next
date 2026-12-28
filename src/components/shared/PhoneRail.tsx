"use client";

import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { useRail } from "@/components/shared/use-rail";
import { cn } from "@/lib/cn";

type PhoneRailProps = {
  /** Nom accessible de la rangée (le rail défile au clavier) */
  label: string;
  /** Trois téléphones : côte à côte dès 1140 px, celui du milieu relevé ; rail à défilement en dessous */
  three?: boolean;
  /** Remplace l'espace au-dessus de la rangée (ex. « mt-8 wide:mt-[104px] » dans un parcours) */
  className?: string;
  children: ReactNode;
};

/**
 * Rangée de téléphones : défilement natif (doigt, pavé tactile, clavier ; sans JavaScript aussi).
 * Si tout ne tient pas : boutons précédent / suivant, points de position et glisser à la souris.
 */
export function PhoneRail({ label, three = false, className, children }: PhoneRailProps) {
  const { ref, state, go, drag } = useRail();

  return (
    <div>
      <div
        ref={ref}
        role="group"
        aria-label={label}
        tabIndex={0}
        {...drag}
        className={cn(
          "rail no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 py-2 desk:-mx-8 desk:px-8",
          state.scrollable && "cursor-grab select-none",
          className ?? "mt-12 desk:mt-[72px]",
          three && "wide:mx-0 wide:justify-between wide:py-0 wide:overflow-visible wide:px-0 wide:[&>figure:nth-child(2)]:-translate-y-14",
          three && !className && "wide:mt-28",
        )}
      >
        {children}
      </div>
      {state.scrollable ? (
        <div className="mt-3 flex items-center justify-center gap-4">
          <button type="button" className="rail-btn" aria-label="Écran précédent" disabled={state.atStart} onClick={() => go(-1)}>
            <Icon name="arrow" className="rotate-180" />
          </button>
          <span className="flex items-center gap-2" aria-hidden="true">
            {Array.from({ length: state.count }, (_, i) => (
              <span key={i} className={cn("h-2 rounded-full", i === state.index ? "w-5 bg-action-text" : "w-2 bg-field opacity-50")} />
            ))}
          </span>
          <span className="sr-only" aria-live="polite">{`Écran ${state.index + 1} sur ${state.count}`}</span>
          <button type="button" className="rail-btn" aria-label="Écran suivant" disabled={state.atEnd} onClick={() => go(1)}>
            <Icon name="arrow" />
          </button>
        </div>
      ) : null}
    </div>
  );
}

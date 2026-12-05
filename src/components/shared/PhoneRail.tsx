import type { ReactNode } from "react";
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

/** Rangée de téléphones : rail à défilement horizontal en mobile, côte à côte quand ils tiennent. */
export function PhoneRail({ label, three = false, className, children }: PhoneRailProps) {
  return (
    <div
      role="group"
      aria-label={label}
      tabIndex={0}
      className={cn(
        "no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 py-2 desk:-mx-8 desk:px-8",
        className ?? "mt-12 desk:mt-[72px]",
        three && "wide:mx-0 wide:justify-between wide:py-0 wide:overflow-visible wide:px-0 wide:[&>figure:nth-child(2)]:-translate-y-14",
        three && !className && "wide:mt-28",
      )}
    >
      {children}
    </div>
  );
}

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ReceiptItem = { label: string; value: ReactNode };

type ReceiptListProps = {
  items: readonly ReceiptItem[];
  className?: string;
};

/**
 * Ligne de reçu : libellé à gauche, valeur à droite, points de conduite entre les deux
 * (même forme que l'écran « Récapitulatif » de l'application). Réservée aux faits vérifiables, jamais à un slogan.
 */
export function ReceiptList({ items, className }: ReceiptListProps) {
  return (
    <dl className={cn("receipt border-t border-line", className)}>
      {items.map((item) => (
        <div key={item.label} className="flex items-baseline gap-3 border-b border-line py-[11px] text-[15px] leading-[1.45]">
          <dt className="flex min-w-0 flex-1 items-baseline gap-3 text-ink-soft after:min-w-5 after:flex-1 after:-translate-y-1 after:border-b-2 after:border-dotted after:border-rule after:content-['']">
            {item.label}
          </dt>
          <dd className="max-w-[62%] flex-none text-right font-semibold text-ink">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

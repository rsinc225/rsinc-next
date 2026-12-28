import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

type FieldProps = {
  id: string;
  label: string;
  /** Message d'erreur ; absent = champ valide */
  error?: string;
  children: ReactNode;
};

/** Classes communes aux champs (appliquées par QuoteFields) : bord 1,5 px, passe à 2 px couleur d'alerte quand `aria-invalid`. */
export const CONTROL_CLASSES =
  "block min-h-14 w-full rounded-btn border-[1.5px] border-field bg-surface px-4 text-base leading-normal text-ink placeholder:text-ink-mute focus:border-[var(--ring)] focus:outline-offset-0 aria-[invalid=true]:border-2 aria-[invalid=true]:border-alert";

/** Libellé + champ + message d'erreur lié au champ par `${id}-err` (aria-describedby posé sur le champ). */
export function Field({ id, label, error, children }: FieldProps) {
  return (
    <div className="mt-[22px]">
      <label htmlFor={id} className="mb-2 block text-[15px] font-semibold">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-err`} className="mt-2 flex items-center gap-2 text-[14px] font-medium text-alert">
          <Icon name="alert" className="h-[18px] w-[18px]" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

import { SCREENS_DISCLAIMER, SCREENS_DISCLAIMER_EXTRA, SCREENS_NOTE } from "@/lib/screens";

type ScreensNoteProps = {
  /** Portfolio : ajoute « Service indépendant d’assistance et de facilitation de paiement. » */
  withIndependenceNote?: boolean;
  className?: string;
};

/** Légende des écrans de l'application (mot pour mot de la maquette). */
export function ScreensNote({ withIndependenceNote = false, className }: ScreensNoteProps) {
  return (
    <p
      className={`max-w-[90ch] border-t border-line pt-5 text-[13px] leading-[1.6] text-ink-soft ${className ?? "mt-12 wide:mt-6"}`}
    >
      {SCREENS_NOTE} — {SCREENS_DISCLAIMER}
      {withIndependenceNote ? ` ${SCREENS_DISCLAIMER_EXTRA}` : ""}
    </p>
  );
}

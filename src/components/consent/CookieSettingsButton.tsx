"use client";

import { openConsent } from "@/components/consent/consent-store";

/** Lien « Gérer les cookies » du pied de page : rouvre le bandeau (le même style que les liens légaux). */
export function CookieSettingsButton({ className }: { className: string }) {
  return (
    <button id="cookie-settings" type="button" className={className} onClick={openConsent}>
      Gérer les cookies
    </button>
  );
}

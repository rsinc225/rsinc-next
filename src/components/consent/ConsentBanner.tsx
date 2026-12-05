"use client";

import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import {
  chooseConsent,
  clearAnnouncement,
  getServerSnapshot,
  getSnapshot,
  initConsent,
  isBannerVisible,
  subscribe,
} from "@/components/consent/consent-store";
import { ROUTES } from "@/lib/site";

const BUTTON = "consent-btn flex-1 desk:w-[140px] desk:flex-none";

/**
 * Bandeau de consentement : fixé en bas, sans voile, il réserve sa hauteur en bas du document (variable --consent-h).
 * « Accepter » et « Refuser » sont strictement identiques. Aucun appel à Google avant « Accepter » (voir src/lib/consent.ts).
 * La zone aria-live est toujours montée pour que « Préférence enregistrée. » soit annoncé quand le bandeau disparaît.
 */
export function ConsentBanner() {
  const consent = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const visible = isBannerVisible(consent);
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => initConsent(), []);

  useEffect(() => {
    if (!consent.announcement) return;
    const timer = window.setTimeout(clearAnnouncement, 4000);
    return () => window.clearTimeout(timer);
  }, [consent.announcement]);

  useEffect(() => {
    const root = document.documentElement;
    const banner = bannerRef.current;
    if (!visible || !banner) {
      root.style.removeProperty("--consent-h");
      return;
    }
    const sync = () => root.style.setProperty("--consent-h", `${banner.offsetHeight}px`);
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(banner);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--consent-h");
    };
  }, [visible]);

  return (
    <>
      <p role="status" aria-live="polite" className="sr-only">
        {consent.announcement}
      </p>
      {visible ? (
        <div
          ref={bannerRef}
          role="region"
          aria-label="Cookies et mesure d’audience"
          className="consent fixed inset-x-0 bottom-0 z-40 border-t border-ink bg-paper"
        >
          <div className="wrap flex flex-col gap-4 py-5 desk:flex-row desk:items-center desk:justify-between desk:gap-8 desk:py-4">
            <div className="text-[14px] leading-[1.5] text-ink">
              <p>
                Ce site utilise Google Tag Manager pour mesurer les visites (cookies et identifiants déposés sur votre
                appareil) et, plus tard, pour de la publicité Google. Rien n’est chargé sans votre accord.{" "}
                <Link href={ROUTES.privacy} className="lnk -my-3.5 inline-block py-3.5">
                  Politique de confidentialité
                </Link>
              </p>
              {consent.panelOpen && consent.choice ? (
                <p className="mt-1 font-semibold">Choix actuel : {consent.choice === "accepted" ? "accepté" : "refusé"}</p>
              ) : null}
            </div>
            <div className="flex gap-3 desk:flex-none">
              <button type="button" className={BUTTON} onClick={() => chooseConsent("accepted")}>
                Accepter
              </button>
              <button type="button" className={BUTTON} onClick={() => chooseConsent("refused")}>
                Refuser
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

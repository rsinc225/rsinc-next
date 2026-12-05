import Link from "next/link";
import type { ReactNode } from "react";
import { CookieSettingsButton } from "@/components/consent/CookieSettingsButton";
import { Brand } from "@/components/layout/Brand";
import { FooterQuoteItem } from "@/components/layout/FooterQuoteItem";
import { COMPANY, ROUTES, SITE, whatsappUrl } from "@/lib/site";

const LINK =
  "flex min-h-11 items-center text-[15px] text-ink-soft no-underline [overflow-wrap:anywhere] hover:text-ink hover:underline hover:underline-offset-4";
const LINK_SMALL = LINK.replace("text-[15px]", "text-[13px]");
const ITEM = "text-[14px] leading-[1.8] text-ink-soft";

const SERVICES: readonly { label: string; id: string }[] = [
  { label: "Application Android", id: "x1" },
  { label: "Paiement Mobile Money", id: "x2" },
  { label: "Réseau de revendeurs", id: "x4" },
  { label: "Sites web", id: "x9" },
  { label: "Tâches automatisées", id: "x10" },
];

const LEGAL = [
  `N° Contribuable : ${COMPANY.taxId}`,
  `RCCM : ${COMPANY.rccm}`,
  `${COMPANY.legalForm} · ${COMPANY.taxRegime}`,
  `Capital : ${COMPANY.capital}`,
];

function Column({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="desk:col-span-3">
      {title ? <h4 className="mb-1.5 font-sans text-[14px] font-semibold leading-[1.4] text-ink">{title}</h4> : null}
      {children}
    </div>
  );
}

/** Pied de page : 4 colonnes égales (12 colonnes, 3 chacune), liens légaux, mentions de l'entreprise. */
export function SiteFooter() {
  const whatsapp = whatsappUrl();
  return (
    <footer className="border-t border-line pb-7 pt-14">
      <div className="wrap">
        <div className="grid gap-8 desk:grid-cols-12 desk:gap-x-8">
          <Column>
            <Brand inFooter />
            <p className="mt-3 max-w-[34ch] text-[15px] text-ink-soft">
              Applications, sites et paiement Mobile Money. Depuis Abidjan, pour la Côte d’Ivoire.
            </p>
          </Column>
          <Column title="Services">
            <ul>
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link className={LINK} href={`${ROUTES.services}#${service.id}`}>{service.label}</Link>
                </li>
              ))}
            </ul>
          </Column>
          <Column title="Contact">
            <ul>
              <FooterQuoteItem className={LINK} />
              {whatsapp ? <li><a className={LINK} href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></li> : null}
              <li><a className={LINK} href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li><a className={LINK} href={SITE.facebookUrl} target="_blank" rel="noopener noreferrer">Facebook</a></li>
              <li><a className={LINK} href={SITE.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            </ul>
            <address className={`${ITEM} not-italic`}>
              {COMPANY.district},<br />{COMPANY.city}, {COMPANY.country}
            </address>
          </Column>
          <Column title="Légal">
            <ul>{LEGAL.map((line) => <li key={line} className={ITEM}>{line}</li>)}</ul>
          </Column>
        </div>
        <div className="mt-12 flex flex-col gap-1 border-t border-line pt-5 text-[13px] text-ink-soft desk:flex-row desk:items-center desk:justify-between">
          <p>© 2026 {COMPANY.name} Tous droits réservés.</p>
          <nav aria-label="Pages légales" className="flex flex-wrap gap-x-6">
            <Link className={LINK_SMALL} href={ROUTES.legal}>Mentions légales</Link>
            <Link className={LINK_SMALL} href={ROUTES.privacy}>Confidentialité</Link>
            <Link className={LINK_SMALL} href={ROUTES.terms}>CGU / CGV</Link>
            <CookieSettingsButton className={`${LINK_SMALL} cursor-pointer`} />
            <a className={LINK_SMALL} href={SITE.playStoreUrl}>RSINC+ sur Google Play</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isCurrentPage, ROUTES } from "@/lib/site";

/** « Demander un devis » du pied de page : absent sur la page Contact (c'est la page courante, comme dans la maquette). */
export function FooterQuoteItem({ className }: { className: string }) {
  if (isCurrentPage(usePathname(), ROUTES.contact)) return null;
  return (
    <li>
      <Link className={className} href={ROUTES.contact}>Demander un devis</Link>
    </li>
  );
}

"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { isCurrentPage, ROUTES } from "@/lib/site";

/** Pages sans barre de fermeture : le formulaire de devis est déjà la page. */
export function QuoteBarGate({ children }: { children: ReactNode }) {
  return isCurrentPage(usePathname(), ROUTES.contact) ? null : <>{children}</>;
}

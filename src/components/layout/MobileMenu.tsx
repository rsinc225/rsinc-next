"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { NAV_LINKS, ROUTES, isCurrentPage } from "@/lib/site";

/** Menu mobile : se referme à chaque navigation, au clic sur un lien et avec Échap. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="desk:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="menu-mobile"
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        onClick={() => setOpen((value) => !value)}
        className="grid h-12 w-12 cursor-pointer place-items-center rounded-btn shadow-ring-rule"
      >
        <Icon name={open ? "x" : "menu"} className="h-6 w-6" />
      </button>
      {open ? (
        <nav
          id="menu-mobile"
          aria-label="Navigation principale"
          className="absolute inset-x-0 top-16 border-b border-line bg-paper px-5 pb-6 pt-2"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              aria-current={isCurrentPage(pathname, link.href) ? "page" : undefined}
              className="flex min-h-14 items-center border-b border-line font-display text-[20px] font-bold tracking-[-0.02em] no-underline aria-[current=page]:text-action-text"
            >
              {link.label}
            </Link>
          ))}
          <Button
            href={ROUTES.contact}
            className="mt-5 w-full"
            aria-current={isCurrentPage(pathname, ROUTES.contact) ? "page" : undefined}
          >
            Demander un devis
          </Button>
        </nav>
      ) : null}
    </div>
  );
}

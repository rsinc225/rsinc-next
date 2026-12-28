"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { NAV_LINKS, ROUTES, isCurrentPage } from "@/lib/site";

/** Liens de la barre (bureau) avec le lien actif, et le bouton « Demander un devis ». */
export function DesktopNav() {
  const pathname = usePathname();
  return (
    <>
      <nav aria-label="Navigation principale" className="mr-3 hidden desk:flex">
        {NAV_LINKS.map((link) => {
          const current = isCurrentPage(pathname, link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={current ? "page" : undefined}
              className={cn(
                "relative flex h-12 items-center px-3.5 text-[15px] no-underline hover:text-ink",
                current
                  ? "font-semibold text-ink after:absolute after:inset-x-3.5 after:bottom-[9px] after:h-0.5 after:rounded-sm after:bg-mark after:content-['']"
                  : "font-medium text-ink-soft",
              )}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
      <Button
        href={ROUTES.contact}
        variant="secondary"
        size="sm"
        className="hidden desk:inline-flex"
        aria-current={isCurrentPage(pathname, ROUTES.contact) ? "page" : undefined}
      >
        Demander un devis
      </Button>
    </>
  );
}

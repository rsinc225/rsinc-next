import { Brand } from "@/components/layout/Brand";
import { DesktopNav } from "@/components/layout/DesktopNav";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

/** Barre de navigation collante : marque, liens (bureau), « Demander un devis », thème, menu (mobile). */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper">
      <div className="wrap flex h-16 items-center gap-1 desk:h-[72px] desk:gap-2">
        <div className="mr-auto">
          <Brand homeLabel />
        </div>
        <DesktopNav />
        <ThemeToggle />
        <MobileMenu />
      </div>
    </header>
  );
}

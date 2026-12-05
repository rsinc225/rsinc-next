import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/lib/site";

/** Logo et nom : les deux versions du logo sont chargées, celle du thème courant est affichée (classe .dark). Dans le pied de page, comme la maquette : 44 px de haut et nom en gris atténué. */
export function Brand({ homeLabel = false, inFooter = false }: { homeLabel?: boolean; inFooter?: boolean }) {
  return (
    <Link href={ROUTES.home} className={cn("flex items-center gap-2.5 rounded-lg no-underline", inFooter ? "min-h-11 text-ink-soft" : "min-h-12")}>
      <Image src="/logos/rsinc-light.jpg" alt="" width={36} height={36} className="h-9 w-9 rounded-lg shadow-ring-line dark:hidden" />
      <Image src="/logos/rsinc-dark.jpg" alt="" width={36} height={36} className="hidden h-9 w-9 rounded-lg shadow-ring-line dark:block" />
      <span>
        <b className="block font-display text-[18px] font-extrabold leading-none tracking-[-0.02em]">RSINC</b>
        <small className="mt-[3px] block text-[13px] font-medium leading-none text-ink-soft">Digital</small>
      </span>
      {homeLabel ? <span className="sr-only">, accueil</span> : null}
    </Link>
  );
}

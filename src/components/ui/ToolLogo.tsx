import Image from "next/image";
import { cn } from "@/lib/cn";

/** Un outil technique : son nom et, si on en a un, son logo (noir sur transparent : `invert` l'inverse sur fond sombre). */
export type Tool = { name: string; logo?: { src: string; invert?: boolean } };

type ToolLogoProps = {
  src: string;
  /** Logo noir sur transparent (Prisma, Next.js) : inversé quand le fond est sombre */
  invert?: boolean;
};

/** Logo d'outil, décoratif (le nom est écrit à côté) : niveaux de gris, filtres définis par le thème (--logo-f, --logo-inv). */
export function ToolLogo({ src, invert = false }: ToolLogoProps) {
  return <Image src={src} alt="" width={22} height={22} className={cn("logo-tool", invert && "logo-inv")} />;
}

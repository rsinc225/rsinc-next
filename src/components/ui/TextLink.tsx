import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { isExternal } from "@/lib/site";

type TextLinkProps = {
  href: string;
  children: ReactNode;
  /** Zone de toucher de 48 px (liens isolés) */
  block?: boolean;
  newTab?: boolean;
  className?: string;
};

/** Lien courant : couleur d'action, souligné fin. */
export function TextLink({ href, children, block = false, newTab = false, className }: TextLinkProps) {
  const classes = cn("lnk", block && "lnk-b", className);
  if (isExternal(href) || newTab) {
    return (
      <a href={href} className={classes} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

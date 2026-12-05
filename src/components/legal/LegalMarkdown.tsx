import Link from "next/link";
import type { ComponentProps } from "react";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { rewriteLegalHref } from "@/lib/legal";
import { isExternal } from "@/lib/site";

/** Liens du document : les renvois entre documents de l'application deviennent des liens vers les pages du site. */
function LegalLink({ href = "", children }: ComponentProps<"a">) {
  const target = rewriteLegalHref(href);
  if (isExternal(target)) {
    return (
      <a href={target} rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return <Link href={target}>{children}</Link>;
}

const COMPONENTS: Components = {
  a: LegalLink,
  h1: ({ children }) => (
    <h1 className="display">
      <span>{children}</span>
    </h1>
  ),
  // un tableau large défile dans son cadre (atteignable au clavier) au lieu d'élargir la page ; l'aide ne s'affiche que sur mobile
  table: ({ children }) => (
    <>
      <p className="legal-table-hint">Faites défiler le tableau vers la droite.</p>
      <div className="legal-table" role="region" aria-label="Tableau, défilement horizontal" tabIndex={0}>
        <table>{children}</table>
      </div>
    </>
  ),
};

/**
 * Rend un document légal Markdown (site ou application) au build : tableaux, citations, listes, gras. Le HTML brut n'est pas activé
 * (aucun plugin « raw ») : seul le Markdown est interprété. La mise en forme vient de la feuille src/styles/legal.css.
 */
export function LegalMarkdown({ source }: { source: string }) {
  return (
    <Markdown remarkPlugins={[remarkGfm]} components={COMPONENTS}>
      {source}
    </Markdown>
  );
}

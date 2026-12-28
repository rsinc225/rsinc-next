import { LegalMarkdown } from "@/components/legal/LegalMarkdown";
import type { LegalDocumentSource } from "@/lib/legal";

type LegalPageProps = {
  document: LegalDocumentSource;
  /** Repère au-dessus du titre (documents de l'application : « Application RSINC+ ») */
  eyebrow?: string;
  /** Introduction (Markdown : liens permis), entre l'en-tête (titre, version, date) et le corps du document */
  intro?: string;
};

/**
 * Page légale : en-tête du document (titre, version, date), puis éventuellement un repère et une phrase d'introduction,
 * puis le corps. Les pages du site et celles de l'application partagent cette mise en page et la feuille src/styles/legal.css.
 */
export function LegalPage({ document, eyebrow, intro }: LegalPageProps) {
  return (
    <article className="wrap py-12 desk:py-20">
      <div className="legal">
        {eyebrow ? <p className="legal-eyebrow">{eyebrow}</p> : null}
        <LegalMarkdown source={document.header} />
        {intro ? (
          <div className="legal-intro">
            <LegalMarkdown source={intro} />
          </div>
        ) : null}
        <LegalMarkdown source={document.body} />
      </div>
    </article>
  );
}

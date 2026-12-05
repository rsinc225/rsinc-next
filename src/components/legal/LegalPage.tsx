import { LegalMarkdown } from "@/components/legal/LegalMarkdown";
import { SITE_NOTICE_TITLE } from "@/content/legal-site";
import { readLegalDocument, type LegalKey } from "@/lib/legal";

type LegalPageProps = {
  document: LegalKey;
  /** Phrase d'introduction, au-dessus du document */
  intro: string;
  /** Encadré « Sur ce site » : un paragraphe par élément (absent pour les CGU) */
  notice?: readonly string[];
};

/**
 * Page légale : titre, version et date du document, phrase d'introduction, encadré propre au site (fichier séparé),
 * puis le document de l'application. Les trois pages partagent cette mise en page et la feuille src/styles/legal.css.
 */
export function LegalPage({ document, intro, notice }: LegalPageProps) {
  const { header, body } = readLegalDocument(document);
  return (
    <article className="wrap py-12 desk:py-20">
      <div className="legal">
        <LegalMarkdown source={header} />
        <p className="legal-intro">{intro}</p>
        {notice ? (
          <aside className="legal-notice" aria-labelledby="legal-notice-title">
            <h2 id="legal-notice-title">{SITE_NOTICE_TITLE}</h2>
            {notice.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </aside>
        ) : null}
        <LegalMarkdown source={body} />
      </div>
    </article>
  );
}

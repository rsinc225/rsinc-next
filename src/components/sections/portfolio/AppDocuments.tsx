import { TextLink } from "@/components/ui/TextLink";
import { ROUTES } from "@/lib/site";

const DOCUMENTS: readonly { label: string; href: string }[] = [
  { label: "Confidentialité", href: ROUTES.appPrivacy },
  { label: "CGU", href: ROUTES.appTerms },
  { label: "Mentions légales", href: ROUTES.appLegal },
];

/** Les trois documents de l'application, publiés à part de ceux du site. */
export function AppDocuments() {
  return (
    <div className="mt-8 border-t border-line pt-6">
      <p id="h-app-docs" className="meta">Documents de l’application :</p>
      <ul aria-labelledby="h-app-docs" className="mt-2 flex flex-wrap gap-x-6">
        {DOCUMENTS.map((document) => (
          <li key={document.href}>
            <TextLink href={document.href} block>{document.label}</TextLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

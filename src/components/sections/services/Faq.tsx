import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { FAQ } from "@/content/faq";
import { ROUTES } from "@/lib/site";

/** Questions fréquentes (ancre #questions) : réponses repliables, présentes dans le HTML. */
export function Faq() {
  return (
    <Section id="questions" labelledBy="h-faq" className="border-t border-line" wrapClassName="g12 grid gap-y-6">
      <div className="desk:col-span-4">
        <h2 id="h-faq" className="h-sec">Questions fréquentes</h2>
        <p className="mt-3">
          <TextLink href={ROUTES.contact} block>Demander un devis à RSINC</TextLink>
        </p>
      </div>
      <div className="desk:col-span-7 desk:col-start-6">
        {FAQ.map((item) => (
          <details key={item.question} className="border-b border-line">
            <summary className="cursor-pointer py-4 font-semibold">{item.question}</summary>
            <p className="max-w-[60ch] pb-5 text-ink-soft">{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

import { ReceiptList } from "@/components/ui/ReceiptList";
import { Section } from "@/components/ui/Section";
import { ToolLogo, type Tool } from "@/components/ui/ToolLogo";
import { COMPANY } from "@/lib/site";

const TOOLS: readonly Tool[] = [
  { name: "Flutter", logo: { src: "/logos/flutter.svg" } },
  { name: "Node.js", logo: { src: "/logos/node.png" } },
  { name: "Prisma", logo: { src: "/logos/prisma.png", invert: true } },
  { name: "PostgreSQL", logo: { src: "/logos/postgresql.svg" } },
  { name: "Docker", logo: { src: "/logos/docker.svg" } },
  { name: "Next.js", logo: { src: "/logos/next.png", invert: true } },
  { name: "React", logo: { src: "/logos/react.png" } },
];

/** Les outils (logos décoratifs : le nom est écrit à côté) et le cadre légal en lignes de reçu. */
export function ToolsAndLegal() {
  return (
    <Section ariaLabel="Outils et cadre légal" wrapClassName="tools-legal grid gap-14 desk:grid-cols-12">
      <div className="desk:col-span-6">
        <h2 id="h-tools" className="h-sec">Les outils que j’utilise</h2>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-1.5">
          {TOOLS.map((tool) => (
            <li key={tool.name} className="flex min-h-9 items-center gap-2 text-[15px] font-medium text-ink-soft">
              {tool.logo ? <ToolLogo src={tool.logo.src} invert={tool.logo.invert} /> : null}
              {tool.name}
            </li>
          ))}
        </ul>
      </div>
      <div className="desk:col-span-5 desk:col-start-8">
        <h2 className="h-sec">Cadre légal</h2>
        <ReceiptList
          className="mt-6"
          items={[
            { label: "Raison sociale", value: COMPANY.name },
            { label: "Forme juridique", value: COMPANY.legalForm },
            { label: "RCCM", value: COMPANY.rccm },
            { label: "N° Contribuable", value: COMPANY.taxId },
            { label: "Régime fiscal", value: COMPANY.taxRegime },
            { label: "Capital", value: COMPANY.capital },
          ]}
        />
      </div>
    </Section>
  );
}

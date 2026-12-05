import { TOOLS } from "@/content/rsinc-plus";
import { ToolLogo } from "@/components/ui/ToolLogo";

/** Les outils derrière RSINC+ : logos en niveaux de gris sur le fond sombre (Prisma, noir sur transparent, est inversé par le thème). */
export function ToolsRow() {
  return (
    <div className="mt-[72px] border-t border-line pt-6">
      <p id="h-tools" className="meta">Les outils derrière RSINC+</p>
      <ul aria-labelledby="h-tools" className="mt-3 flex flex-wrap gap-x-6 gap-y-1.5">
        {TOOLS.map((tool) => (
          <li key={tool.name} className="flex min-h-9 items-center gap-2 text-[15px] font-medium text-ink-soft">
            {tool.logo ? <ToolLogo src={tool.logo.src} invert={tool.logo.invert} /> : null}
            {tool.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

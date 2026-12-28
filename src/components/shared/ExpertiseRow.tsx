import Link from "next/link";
import { Fragment } from "react";
import { RegistryRow } from "@/components/ui/RegistryRow";
import type { Expertise } from "@/content/expertise";

type ExpertiseRowProps = {
  item: Expertise;
  /** Services : la ligne porte son ancre (#x1 à #x10), visée par le pied de page et l'accueil */
  anchor?: boolean;
};

/** Une ligne du registre, lue dans src/content/expertise.ts : la même liste sert l'accueil et Services. */
export function ExpertiseRow({ item, anchor = false }: ExpertiseRowProps) {
  const proof = item.proof.map((part, index) =>
    typeof part === "string" ? (
      <Fragment key={index}>{part}</Fragment>
    ) : (
      <Link key={index} href={part.href}>
        {part.text}
      </Link>
    ),
  );
  return <RegistryRow id={anchor ? item.id : undefined} title={item.title} proof={proof} forYou={item.forYou} />;
}

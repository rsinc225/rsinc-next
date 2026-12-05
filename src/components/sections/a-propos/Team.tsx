import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/cn";

type Person = {
  name: string;
  role: string;
  text: string;
  photo: { src: string; width: number; height: number; mirrored?: boolean };
  /** colonnes en bureau : le fondateur à gauche, Laetitia à droite */
  placement: string;
};

const PEOPLE: readonly Person[] = [
  {
    name: "N’douba Assemien Martial",
    role: "Fondateur et développeur",
    text: "Conception, développement et mise en ligne : votre interlocuteur technique, du premier échange à la mise en service.",
    // ceo.jpg est un selfie en miroir (logo et affiche à l'envers) : retourné ici ; fournir une photo non inversée
    photo: { src: "/team/ceo.jpg", width: 512, height: 512, mirrored: true },
    placement: "desk:col-span-5 desk:col-start-1",
  },
  {
    name: "Laetitia",
    role: "Assistante boutique",
    text: "Votre interlocutrice en boutique : accueil, Canal+, imprimerie et suivi de vos demandes.",
    photo: { src: "/team/laetitia.jpg", width: 576, height: 1024 },
    placement: "desk:col-span-5 desk:col-start-7",
  },
];

/** L'équipe : deux personnes, photos au même gabarit (4:5, cadrage haut). */
export function Team() {
  return (
    <Section labelledBy="h-team" pad="bottom">
      <h2 id="h-team" className="h-sec">L’équipe</h2>
      <div className="mt-10 grid gap-12 desk:grid-cols-12 desk:gap-x-8">
        {PEOPLE.map((person) => (
          <article key={person.name} className={cn("grid content-start gap-5", person.placement)}>
            <Image
              src={person.photo.src}
              alt={person.name}
              width={person.photo.width}
              height={person.photo.height}
              className={cn(
                "block aspect-[4/5] h-auto w-full max-w-[360px] rounded-photo bg-soft object-cover object-[50%_25%]",
                person.photo.mirrored && "-scale-x-100",
              )}
            />
            <div>
              <h3 className="font-display text-[26px] font-extrabold leading-[1.15] tracking-[-0.02em]">{person.name}</h3>
              <p className="mt-1 font-semibold text-ink-soft">{person.role}</p>
              <p className="mt-3 max-w-[44ch] text-ink-soft">{person.text}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

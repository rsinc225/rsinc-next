import { ProfilePhoto, type PORTRAITS } from "@/components/shared/ProfilePhoto";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/cn";

type Person = {
  name: string;
  role: string;
  text: string;
  photo: { person: keyof typeof PORTRAITS; alt: string };
  /** colonnes en bureau : le fondateur à gauche, Laetitia à droite */
  placement: string;
};

const PEOPLE: readonly Person[] = [
  {
    name: "N’douba Assemien Martial",
    role: "Fondateur et développeur",
    text: "Conception, développement et mise en ligne : votre interlocuteur technique, du premier échange à la mise en service.",
    photo: { person: "martial", alt: "N’douba Assemien Martial à la boutique" },
    placement: "desk:col-span-6 desk:col-start-1",
  },
  {
    name: "Laetitia",
    role: "Assistante boutique",
    text: "Votre interlocutrice en boutique : accueil, Canal+, imprimerie et suivi de vos demandes.",
    photo: { person: "laetitia", alt: "Laetitia, souriante, à la boutique" },
    placement: "desk:col-span-6 desk:col-start-7",
  },
];

/** L'équipe : deux personnes, photos de profil rondes au même gabarit. */
export function Team() {
  return (
    <Section labelledBy="h-team" pad="bottom">
      <h2 id="h-team" className="h-sec">L’équipe</h2>
      <div className="team-grid mt-10 grid gap-12 desk:grid-cols-12 desk:gap-x-8">
        {PEOPLE.map((person) => (
          <article key={person.name} className={cn("grid content-start justify-items-center gap-5 text-center sm:justify-items-start sm:text-left wide:grid-cols-[auto_minmax(0,1fr)] wide:items-center wide:gap-8", person.placement)}>
            <ProfilePhoto person={person.photo.person} alt={person.photo.alt} />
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

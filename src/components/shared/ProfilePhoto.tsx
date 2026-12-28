import Image from "next/image";

/** Une entrée par personne : zoom et point fixe pour centrer le visage dans le rond. */
export const PORTRAITS = {
  martial: { src: "/team/ceo.jpg", zoom: 1.2, origin: "50% 0%" },
  laetitia: { src: "/team/laetitia.jpg", zoom: 1.35, origin: "55% 0%" },
} as const;

type ProfilePhotoProps = { person: keyof typeof PORTRAITS; alt: string };

/** Photo de profil ronde, même gabarit partout : 180 px sur téléphone, 248 px au-delà. */
export function ProfilePhoto({ person, alt }: ProfilePhotoProps) {
  const { src, zoom, origin } = PORTRAITS[person];
  return (
    <span className="block h-[180px] w-[180px] flex-none overflow-hidden rounded-full bg-soft shadow-ring-rule ring-1 ring-rule sm:h-[248px] sm:w-[248px]">
      <Image
        src={src}
        alt={alt}
        width={560}
        height={560}
        sizes="(min-width: 640px) 340px, 240px"
        className="h-full w-full object-cover"
        style={{ transform: `scale(${zoom})`, transformOrigin: origin }}
      />
    </span>
  );
}

import Image from "next/image";
import { SCREENS, SCREEN_IMAGE, screenSrc, type ScreenId } from "@/lib/screens";

type PhoneFrameProps = {
  /** Écran déclaré dans src/lib/screens.ts */
  screen: ScreenId;
  /** Ajoute sous le téléphone la légende de l'écran (intitulé en gras puis texte), écrite dans src/lib/screens.ts */
  withCaption?: boolean;
  /** Capture dans le premier écran visible : chargement immédiat */
  priority?: boolean;
  className?: string;
};

/** Cadre de téléphone au format 9:19,5 autour de la capture de l'application. Seul objet du site qui porte une ombre profonde. */
export function PhoneFrame({ screen, withCaption = false, priority = false, className }: PhoneFrameProps) {
  const slot = SCREENS[screen];
  const size = slot.image ?? SCREEN_IMAGE;

  return (
    <figure className={className ? `device ${className}` : "device"}>
      <div className="bezel">
        <div className="scr">
          <Image
            src={screenSrc(slot)}
            alt={slot.alt}
            width={size.width}
            height={size.height}
            priority={priority}
            loading={priority ? undefined : "lazy"}
          />
        </div>
      </div>
      {withCaption ? (
        <figcaption>
          <b>{slot.caption.title}</b>
          {slot.caption.text}
        </figcaption>
      ) : null}
    </figure>
  );
}

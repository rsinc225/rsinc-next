import { Icon } from "@/components/ui/Icon";
import { openQuoteChannel, type QuoteChannel } from "@/lib/quote-request";

export type QuoteNote =
  | { kind: "ready"; channel: QuoteChannel; url: string }
  | { kind: "unavailable" };

const NOTE = "mt-6 flex items-start gap-3 rounded-btn px-[18px] py-4 text-[15px] leading-[1.55] text-ink";

/**
 * Retour sous le formulaire, dans une zone annoncée par les lecteurs d'écran (aria-live).
 * Aucune note « envoyée » ni « ouvert » : le site ne sait pas si le message part, il dit seulement qu'il est prêt.
 */
export function FormNotes({ note }: { note: QuoteNote | null }) {
  return <div aria-live="polite">{note ? <Note note={note} /> : null}</div>;
}

function Note({ note }: { note: QuoteNote }) {
  if (note.kind === "unavailable") {
    return (
      <p className={`${NOTE} bg-alert-bg`}>
        <Icon name="alert" className="mt-px h-[22px] w-[22px] text-alert" />
        <span>
          <b className="block">WhatsApp n’est pas disponible pour le moment.</b>
          Envoyez votre demande par e-mail.
        </span>
      </p>
    );
  }
  const whatsapp = note.channel === "whatsapp";
  return (
    <p className={`${NOTE} bg-tint`}>
      <Icon name="check" className="mt-px h-[22px] w-[22px] text-action-text" />
      <span>
        <b className="block">Votre message est prêt.</b>
        {whatsapp
          ? "WhatsApp s’ouvre avec votre demande : appuyez sur Envoyer pour me la transmettre. "
          : "Votre messagerie s’ouvre avec votre demande : envoyez-la pour me la transmettre. "}
        <button type="button" className="lnk cursor-pointer text-left" onClick={() => openQuoteChannel(note.channel, note.url)}>
          {whatsapp ? "Il ne s’est pas ouvert ? Ouvrir WhatsApp" : "Il ne s’est pas ouvert ? Ouvrir la messagerie"}
        </button>
      </span>
    </p>
  );
}

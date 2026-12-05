"use client";

import { useRef, useState, type FormEvent } from "react";
import { FormNotes, type QuoteNote } from "@/components/sections/contact/FormNotes";
import { QuoteFields } from "@/components/sections/contact/QuoteFields";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { submitQuoteRequest, type QuoteChannel, type QuoteFieldErrors, type QuoteInput } from "@/lib/quote-request";
import { ROUTES, hasWhatsApp } from "@/lib/site";

const EMPTY: QuoteInput = { name: "", email: "", projectType: "", message: "" };

/**
 * Formulaire « Demander un devis ». États : vide, erreur de saisie, prêt (message ouvert dans WhatsApp ou l'e-mail).
 * Tout passe par submitQuoteRequest (src/lib/quote-request.ts) : aucun envoi à un service tiers, aucune confirmation « envoyée ».
 */
export function QuoteForm() {
  const [values, setValues] = useState<QuoteInput>(EMPTY);
  const [errors, setErrors] = useState<QuoteFieldErrors>({});
  const [note, setNote] = useState<QuoteNote | null>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  // Action principale : WhatsApp. Sans numéro configuré, le bouton WhatsApp n'existe pas : l'e-mail devient l'action principale.
  const whatsapp = hasWhatsApp();
  const primary: QuoteChannel = whatsapp ? "whatsapp" : "email";

  function change(field: keyof QuoteInput, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors(({ [field]: _cleared, ...rest }) => rest);
    setNote(null);
  }

  function send(channel: QuoteChannel) {
    const outcome = submitQuoteRequest(values, channel);
    if (outcome.status === "invalid") {
      setErrors(outcome.errors);
      setNote(null);
      // focus sur la première erreur, dans l'ordre d'affichage
      (outcome.errors.email ? emailRef : messageRef).current?.focus();
      return;
    }
    setErrors({});
    setNote(outcome.status === "ready" ? { kind: "ready", channel: outcome.channel, url: outcome.url } : { kind: "unavailable" });
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    send(primary);
  }

  return (
    <div className="desk:col-span-7">
      {/* method="post" : seconde barrière contre un envoi natif avant hydratation (jamais de saisie dans l'URL) ; aucun champ n'a de `name` */}
      <form noValidate method="post" aria-labelledby="h-form" onSubmit={onSubmit}>
        <h2 id="h-form" className="sr-only">
          Votre demande
        </h2>
        <QuoteFields values={values} errors={errors} onChange={change} emailRef={emailRef} messageRef={messageRef} />
        <p className="mt-[22px] text-[14px] text-ink-soft">
          Vos informations servent uniquement à répondre à votre demande.{" "}
          <TextLink href={ROUTES.privacy}>Confidentialité</TextLink>
        </p>
        <FormNotes note={note} />
        <div className="mt-6 flex flex-col items-stretch gap-1 desk:flex-row desk:items-center desk:gap-6">
          <Button type="submit" className="w-full desk:w-auto">
            {whatsapp ? "Envoyer ma demande" : "Envoyer ma demande par e-mail"}
          </Button>
          {whatsapp ? (
            <button type="button" className="lnk lnk-b cursor-pointer self-start text-left desk:self-auto" onClick={() => send("email")}>
              Ou l’envoyer par e-mail
            </button>
          ) : null}
        </div>
      </form>
    </div>
  );
}

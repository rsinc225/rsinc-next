import type { ChangeEvent, RefObject } from "react";
import { CONTROL_CLASSES, Field } from "@/components/sections/contact/Field";
import { PROJECT_TYPES, type QuoteFieldErrors, type QuoteInput } from "@/lib/quote-request";

type QuoteFieldsProps = {
  values: QuoteInput;
  errors: QuoteFieldErrors;
  onChange: (field: keyof QuoteInput, value: string) => void;
  emailRef: RefObject<HTMLInputElement>;
  messageRef: RefObject<HTMLTextAreaElement>;
};

/**
 * Les 4 champs de la maquette. Volontairement SANS attribut `name` : si le visiteur envoie le formulaire avant le chargement du JavaScript,
 * l'envoi natif du navigateur ne transmet aucun champ (rien du texte saisi dans l'URL de la page, donc rien chez Google).
 * Nom et projet sont facultatifs ; e-mail et message sont validés par submitQuoteRequest.
 */
export function QuoteFields({ values, errors, onChange, emailRef, messageRef }: QuoteFieldsProps) {
  const on =
    (field: keyof QuoteInput) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      onChange(field, event.target.value);

  return (
    <>
      <Field id="f-name" label="Votre nom">
        <input
          id="f-name"
          type="text"
          autoComplete="name"
          placeholder="Ex. : Awa Koné"
          value={values.name}
          onChange={on("name")}
          className={CONTROL_CLASSES}
        />
      </Field>
      <Field id="f-mail" label="Votre e-mail" error={errors.email}>
        <input
          ref={emailRef}
          id="f-mail"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="nom@exemple.com"
          value={values.email}
          onChange={on("email")}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "f-mail-err" : undefined}
          className={CONTROL_CLASSES}
        />
      </Field>
      <Field id="f-type" label="Votre projet">
        <select id="f-type" value={values.projectType} onChange={on("projectType")} className={CONTROL_CLASSES}>
          <option value="" disabled>
            Choisir
          </option>
          {PROJECT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </Field>
      <Field id="f-msg" label="Votre message" error={errors.message}>
        <textarea
          ref={messageRef}
          id="f-msg"
          placeholder="Ce que vous vendez, à qui, ce que vous attendez du projet…"
          value={values.message}
          onChange={on("message")}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "f-msg-err" : undefined}
          className={`${CONTROL_CLASSES} min-h-[148px] resize-y py-3.5`}
        />
      </Field>
    </>
  );
}

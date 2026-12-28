import { VIDEO } from "@/content/video";
import { cn } from "@/lib/cn";

/** Vidéo de présentation de RSINC+ (format vertical) : jamais de lecture automatique, rien n'est chargé avant « lire ». */
export function PromoVideo({ className }: { className?: string }) {
  return (
    <div className={cn("promo grid gap-8 border-t border-line pt-10 desk:grid-cols-12 desk:items-center desk:gap-x-8", className)}>
      <div className="desk:col-span-6">
        <h3 className="text-[clamp(24px,1.6vw+12px,30px)] font-extrabold leading-[1.15] tracking-[-0.025em]">RSINC+ en vidéo</h3>
        <p className="mt-2 max-w-[60ch] text-ink-soft">
          Réabonnements Canal+ et CanalBox, livre de caisse, compte partenaire : la présentation en 41 secondes, avec le son.
        </p>
        <p className="mt-4">
          <a href={VIDEO.src} className="underline underline-offset-4">Ouvrir la vidéo seule (MP4, 2,7 Mo)</a>
        </p>
        <details className="mt-4 max-w-[60ch]">
          <summary className="cursor-pointer py-2 font-semibold">Lire la transcription</summary>
          <p className="mt-2 text-[16px] text-ink-soft">{VIDEO.transcript}</p>
        </details>
      </div>
      <video
        controls
        playsInline
        preload="none"
        poster={VIDEO.poster}
        width={720}
        height={1280}
        aria-label="Vidéo de présentation de RSINC+"
        className="mx-auto aspect-[9/16] h-auto w-full max-w-[320px] rounded-photo bg-soft desk:col-span-5 desk:col-start-8"
      >
        <source src={VIDEO.src} type="video/mp4" />
        <a href={VIDEO.src}>Télécharger la vidéo de présentation de RSINC+</a>
      </video>
    </div>
  );
}

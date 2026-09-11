import PhoneMockupCta from "./PhoneMockupCta";

export default function PhoneMockup() {
  return (
    <div className="relative w-[280px] sm:w-[300px] md:w-[320px]">
      {/* Phone frame */}
      <div className="relative aspect-[9/19] bg-[#0F172A] rounded-[2.5rem] p-3 shadow-2xl">
        {/* Notch */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-5 bg-[#0F172A] rounded-full z-10" />

        {/* Screen */}
        <div className="relative w-full h-full bg-white dark:bg-dark-background rounded-[2rem] overflow-hidden">
          {/* Status bar */}
          <div className="flex justify-between items-center px-6 pt-3 pb-1 text-[10px] font-semibold text-light-text dark:text-white">
            <span>9:41</span>
            <span className="flex gap-1 items-center" aria-hidden="true">
              <span className="w-3 h-1.5 bg-light-text dark:bg-white rounded-sm" />
              <span className="w-1 h-1 bg-light-text dark:bg-white rounded-full" />
            </span>
          </div>

          {/* App content */}
          <div className="px-5 pt-3 pb-4 h-[calc(100%-2rem)] overflow-hidden">
            {/* Site header — adresse du site client */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center text-white text-[10px] font-bold shrink-0">
                  BA
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold text-light-text dark:text-white truncate">
                    Boutique Adjamé
                  </p>
                  <p className="text-[8px] text-light-textSecondary dark:text-dark-textSecondary truncate">
                    boutique-adjame.ci
                  </p>
                </div>
              </div>
              <span className="px-1.5 py-0.5 rounded-full bg-success/10 text-success text-[8px] font-semibold">
                En ligne
              </span>
            </div>

            {/* KPI row — 3 stats du site */}
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              <div className="p-2 bg-light-surface dark:bg-dark-surface rounded-lg">
                <p className="text-[7px] text-light-textSecondary dark:text-dark-textSecondary uppercase tracking-wide">
                  Visites
                </p>
                <p className="text-[12px] font-bold text-light-text dark:text-white leading-tight">
                  247
                </p>
                <p className="text-[7px] text-success font-semibold">+12%</p>
              </div>
              <div className="p-2 bg-light-surface dark:bg-dark-surface rounded-lg">
                <p className="text-[7px] text-light-textSecondary dark:text-dark-textSecondary uppercase tracking-wide">
                  Ventes
                </p>
                <p className="text-[12px] font-bold text-light-text dark:text-white leading-tight">
                  18
                </p>
                <p className="text-[7px] text-success font-semibold">+4</p>
              </div>
              <div className="p-2 bg-light-surface dark:bg-dark-surface rounded-lg">
                <p className="text-[7px] text-light-textSecondary dark:text-dark-textSecondary uppercase tracking-wide">
                  Panier
                </p>
                <p className="text-[12px] font-bold text-light-text dark:text-white leading-tight">
                  14 200
                </p>
                <p className="text-[7px] text-warning font-semibold">FCFA</p>
              </div>
            </div>

            {/* Mini bar chart — 7 derniers jours, CSS pur */}
            <div className="mt-3 p-2.5 bg-light-surface dark:bg-dark-surface rounded-xl">
              <div className="flex items-center justify-between mb-1.5">
                <p className="text-[9px] font-semibold text-light-text dark:text-white">
                  Ventes — 7j
                </p>
                <p className="text-[8px] text-light-textSecondary dark:text-dark-textSecondary">
                  92 400 F
                </p>
              </div>
              <div className="flex items-end justify-between gap-1 h-10">
                {[35, 55, 40, 70, 50, 85, 65].map((h, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-sm ${
                      i === 5
                        ? "bg-primary"
                        : "bg-primary/25 dark:bg-primary/30"
                    }`}
                    style={{ height: `${h}%` }}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <div className="flex justify-between mt-1">
                {["L", "M", "M", "J", "V", "S", "D"].map((d, i) => (
                  <span
                    key={i}
                    className="flex-1 text-center text-[7px] text-light-textSecondary dark:text-dark-textSecondary"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>

            {/* Commandes récentes */}
            <p className="text-[9px] font-semibold text-light-text dark:text-white mt-3 mb-1.5">
              Commandes récentes
            </p>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between p-2 bg-light-surface dark:bg-dark-surface rounded-lg">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-6 h-6 rounded-full bg-info/15 text-info text-[9px] font-bold flex items-center justify-center shrink-0">
                    AK
                  </div>
                  <div className="min-w-0">
                    <p className="text-[9px] font-semibold text-light-text dark:text-white truncate">
                      A. Konan
                    </p>
                    <p className="text-[7px] text-light-textSecondary dark:text-dark-textSecondary">
                      Il y a 5 min
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-[9px] font-bold text-light-text dark:text-white">
                    12 500
                  </span>
                  <span className="px-1 py-0.5 rounded-full bg-success/10 text-success text-[7px] font-semibold">
                    Payée
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between p-2 bg-light-surface dark:bg-dark-surface rounded-lg">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-6 h-6 rounded-full bg-warning/15 text-warning text-[9px] font-bold flex items-center justify-center shrink-0">
                    MD
                  </div>
                  <div className="min-w-0">
                    <p className="text-[9px] font-semibold text-light-text dark:text-white truncate">
                      M. Diallo
                    </p>
                    <p className="text-[7px] text-light-textSecondary dark:text-dark-textSecondary">
                      12:42
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-[9px] font-bold text-light-text dark:text-white">
                    8 200
                  </span>
                  <span className="px-1 py-0.5 rounded-full bg-warning/10 text-warning text-[7px] font-semibold">
                    Attente
                  </span>
                </div>
              </div>
            </div>

            {/* Preuve des 2 autres piliers — ligne compacte */}
            <div className="mt-3 p-2 bg-secondary/10 dark:bg-secondary/15 rounded-lg flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shrink-0" aria-hidden="true" />
              <p className="text-[8px] text-light-text dark:text-white leading-tight">
                <span className="font-semibold">Auto WhatsApp</span>
                <span className="text-light-textSecondary dark:text-dark-textSecondary">
                  {" "}→ +12 500 F Orange Money envoyé
                </span>
              </p>
            </div>

            {/* CTA final — ancre la lecture "outil utilisable" */}
            <PhoneMockupCta />

            {/* Bottom fade — suggère plus de contenu (sous le CTA) */}
            <div
              className="pointer-events-none absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-white dark:from-dark-background to-transparent"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Floor shadow */}
      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-primary/20 blur-2xl rounded-full" aria-hidden="true" />
    </div>
  );
}

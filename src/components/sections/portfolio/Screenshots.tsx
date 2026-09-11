"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Screenshot } from "./types";

type ScreenshotsProps = {
  screenshots: Screenshot[];
  shotAnim: (idx: number) => object;
};

export default function Screenshots({ screenshots, shotAnim }: ScreenshotsProps) {
  return (
    <div className="relative">
      <div className="flex gap-4 sm:gap-5 justify-center lg:justify-start flex-wrap lg:flex-nowrap">
        {screenshots.map((shot, idx) => (
          <motion.div
            key={shot.label}
            {...shotAnim(idx)}
            className="flex-none w-[140px] sm:w-[150px] lg:w-[155px] group/shot"
          >
            {/* Mockup smartphone Samsung-like (Galaxy S24) */}
            <div
              className="relative aspect-[9/19] rounded-[2rem] bg-gradient-to-b from-slate-900 to-black p-1.5 border border-slate-800/60 shadow-xl transition-transform duration-300 group-hover/shot:-translate-y-2"
              aria-hidden="false"
            >
              {/* Bouton power (gauche vu de face = côté droit du téléphone) */}
              <span className="hidden sm:block absolute -right-[2px] top-[28%] w-[2px] h-8 rounded-r-sm bg-slate-700" />
              {/* Boutons volume (côté gauche) */}
              <span className="hidden sm:block absolute -left-[2px] top-[22%] w-[2px] h-5 rounded-l-sm bg-slate-700" />
              <span className="hidden sm:block absolute -left-[2px] top-[30%] w-[2px] h-8 rounded-l-sm bg-slate-700" />

              {/* Cadre écran intérieur */}
              <div className="relative w-full h-full rounded-[1.7rem] bg-black overflow-hidden">
                {/* Punch-hole caméra centré en haut */}
                <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-black ring-1 ring-slate-700 z-10">
                  <div className="absolute inset-[2px] rounded-full bg-slate-900" />
                </div>

                {/* Screenshot */}
                <div className="absolute inset-0 overflow-hidden">
                  <Image
                    src={shot.src}
                    alt={shot.label}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 140px, (max-width: 1024px) 150px, 155px"
                  />
                </div>

                {/* Overlay hover */}
                <div className="absolute inset-0 bg-black/0 group-hover/shot:bg-black/10 transition-colors" />
              </div>
            </div>

            <p className="mt-4 text-center text-sm font-medium text-light-textSecondary dark:text-dark-textSecondary">
              {shot.label}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

import type { CSSProperties, ReactNode } from "react";

/* Jeu d'icônes de la maquette (trait 2, 24 px). Une seule définition : pas de sprite, pas de dépendance. */
const PATHS = {
  moon: <><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
  x: <><path d="M6 6l12 12M18 6L6 18"/></>,
  wa: <><path d="M4 20.5l1.3-3.9A8.5 8.5 0 1 1 8.1 19.3z"/></>,
  down: <><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></>,
  arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
  back: <><path d="M15 6l-6 6 6 6"/></>,
  home: <><path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></>,
  book: <><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19a2 2 0 0 1 2-2h13"/></>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
  bell: <><path d="M6 9a6 6 0 1 1 12 0c0 6 2 7 2 7H4s2-1 2-7zM10 20a2 2 0 0 0 4 0"/></>,
  plus: <><path d="M12 5v14M5 12h14"/></>,
  bolt: <><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></>,
  tv: <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 3l4 4 4-4"/></>,
  wallet: <><path d="M3 7a2 2 0 0 1 2-2h13v4M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2zM16 14.5h.01"/></>,
  lock: <><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></>,
  eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></>,
  gift: <><path d="M3 9h18v4H3zM5 13v8h14v-8M12 9v12M12 9C9 9 8 6.5 9.5 5.5S12 6 12 9zM12 9c3 0 4-2.5 2.5-3.5S12 6 12 9z"/></>,
  hist: <><path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2"/></>,
  edit: <><path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4"/></>,
  card: <><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M12 15h4"/></>,
  vshield: <><path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5"/></>,
  cc: <><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/></>,
  chev: <><path d="M9 6l6 6-6 6"/></>,
  receipt: <><path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/></>,
  search: <><circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/></>,
  help: <><path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H4zM17 14h3v5h-3z"/></>,
  refresh: <><path d="M20 11a8 8 0 0 0-14-4M4 4v4h4M4 13a8 8 0 0 0 14 4M20 20v-4h-4"/></>,
  tune: <><path d="M4 7h10M18 7h2M4 17h2M10 17h10M14 5v4M6 15v4"/></>,
  star: <><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></>,
  group: <><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/></>,
  share: <><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></>,
  badge: <><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6 16a3 3 0 0 1 6 0M14 10h4M14 14h3"/></>,
  chat: <><path d="M4 5h16v11H9l-5 4z"/></>,
  bulb: <><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></>,
  wrench: <><path d="M14.5 6.5a4 4 0 0 0 5 5l-9.5 9.5-3-3 9.5-9.5a4 4 0 0 0-2-2z"/></>,
  check: <><path d="M5 12l5 5 9-10"/></>,
  alert: <><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5h.01"/></>,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof PATHS;

type IconProps = {
  name: IconName;
  className?: string;
  style?: CSSProperties;
};

/** Icône décorative (aria-hidden). Taille : 1,25 em par défaut, surchargeable par className ou style. */
export function Icon({ name, className, style }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className ? `i ${className}` : "i"}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  );
}

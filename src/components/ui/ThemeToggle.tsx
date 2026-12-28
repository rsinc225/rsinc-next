"use client";

import { useTheme } from "next-themes";
import { Icon } from "@/components/ui/Icon";

/** Bascule clair / sombre. Le thème suit le système tant que l'on n'a pas cliqué ; les icônes suivent la classe .dark (aucun saut au chargement). */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="grid h-12 w-12 cursor-pointer place-items-center rounded-btn text-ink hover:bg-soft"
      aria-label="Changer de thème (clair ou sombre)"
    >
      <Icon name="moon" className="h-[22px] w-[22px] dark:hidden" />
      <Icon name="sun" className="hidden h-[22px] w-[22px] dark:block" />
    </button>
  );
}

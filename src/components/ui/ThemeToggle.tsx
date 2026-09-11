"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-10 h-10 rounded-full bg-light-surfaceElevated/50 dark:bg-dark-surfaceElevated/50 border border-light-border dark:border-dark-border opacity-50" />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative p-2.5 rounded-full bg-light-surfaceElevated dark:bg-dark-surfaceElevated border border-light-border dark:border-dark-border text-light-text dark:text-dark-text hover:text-primary dark:hover:text-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group overflow-hidden"
      aria-label="Toggle theme"
    >
      <div className="relative w-5 h-5">
        {/* Soleil (Mode Light) */}
        <motion.div
          initial={false}
          animate={{
            y: isDark ? 20 : 0,
            opacity: isDark ? 0 : 1,
            scale: isDark ? 0.5 : 1,
          }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="absolute inset-0 flex items-center justify-center origin-center"
        >
          <Sun size={20} className="stroke-[2px]" />
        </motion.div>
        
        {/* Lune (Mode Dark) */}
        <motion.div
          initial={false}
          animate={{
            y: isDark ? 0 : -20,
            opacity: isDark ? 1 : 0,
            scale: isDark ? 1 : 0.5,
            rotate: isDark ? 0 : -90,
          }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="absolute inset-0 flex items-center justify-center origin-center"
        >
          <Moon size={20} className="stroke-[2px]" />
        </motion.div>
      </div>
    </button>
  );
}

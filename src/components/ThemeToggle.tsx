"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";

function getServerSnapshot() {
  return "dark";
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribe,
    () => {
      if (typeof window === "undefined") return "dark";
      return (localStorage.getItem("barberjuan-theme") as "light" | "dark") || "dark";
    },
    getServerSnapshot
  );

  const [, setTick] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    localStorage.setItem("barberjuan-theme", newTheme);
    setTick((t) => t + 1);
    window.dispatchEvent(new Event("storage"));
  };

  return (
    <motion.button
      onClick={toggleTheme}
      className="p-2 rounded-full bg-white/10 dark:bg-black/20 hover:bg-white/20 transition-colors"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label="Toggle theme"
    >
      <motion.div
        initial={false}
        animate={{ rotate: theme === "dark" ? 180 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {theme === "dark" ? (
          <Moon className="w-5 h-5 text-amber-400" />
        ) : (
          <Sun className="w-5 h-5 text-amber-600" />
        )}
      </motion.div>
    </motion.button>
  );
}

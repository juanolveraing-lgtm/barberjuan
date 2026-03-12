"use client";

import { motion } from "framer-motion";
import { Barber } from "@/lib/barbers";
import { cn } from "@/lib/utils";

interface BarberCardProps {
  barber: Barber;
  selected?: boolean;
  onSelect?: () => void;
}

export default function BarberCard({
  barber,
  selected = false,
  onSelect,
}: BarberCardProps) {
  return (
    <motion.button
      onClick={onSelect}
      className={cn(
        "relative p-4 rounded-2xl border-2 transition-all duration-300 text-center w-full",
        selected
          ? "border-amber-500 bg-amber-500/10 dark:bg-amber-500/20"
          : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-amber-500/50"
      )}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {selected && (
        <motion.div
          layoutId="barber-selected"
          className="absolute top-3 right-3 w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center"
        >
          <svg
            className="w-4 h-4 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </motion.div>
      )}

      <div className="relative w-20 h-20 mx-auto mb-3 rounded-full overflow-hidden ring-2 ring-amber-500/30">
        <img
          src={barber.image}
          alt={barber.name}
          className="w-full h-full object-cover"
        />
      </div>

      <h3 className="font-semibold text-slate-800 dark:text-white">
        {barber.name}
      </h3>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        {barber.specialty}
      </p>
    </motion.button>
  );
}

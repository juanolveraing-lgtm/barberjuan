"use client";

import { motion } from "framer-motion";
import { Clock, DollarSign } from "lucide-react";
import { Service } from "@/lib/services";
import { formatPrice, formatDuration, cn } from "@/lib/utils";

interface ServiceCardProps {
  service: Service;
  selected?: boolean;
  onSelect?: () => void;
  selectable?: boolean;
}

export default function ServiceCard({
  service,
  selected = false,
  onSelect,
  selectable = false,
}: ServiceCardProps) {
  const Component = selectable ? motion.button : motion.div;
  const motionProps = selectable
    ? {
        whileHover: { scale: 1.02 },
        whileTap: { scale: 0.98 },
      }
    : {
        whileHover: { y: -5 },
      };

  return (
    <Component
      onClick={onSelect}
      className={cn(
        "relative p-6 rounded-2xl border-2 transition-all duration-300 text-left w-full",
        selected
          ? "border-amber-500 bg-amber-500/10 dark:bg-amber-500/20"
          : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-amber-500/50",
        selectable && "cursor-pointer"
      )}
      {...motionProps}
    >
      {selected && (
        <motion.div
          layoutId="selected-indicator"
          className="absolute top-4 right-4 w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center"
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

      <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-2">
        {service.name}
      </h3>
      <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
        {service.description}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
            <Clock className="w-4 h-4" />
            <span className="text-sm">{formatDuration(service.duration)}</span>
          </div>
          <div className="flex items-center gap-1 text-amber-600 font-semibold">
            <DollarSign className="w-4 h-4" />
            <span>{formatPrice(service.price)}</span>
          </div>
        </div>
      </div>
    </Component>
  );
}

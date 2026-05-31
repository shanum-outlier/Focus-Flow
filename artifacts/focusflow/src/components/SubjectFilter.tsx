import React from "react";
import { motion } from "framer-motion";

interface SubjectFilterProps {
  subjects: string[];
  active: string | null;
  counts: Record<string, number>;
  onChange: (subject: string | null) => void;
}

const PRESET_COLORS: Record<string, string> = {
  Math: "bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800",
  Science: "bg-green-100 text-green-800 border-green-200 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800",
  History: "bg-amber-100 text-amber-800 border-amber-200 hover:bg-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800",
  Language: "bg-purple-100 text-purple-800 border-purple-200 hover:bg-purple-200 dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-800",
  General: "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
};

const CUSTOM_COLOR_POOL = [
  "bg-rose-100 text-rose-800 border-rose-200 hover:bg-rose-200 dark:bg-rose-900/30 dark:text-rose-300 dark:border-rose-800",
  "bg-orange-100 text-orange-800 border-orange-200 hover:bg-orange-200 dark:bg-orange-900/30 dark:text-orange-300 dark:border-orange-800",
  "bg-teal-100 text-teal-800 border-teal-200 hover:bg-teal-200 dark:bg-teal-900/30 dark:text-teal-300 dark:border-teal-800",
  "bg-cyan-100 text-cyan-800 border-cyan-200 hover:bg-cyan-200 dark:bg-cyan-900/30 dark:text-cyan-300 dark:border-cyan-800",
  "bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200 hover:bg-fuchsia-200 dark:bg-fuchsia-900/30 dark:text-fuchsia-300 dark:border-fuchsia-800",
  "bg-lime-100 text-lime-800 border-lime-200 hover:bg-lime-200 dark:bg-lime-900/30 dark:text-lime-300 dark:border-lime-800",
  "bg-indigo-100 text-indigo-800 border-indigo-200 hover:bg-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-300 dark:border-indigo-800",
  "bg-pink-100 text-pink-800 border-pink-200 hover:bg-pink-200 dark:bg-pink-900/30 dark:text-pink-300 dark:border-pink-800",
];

const PRESET_ACTIVE: Record<string, string> = {
  Math: "bg-blue-600 text-white border-blue-600",
  Science: "bg-green-600 text-white border-green-600",
  History: "bg-amber-500 text-white border-amber-500",
  Language: "bg-purple-600 text-white border-purple-600",
  General: "bg-slate-600 text-white border-slate-600",
};

const CUSTOM_ACTIVE_POOL = [
  "bg-rose-600 text-white border-rose-600",
  "bg-orange-600 text-white border-orange-600",
  "bg-teal-600 text-white border-teal-600",
  "bg-cyan-600 text-white border-cyan-600",
  "bg-fuchsia-600 text-white border-fuchsia-600",
  "bg-lime-600 text-white border-lime-600",
  "bg-indigo-600 text-white border-indigo-600",
  "bg-pink-600 text-white border-pink-600",
];

function getColors(subject: string, isActive: boolean) {
  if (isActive) {
    return PRESET_ACTIVE[subject] ?? CUSTOM_ACTIVE_POOL[
      Array.from(subject).reduce((a, c) => a + c.charCodeAt(0), 0) % CUSTOM_ACTIVE_POOL.length
    ];
  }
  return PRESET_COLORS[subject] ?? CUSTOM_COLOR_POOL[
    Array.from(subject).reduce((a, c) => a + c.charCodeAt(0), 0) % CUSTOM_COLOR_POOL.length
  ];
}

export function SubjectFilter({ subjects, active, counts, onChange }: SubjectFilterProps) {
  if (subjects.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2" data-testid="subject-filter-bar">
      <button
        onClick={() => onChange(null)}
        data-testid="filter-all"
        className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-150 ${
          active === null
            ? "bg-primary text-primary-foreground border-primary shadow-sm"
            : "bg-muted text-muted-foreground border-border hover:bg-muted/80"
        }`}
      >
        All
        <span className={`text-[10px] font-bold px-1 rounded-full ${active === null ? "bg-white/20" : "bg-background"}`}>
          {Object.values(counts).reduce((a, b) => a + b, 0)}
        </span>
      </button>

      {subjects.map((subject) => {
        const isActive = active === subject;
        return (
          <motion.button
            key={subject}
            layout
            onClick={() => onChange(isActive ? null : subject)}
            data-testid={`filter-subject-${subject}`}
            className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-150 ${getColors(subject, isActive)} ${isActive ? "shadow-sm" : ""}`}
          >
            {subject}
            <span className={`text-[10px] font-bold px-1 rounded-full ${isActive ? "bg-white/20" : "bg-white/60 dark:bg-black/20"}`}>
              {counts[subject] ?? 0}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}

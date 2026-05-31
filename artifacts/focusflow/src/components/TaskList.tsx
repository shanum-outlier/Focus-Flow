import React from "react";
import { Task } from "../lib/types";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Trash2, Clock, CalendarDays, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const PRESET_COLORS: Record<string, string> = {
  Math: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  Science: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  History: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
  Language: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
  General: "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300",
};

const CUSTOM_COLOR_POOL = [
  "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300",
  "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
  "bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-300",
  "bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-300",
  "bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-900/30 dark:text-fuchsia-300",
  "bg-lime-100 text-lime-800 dark:bg-lime-900/30 dark:text-lime-300",
  "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300",
  "bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300",
];

const customColorCache = new Map<string, string>();

function getCategoryColor(category: string): string {
  if (PRESET_COLORS[category]) return PRESET_COLORS[category];
  if (customColorCache.has(category)) return customColorCache.get(category)!;
  const hash = Array.from(category).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const color = CUSTOM_COLOR_POOL[hash % CUSTOM_COLOR_POOL.length];
  customColorCache.set(category, color);
  return color;
}

function formatDueDate(dateStr: string): { label: string; isOverdue: boolean; isToday: boolean } {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dateStr + "T00:00:00");
  const diff = Math.round((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  if (diff < 0) return { label: `${Math.abs(diff)}d overdue`, isOverdue: true, isToday: false };
  if (diff === 0) return { label: "Due today", isOverdue: false, isToday: true };
  if (diff === 1) return { label: "Due tomorrow", isOverdue: false, isToday: false };
  return {
    label: `Due ${due.toLocaleDateString(undefined, { month: "short", day: "numeric" })}`,
    isOverdue: false,
    isToday: false,
  };
}

export function TaskList({ tasks, onToggle, onDelete }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center border border-dashed border-border/60 rounded-xl bg-muted/20">
        <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mb-4">
          <Clock className="w-8 h-8 text-muted-foreground/50" />
        </div>
        <p className="text-lg font-medium text-foreground">No tasks yet</p>
        <p className="text-sm text-muted-foreground mt-1">Add one above to get started.</p>
      </div>
    );
  }

  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    if (a.dueDate && b.dueDate) return a.dueDate.localeCompare(b.dueDate);
    if (a.dueDate) return -1;
    if (b.dueDate) return 1;
    return b.createdAt - a.createdAt;
  });

  return (
    <div className="space-y-3">
      <AnimatePresence mode="popLayout">
        {sortedTasks.map((task) => {
          const due = task.dueDate && !task.completed ? formatDueDate(task.dueDate) : null;
          return (
            <motion.div
              key={task.id}
              layout
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
              className={`flex items-center gap-4 p-4 rounded-xl border bg-card transition-colors ${
                task.completed
                  ? "opacity-60 bg-muted/30 border-transparent"
                  : due?.isOverdue
                  ? "border-rose-300 bg-rose-50/50 dark:border-rose-800 dark:bg-rose-950/20"
                  : due?.isToday
                  ? "border-amber-300 bg-amber-50/50 dark:border-amber-800 dark:bg-amber-950/20"
                  : "border-border/60 shadow-sm"
              }`}
              data-testid={`card-task-${task.id}`}
            >
              <Checkbox
                checked={task.completed}
                onCheckedChange={() => onToggle(task.id)}
                className="w-5 h-5 rounded-full"
                data-testid={`checkbox-task-${task.id}`}
              />
              <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                <span
                  className={`text-base font-medium truncate transition-all ${
                    task.completed ? "line-through text-muted-foreground" : "text-foreground"
                  }`}
                >
                  {task.text}
                </span>
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="secondary" className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0 h-5 ${getCategoryColor(task.category)}`}>
                    {task.category}
                  </Badge>
                  {due && (
                    <Badge
                      variant="outline"
                      className={`text-[10px] font-semibold px-2 py-0 h-5 gap-1 border ${
                        due.isOverdue
                          ? "border-rose-300 text-rose-700 bg-rose-50 dark:border-rose-700 dark:text-rose-400 dark:bg-rose-950/30"
                          : due.isToday
                          ? "border-amber-300 text-amber-700 bg-amber-50 dark:border-amber-700 dark:text-amber-400 dark:bg-amber-950/30"
                          : "border-border/50 text-muted-foreground"
                      }`}
                      data-testid={`badge-due-${task.id}`}
                    >
                      {due.isOverdue ? (
                        <AlertCircle className="w-3 h-3" />
                      ) : (
                        <CalendarDays className="w-3 h-3" />
                      )}
                      {due.label}
                    </Badge>
                  )}
                  {task.reminder && (
                    <Badge variant="outline" className="text-[10px] font-medium text-muted-foreground px-2 py-0 h-5 border-border/50 gap-1">
                      <Clock className="w-3 h-3" />
                      {task.reminder}
                    </Badge>
                  )}
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 -mr-2 shrink-0"
                onClick={() => onDelete(task.id)}
                data-testid={`button-delete-task-${task.id}`}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

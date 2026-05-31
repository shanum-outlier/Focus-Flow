import React, { useState, useMemo } from "react";
import { useTasks } from "../hooks/use-tasks";
import { useCategories } from "../hooks/use-categories";
import { useDailyGoal } from "../hooks/use-daily-goal";
import { useReminders } from "../hooks/use-reminders";
import { useTheme } from "../hooks/use-theme";
import { PomodoroTimer } from "../components/PomodoroTimer";
import { TaskForm } from "../components/TaskForm";
import { TaskList } from "../components/TaskList";
import { ProgressBar } from "../components/ProgressBar";
import { SubjectFilter } from "../components/SubjectFilter";
import { Button } from "@/components/ui/button";
import { BookOpen, Sun, Moon } from "lucide-react";

export default function Dashboard() {
  const { tasks, addTask, toggleTask, deleteTask, isLoaded } = useTasks();
  const { categories, addCategory } = useCategories();
  const { goal, setGoal } = useDailyGoal();
  const { requestPermission } = useReminders(tasks);
  const { theme, toggle } = useTheme();
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const subjectsWithTasks = useMemo(() => {
    const seen = new Set<string>();
    tasks.forEach(t => seen.add(t.category));
    return Array.from(seen).sort((a, b) => a.localeCompare(b));
  }, [tasks]);

  const subjectCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    tasks.forEach(t => { counts[t.category] = (counts[t.category] ?? 0) + 1; });
    return counts;
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    if (activeFilter === null) return tasks;
    return tasks.filter(t => t.category === activeFilter);
  }, [tasks, activeFilter]);

  const bgGradient = theme === "dark"
    ? "linear-gradient(135deg, #0f1629 0%, #141020 30%, #0d1a2e 60%, #130f25 100%)"
    : "linear-gradient(135deg, #c7d4f0 0%, #d8d0f0 30%, #c9dcf0 60%, #d4cef2 100%)";

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen pb-20 transition-colors duration-300" style={{ background: bgGradient }}>
      <div className="max-w-4xl mx-auto px-4 pt-12 sm:px-6 lg:px-8">
        <header className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary text-primary-foreground rounded-xl flex items-center justify-center shadow-sm">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground leading-none">FocusFlow</h1>
              <p className="text-sm text-muted-foreground mt-1 font-medium">Your personal study space.</p>
            </div>
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={toggle}
            className="h-10 w-10 rounded-xl border-border/60 bg-card/70 backdrop-blur-sm hover:bg-card shadow-sm"
            data-testid="button-toggle-theme"
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-primary" />
            )}
          </Button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-8">
            <PomodoroTimer />

            <div className="p-6 rounded-xl bg-card/80 backdrop-blur-sm border border-border/50 shadow-sm">
              <ProgressBar tasks={tasks} goal={goal} onSetGoal={setGoal} />
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="p-1 rounded-xl bg-card/80 backdrop-blur-sm border border-border/50 shadow-sm">
              <div className="p-5">
                <h2 className="text-lg font-semibold mb-4 text-foreground">Add New Task</h2>
                <TaskForm
                  categories={categories}
                  onAdd={addTask}
                  onAddCategory={addCategory}
                  requestPermission={requestPermission}
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                  Your Tasks
                  {tasks.length > 0 && (
                    <span className="bg-muted text-muted-foreground text-xs py-0.5 px-2 rounded-full font-bold">
                      {activeFilter === null ? tasks.length : filteredTasks.length}
                    </span>
                  )}
                </h2>
              </div>

              {tasks.length > 0 && (
                <SubjectFilter
                  subjects={subjectsWithTasks}
                  active={activeFilter}
                  counts={subjectCounts}
                  onChange={setActiveFilter}
                />
              )}

              <TaskList tasks={filteredTasks} onToggle={toggleTask} onDelete={deleteTask} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

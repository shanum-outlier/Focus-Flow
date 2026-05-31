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
import { Input } from "@/components/ui/input";
import { BookOpen, Sun, Moon, Search, X } from "lucide-react";

export default function Dashboard() {
  const { tasks, addTask, toggleTask, deleteTask, isLoaded } = useTasks();
  const { categories, addCategory } = useCategories();
  const { goal, setGoal } = useDailyGoal();
  const { requestPermission } = useReminders(tasks);
  const { theme, toggle } = useTheme();
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [query, setQuery] = useState("");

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
    let result = tasks;
    if (activeFilter !== null) result = result.filter(t => t.category === activeFilter);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      result = result.filter(t => t.text.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));
    }
    return result;
  }, [tasks, activeFilter, query]);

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
              <div className="flex items-center gap-3 flex-wrap">
                <h2 className="text-lg font-semibold text-foreground flex items-center gap-2 mr-auto">
                  Your Tasks
                  {tasks.length > 0 && (
                    <span className="bg-muted text-muted-foreground text-xs py-0.5 px-2 rounded-full font-bold">
                      {filteredTasks.length}
                    </span>
                  )}
                </h2>

                {tasks.length > 0 && (
                  <div className="relative w-full sm:w-52">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
                    <Input
                      value={query}
                      onChange={e => setQuery(e.target.value)}
                      placeholder="Search tasks…"
                      className="h-9 pl-8 pr-8 bg-card/80 backdrop-blur-sm text-sm"
                      data-testid="input-search"
                    />
                    {query && (
                      <button
                        onClick={() => setQuery("")}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        data-testid="button-clear-search"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}
              </div>

              {tasks.length > 0 && (
                <SubjectFilter
                  subjects={subjectsWithTasks}
                  active={activeFilter}
                  counts={subjectCounts}
                  onChange={setActiveFilter}
                />
              )}

              {query && filteredTasks.length === 0 && tasks.length > 0 ? (
                <div className="flex flex-col items-center justify-center py-12 px-4 text-center border border-dashed border-border/60 rounded-xl bg-muted/20">
                  <Search className="w-8 h-8 text-muted-foreground/40 mb-3" />
                  <p className="text-base font-medium text-foreground">No tasks match "{query}"</p>
                  <p className="text-sm text-muted-foreground mt-1">Try a different search term.</p>
                </div>
              ) : (
                <TaskList tasks={filteredTasks} onToggle={toggleTask} onDelete={deleteTask} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

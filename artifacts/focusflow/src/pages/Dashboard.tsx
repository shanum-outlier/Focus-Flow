import React from "react";
import { useTasks } from "../hooks/use-tasks";
import { useCategories } from "../hooks/use-categories";
import { useReminders } from "../hooks/use-reminders";
import { PomodoroTimer } from "../components/PomodoroTimer";
import { TaskForm } from "../components/TaskForm";
import { TaskList } from "../components/TaskList";
import { ProgressBar } from "../components/ProgressBar";
import { BookOpen } from "lucide-react";

export default function Dashboard() {
  const { tasks, addTask, toggleTask, deleteTask, isLoaded } = useTasks();
  const { categories, addCategory } = useCategories();
  const { requestPermission } = useReminders(tasks);

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-background pb-20">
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
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-8">
            <PomodoroTimer />
            
            <div className="p-6 rounded-xl bg-card border border-border/50 shadow-sm">
              <ProgressBar tasks={tasks} />
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="p-1 rounded-xl bg-card border border-border/50 shadow-sm">
              <div className="p-5">
                <h2 className="text-lg font-semibold mb-4 text-foreground">Add New Task</h2>
                <TaskForm categories={categories} onAdd={addTask} onAddCategory={addCategory} requestPermission={requestPermission} />
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                Your Tasks
                {tasks.length > 0 && (
                  <span className="bg-muted text-muted-foreground text-xs py-0.5 px-2 rounded-full font-bold">
                    {tasks.length}
                  </span>
                )}
              </h2>
              <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

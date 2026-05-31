import React, { useState } from "react";
import { Progress } from "@/components/ui/progress";
import { Task } from "../lib/types";
import { CheckSquare, Target, Pencil, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ProgressBarProps {
  tasks: Task[];
  goal: number;
  onSetGoal: (n: number) => void;
}

const MESSAGES = [
  { threshold: 100, text: "Goal reached! Outstanding work.", color: "text-emerald-600 dark:text-emerald-400" },
  { threshold: 75,  text: "Almost there — keep going!", color: "text-primary" },
  { threshold: 50,  text: "Halfway there, great momentum.", color: "text-primary" },
  { threshold: 25,  text: "Good start — stay focused.", color: "text-muted-foreground" },
  { threshold: 0,   text: "Set your goal and get started.", color: "text-muted-foreground" },
];

export function ProgressBar({ tasks, goal, onSetGoal }: ProgressBarProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");

  const completed = tasks.filter(t => t.completed).length;
  const goalProgress = Math.min(100, Math.round((completed / goal) * 100));
  const totalProgress = tasks.length === 0 ? 0 : Math.round((completed / tasks.length) * 100);

  const message = MESSAGES.find(m => goalProgress >= m.threshold)!;

  const commitEdit = () => {
    const n = parseInt(draft, 10);
    if (!isNaN(n) && n > 0) onSetGoal(n);
    setEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") commitEdit();
    if (e.key === "Escape") setEditing(false);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm font-medium">
          <div className="flex items-center gap-2 text-foreground/80">
            <CheckSquare className="w-4 h-4 text-primary" />
            <span>Overall Progress</span>
          </div>
          <span className="text-muted-foreground">{completed} / {tasks.length} tasks</span>
        </div>
        <Progress value={totalProgress} className="h-2 bg-muted" />
      </div>

      <div className="border-t border-border/40 pt-4 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-foreground/80">
            <Target className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Daily Goal</span>
          </div>
          {editing ? (
            <div className="flex items-center gap-1">
              <Input
                autoFocus
                type="number"
                min={1}
                max={50}
                value={draft}
                onChange={e => setDraft(e.target.value)}
                onKeyDown={handleKeyDown}
                className="h-7 w-16 text-center text-sm px-1"
                data-testid="input-goal"
              />
              <Button size="icon" variant="ghost" className="h-7 w-7 text-primary" onClick={commitEdit} data-testid="button-goal-confirm">
                <Check className="w-3.5 h-3.5" />
              </Button>
              <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => setEditing(false)} data-testid="button-goal-cancel">
                <X className="w-3.5 h-3.5" />
              </Button>
            </div>
          ) : (
            <button
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors group"
              onClick={() => { setDraft(String(goal)); setEditing(true); }}
              data-testid="button-edit-goal"
            >
              <span className="font-semibold text-foreground">{completed}/{goal}</span>
              <Pencil className="w-3 h-3 opacity-0 group-hover:opacity-60 transition-opacity" />
            </button>
          )}
        </div>
        <Progress
          value={goalProgress}
          className={`h-2.5 bg-muted transition-all ${goalProgress >= 100 ? "[&>div]:bg-emerald-500" : "[&>div]:bg-primary"}`}
        />
        <p className={`text-xs font-medium ${message.color}`}>{message.text}</p>
      </div>
    </div>
  );
}

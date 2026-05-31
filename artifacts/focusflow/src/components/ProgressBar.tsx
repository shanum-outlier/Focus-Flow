import React from "react";
import { Progress } from "@/components/ui/progress";
import { Task } from "../lib/types";
import { CheckSquare } from "lucide-react";

interface ProgressBarProps {
  tasks: Task[];
}

export function ProgressBar({ tasks }: ProgressBarProps) {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm font-medium">
        <div className="flex items-center gap-2 text-foreground/80">
          <CheckSquare className="w-4 h-4 text-primary" />
          <span>Today's Progress</span>
        </div>
        <span className="text-muted-foreground">{completed} of {total} completed ({percentage}%)</span>
      </div>
      <Progress value={percentage} className="h-2.5 bg-muted" />
    </div>
  );
}

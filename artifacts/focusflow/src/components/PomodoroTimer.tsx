import React from "react";
import { usePomodoro } from "../hooks/use-pomodoro";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Timer, Play, Pause, RotateCcw } from "lucide-react";

export function PomodoroTimer() {
  const { timeLeft, isRunning, toggleTimer, resetTimer, formatTime } = usePomodoro();

  return (
    <Card className="shadow-sm border border-border/50 bg-card overflow-hidden transition-all duration-300 relative group">
      {isRunning && (
        <div className="absolute inset-0 bg-primary/5 animate-pulse pointer-events-none" />
      )}
      <CardContent className="p-6 flex flex-col items-center relative z-10">
        <div className="flex items-center gap-2 mb-4 text-muted-foreground">
          <Timer className="w-5 h-5" />
          <h3 className="font-semibold uppercase tracking-wider text-xs">Pomodoro Timer</h3>
        </div>
        <div className="text-5xl md:text-6xl font-bold tracking-tight font-mono text-primary mb-6 tabular-nums">
          {formatTime(timeLeft)}
        </div>
        <div className="flex items-center gap-3">
          <Button
            size="lg"
            className="w-32 font-semibold tracking-wide"
            onClick={toggleTimer}
            data-testid="button-timer-toggle"
            variant={isRunning ? "secondary" : "default"}
          >
            {isRunning ? <><Pause className="w-4 h-4 mr-2" /> Pause</> : <><Play className="w-4 h-4 mr-2" /> Start</>}
          </Button>
          <Button
            size="icon"
            variant="outline"
            onClick={resetTimer}
            data-testid="button-timer-reset"
            title="Reset Timer"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

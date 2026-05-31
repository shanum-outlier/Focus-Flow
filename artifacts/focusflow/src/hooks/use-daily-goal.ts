import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "focusflow_daily_goal";
const DEFAULT_GOAL = 5;

export function useDailyGoal() {
  const [goal, setGoalState] = useState<number>(DEFAULT_GOAL);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = parseInt(stored, 10);
        if (!isNaN(parsed) && parsed > 0) setGoalState(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  const setGoal = useCallback((n: number) => {
    const value = Math.max(1, Math.min(50, n));
    setGoalState(value);
    try {
      localStorage.setItem(STORAGE_KEY, String(value));
    } catch {
      // ignore
    }
  }, []);

  return { goal, setGoal };
}

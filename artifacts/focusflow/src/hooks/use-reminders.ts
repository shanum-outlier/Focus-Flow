import { useEffect, useRef } from "react";
import { Task } from "../lib/types";
import { toast } from "sonner";

export function useReminders(tasks: Task[]) {
  const notifiedReminders = useRef<Set<string>>(new Set());

  useEffect(() => {
    const checkReminders = () => {
      const now = new Date();
      const currentHHMM = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;

      tasks.forEach(task => {
        if (!task.completed && task.reminder === currentHHMM) {
          const key = `${task.id}-${currentHHMM}`;
          if (!notifiedReminders.current.has(key)) {
            notifiedReminders.current.add(key);
            
            if ("Notification" in window && Notification.permission === "granted") {
              new Notification("FocusFlow Reminder", {
                body: task.text,
              });
            } else {
              toast.info(`Reminder: ${task.text}`, {
                icon: "🔔"
              });
            }
          }
        }
      });
    };

    const interval = setInterval(checkReminders, 30000); // Check every 30s
    return () => clearInterval(interval);
  }, [tasks]);

  const requestPermission = () => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  };

  return { requestPermission };
}

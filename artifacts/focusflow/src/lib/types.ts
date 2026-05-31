export type TaskCategory = "Math" | "Science" | "History" | "Language" | "General";

export interface Task {
  id: string;
  text: string;
  category: TaskCategory;
  reminder: string | null;
  completed: boolean;
  createdAt: number;
}

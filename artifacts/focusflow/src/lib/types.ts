export type TaskCategory = string;

export interface Task {
  id: string;
  text: string;
  category: TaskCategory;
  reminder: string | null;
  dueDate: string | null;
  completed: boolean;
  createdAt: number;
}

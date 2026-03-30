export interface Task {
  id: number;
  title: string;
  description?: string;
  status: number; // 0 = Pending, 1 = Completed
  dueDate?: string | null;
  createdAt: string;
  updatedAt?: string | null;
}

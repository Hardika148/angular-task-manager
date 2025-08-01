export interface Task {
  id?: number;
  title?: string;
  description?: string | null;
  dueDate?: string;
  priority?: 'Low' | 'Medium' | 'High';
  status?: 'Pending' | 'In Progress' | 'Completed';
}
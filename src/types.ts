export type Status = 'todo' | 'doing' | 'done';
export type Priority = 1 | 2 | 3;
export type Filter = 'all' | Status;

export interface Task {
  id: string;
  projectId: string;
  title: string;
  status: Status;
  priority: Priority;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  tasks?: Task[];
}

export const STATUS_LABELS: Record<Status, string> = {
  todo: 'À faire',
  doing: 'En cours',
  done: 'Terminé',
};

export function nextStatus(status: Status): Status {
  if (status === 'todo') return 'doing';
  if (status === 'doing') return 'done';
  return 'todo';
}
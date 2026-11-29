// Types de base d'une tâche et des filtres
export type Status = 'todo' | 'doing' | 'done';
export type Priority = 1 | 2 | 3;
export type Filter = 'all' | Status;

export interface Task {
  id: string;
  title: string;
  status: Status;
  priority: Priority;
}

// Libellés affichés pour chaque statut
export const STATUS_LABELS: Record<Status, string> = {
  todo: 'À faire',
  doing: 'En cours',
  done: 'Terminé',
};

// Passe au statut suivant dans le cycle
export function nextStatus(status: Status): Status {
  if (status === 'todo') return 'doing';
  if (status === 'doing') return 'done';
  return 'todo';
}
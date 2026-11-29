import { STATUS_LABELS, type Task } from '../types';

interface TaskItemProps {
  task: Task;
  onCycle: (id: string) => void;
  onRemove: (id: string) => void;
}

// Ligne représentant une tâche avec statut, titre, priorité et suppression
export function TaskItem({ task, onCycle, onRemove }: TaskItemProps) {
  return (
    <li className="task-item">
      <button
        type="button"
        className={`status-badge status-${task.status}`}
        onClick={() => onCycle(task.id)}
      >
        {STATUS_LABELS[task.status]}
      </button>
      <span className={`task-title ${task.status === 'done' ? 'done' : ''}`}>
        {task.title}
      </span>
      <span className={`priority-badge priority-${task.priority}`}>
        P{task.priority}
      </span>
      <button
        type="button"
        className="remove-btn"
        aria-label="Supprimer"
        onClick={() => onRemove(task.id)}
      >
        ×
      </button>
    </li>
  );
}
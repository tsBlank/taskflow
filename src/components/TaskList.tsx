import type { Task } from '../types';
import { TaskItem } from './TaskItem';

interface TaskListProps {
  tasks: Task[];
  onCycle: (id: string) => void;
  onRemove: (id: string) => void;
}

// Affiche la liste des tâches ou un message si elle est vide
export function TaskList({ tasks, onCycle, onRemove }: TaskListProps) {
  if (tasks.length === 0) {
    return <p className="muted">Aucune tâche à afficher.</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onCycle={onCycle}
          onRemove={onRemove}
        />
      ))}
    </ul>
  );
}
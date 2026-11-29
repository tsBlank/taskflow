'use client';

import { useState } from 'react';
import { STATUS_LABELS, type Filter, type Task } from '@/lib/types';

interface TaskBoardProps {
  tasks: Task[];
}

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Toutes' },
  { value: 'todo', label: 'À faire' },
  { value: 'doing', label: 'En cours' },
  { value: 'done', label: 'Terminées' },
];

// Composant client gérant le filtrage interactif des tâches
export function TaskBoard({ tasks }: TaskBoardProps) {
  const [filter, setFilter] = useState<Filter>('all');

  const visibleTasks =
    filter === 'all' ? tasks : tasks.filter((t) => t.status === filter);

  return (
    <section className="card">
      <div className="card-header">
        <h2>Tâches</h2>
        <div className="filter-bar">
          {FILTERS.map((item) => (
            <button
              key={item.value}
              type="button"
              className="filter-btn"
              aria-pressed={filter === item.value}
              onClick={() => setFilter(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {visibleTasks.length === 0 ? (
        <p className="muted">Aucune tâche à afficher.</p>
      ) : (
        <ul className="task-list">
          {visibleTasks.map((task) => (
            <li key={task.id} className="task-item">
              <span className={`status-badge status-${task.status}`}>
                {STATUS_LABELS[task.status]}
              </span>
              <span
                className={`task-title ${task.status === 'done' ? 'done' : ''}`}
              >
                {task.title}
              </span>
              <span className={`priority-badge priority-${task.priority}`}>
                P{task.priority}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
import { useEffect, useState } from 'react';
import { Card } from './components/Card';
import { FilterBar } from './components/FilterBar';
import { FocusTimer } from './components/FocusTimer';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { ThemeToggle } from './components/ThemeToggle';
import { useLocalStorage } from './hooks/useLocalStorage';
import { nextStatus, type Filter, type Priority, type Task } from './types';

const INITIAL_TASKS: Task[] = [
  { id: '1', title: 'Installer Node.js 22', status: 'done', priority: 1 },
  { id: '2', title: 'Lire la doc de useEffect', status: 'doing', priority: 2 },
  { id: '3', title: 'Terminer le TP2', status: 'todo', priority: 1 },
];

// Application avec persistance, minuteur, thème et titre dynamique
export default function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>(
    'taskflow-tasks',
    INITIAL_TASKS
  );
  const [filter, setFilter] = useState<Filter>('all');

  const visibleTasks =
    filter === 'all' ? tasks : tasks.filter((t) => t.status === filter);

  const remaining = tasks.filter((t) => t.status !== 'done').length;

  useEffect(() => {
    document.title = `(${remaining}) TaskFlow`;
  }, [remaining]);

  function addTask(title: string, priority: Priority) {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      status: 'todo',
      priority,
    };
    setTasks((prev) => [...prev, newTask]);
  }

  function cycleTask(id: string) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: nextStatus(t.status) } : t
      )
    );
  }

  function removeTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <main className="container">
      <header className="app-header">
        <div className="app-title">
          <h1>TaskFlow</h1>
          <span className="muted">{remaining} restante(s)</span>
        </div>
        <ThemeToggle />
      </header>

      <FocusTimer />

      <Card
        title="Mes tâches"
        actions={<FilterBar value={filter} onChange={setFilter} />}
      >
        <TaskForm onAdd={addTask} />
        <TaskList
          tasks={visibleTasks}
          onCycle={cycleTask}
          onRemove={removeTask}
        />
      </Card>
    </main>
  );
}
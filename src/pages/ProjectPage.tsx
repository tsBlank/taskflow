import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { api } from '../api';
import { Card } from '../components/Card';
import { FilterBar } from '../components/FilterBar';
import { Status } from '../components/Status';
import { TaskForm } from '../components/TaskForm';
import { TaskList } from '../components/TaskList';
import {
  nextStatus,
  type Filter,
  type Priority,
  type Project,
  type Task,
} from '../types';
import { NotFoundPage } from './NotFoundPage';

// Page de détail d'un projet avec gestion de ses tâches via l'API
export function ProjectPage() {
  const { id } = useParams();
  const [project, setProject] = useState<Project | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<Filter>('all');
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    api
      .getProject(id)
      .then((data) => {
        setProject(data);
        setTasks(data.tasks ?? []);
      })
      .catch((err: Error) => {
        if (err.message.includes('404')) {
          setNotFound(true);
        } else {
          setError('Impossible de charger ce projet.');
        }
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) return <Status loading />;
  if (notFound) return <NotFoundPage />;
  if (error || !project) return <Status error={error} />;

  const visibleTasks =
    filter === 'all' ? tasks : tasks.filter((t) => t.status === filter);

  async function addTask(title: string, priority: Priority) {
    if (!project) return;
    const created = await api.createTask({
      projectId: project.id,
      title,
      status: 'todo',
      priority,
    });
    setTasks((prev) => [...prev, created]);
  }

  async function cycleTask(taskId: string) {
    const current = tasks.find((t) => t.id === taskId);
    if (!current) return;
    const updated = await api.updateTask(taskId, {
      status: nextStatus(current.status),
    });
    setTasks((prev) => prev.map((t) => (t.id === taskId ? updated : t)));
  }

  async function removeTask(taskId: string) {
    await api.deleteTask(taskId);
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  }

  return (
    <>
      <Link to="/" className="back-link">
        ← Tous les projets
      </Link>
      <h1>{project.name}</h1>
      <p className="muted">{project.description}</p>

      <Card
        title="Tâches"
        actions={<FilterBar value={filter} onChange={setFilter} />}
      >
        <TaskForm onAdd={addTask} />
        <TaskList
          tasks={visibleTasks}
          onCycle={cycleTask}
          onRemove={removeTask}
        />
      </Card>
    </>
  );
}
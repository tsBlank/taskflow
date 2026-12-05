import type { Project, Task } from './types';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

// Fonction générique pour les appels HTTP vers json-server
async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Erreur API (${response.status})`);
  }

  return response.json() as Promise<T>;
}

// Opérations CRUD sur les projets et les tâches
export const api = {
  getProjects() {
    return request<Project[]>('/projects?_embed=tasks');
  },
  getProject(id: string) {
    return request<Project>(`/projects/${id}?_embed=tasks`);
  },
  createProject(data: Omit<Project, 'tasks'>) {
    return request<Project>('/projects', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
  createTask(data: Omit<Task, 'id'>) {
    return request<Task>('/tasks', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
  updateTask(id: string, data: Partial<Task>) {
    return request<Task>(`/tasks/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  },
  deleteTask(id: string) {
    return request<void>(`/tasks/${id}`, {
      method: 'DELETE',
    });
  },
};
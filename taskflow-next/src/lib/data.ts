import fs from 'node:fs/promises';
import path from 'node:path';
import type { Project, Task } from './types';

interface DbData {
  projects: Omit<Project, 'tasks'>[];
  tasks: Task[];
}

// Lit le fichier db.json côté serveur
async function readDb(): Promise<DbData> {
  const filePath = path.join(process.cwd(), 'db.json');
  const content = await fs.readFile(filePath, 'utf-8');
  return JSON.parse(content) as DbData;
}

// Retourne tous les projets avec leurs tâches associées
export async function getProjects(): Promise<Project[]> {
  const db = await readDb();
  return db.projects.map((project) => ({
    ...project,
    tasks: db.tasks.filter((task) => task.projectId === project.id),
  }));
}

// Retourne un projet par son identifiant ou null
export async function getProject(id: string): Promise<Project | null> {
  const projects = await getProjects();
  return projects.find((project) => project.id === id) ?? null;
}
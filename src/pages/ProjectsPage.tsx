import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { api } from '../api';
import { Status } from '../components/Status';
import type { Project } from '../types';

// Page d'accueil affichant la liste des projets
export function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .getProjects()
      .then((data) => {
        setProjects(data);
        setError(null);
      })
      .catch(() => {
        setError('Impossible de charger les projets.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <>
      <div className="app-header">
        <h1>Projets</h1>
        <Link to="/projects/new" className="btn btn-primary">
          + Nouveau projet
        </Link>
      </div>

      <Status loading={loading} error={error} />

      {!loading && !error && (
        <div className="projects-grid">
          {projects.map((project) => {
            const tasks = project.tasks ?? [];
            const doneCount = tasks.filter((t) => t.status === 'done').length;

            return (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                className="project-card"
              >
                <h2>{project.name}</h2>
                <p className="muted">{project.description}</p>
                <p>
                  {doneCount} / {tasks.length} tâche(s) terminée(s)
                </p>
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
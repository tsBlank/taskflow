import Link from 'next/link';
import { getProjects } from '@/lib/data';

// Page d'accueil serveur affichant les projets depuis db.json
export default async function HomePage() {
  const projects = await getProjects();

  return (
    <>
      <h1>Projets</h1>
      <div className="projects-grid">
        {projects.map((project) => {
          const doneCount = project.tasks.filter(
            (t) => t.status === 'done'
          ).length;

          return (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="project-card"
            >
              <h2>{project.name}</h2>
              <p className="muted">{project.description}</p>
              <p>
                {doneCount} / {project.tasks.length} tâche(s) terminée(s)
              </p>
            </Link>
          );
        })}
      </div>
    </>
  );
}
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { TaskBoard } from '@/components/TaskBoard';
import { getProject } from '@/lib/data';

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

// Page dynamique d'un projet avec déclenchement 404 si introuvable
export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = await getProject(id);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Link href="/" className="back-link">
        ← Tous les projets
      </Link>
      <h1>{project.name}</h1>
      <p className="muted">{project.description}</p>
      <TaskBoard tasks={project.tasks} />
    </>
  );
}
import { Card } from '../components/Card';

// Page de présentation de l'application
export function AboutPage() {
  return (
    <>
      <h1>À propos</h1>
      <Card title="TaskFlow">
        <p>Application de gestion de projets et de tâches réalisée en React.</p>
      </Card>
    </>
  );
}
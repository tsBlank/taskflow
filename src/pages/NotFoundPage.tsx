import { Link } from 'react-router';
import { Card } from '../components/Card';

// Page affichée lorsqu'une route ou un projet n'existe pas
export function NotFoundPage() {
  return (
    <Card title="Page introuvable">
      <p className="muted">Cette page ou ce projet n'existe pas.</p>
      <br />
      <Link to="/" className="back-link">
        Retour aux projets
      </Link>
    </Card>
  );
}
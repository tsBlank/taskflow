import Link from 'next/link';

// Page 404 affichée pour une URL ou un projet inexistant
export default function NotFound() {
  return (
    <section className="card">
      <h2>Page introuvable</h2>
      <p className="muted">Cette page ou ce projet n&apos;existe pas.</p>
      <br />
      <Link href="/" className="back-link">
        Retour aux projets
      </Link>
    </section>
  );
}
// Écran de chargement affiché automatiquement par Next.js
export default function Loading() {
  return (
    <section className="card">
      <p className="muted">Chargement...</p>
      <div className="skeleton" />
      <div className="skeleton" />
      <div className="skeleton" />
    </section>
  );
}
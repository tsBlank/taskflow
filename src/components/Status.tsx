interface StatusProps {
  loading?: boolean;
  error?: string | null;
}

// Affiche l'état de chargement ou un message d'erreur
export function Status({ loading, error }: StatusProps) {
  if (loading) {
    return <p className="muted">Chargement...</p>;
  }

  if (error) {
    return <div className="alert-error">{error}</div>;
  }

  return null;
}
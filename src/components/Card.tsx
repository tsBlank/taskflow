import type { ReactNode } from 'react';

interface CardProps {
  title: string;
  actions?: ReactNode;
  children: ReactNode;
}

// Conteneur blanc réutilisable avec titre et actions
export function Card({ title, actions, children }: CardProps) {
  return (
    <section className="card">
      <div className="card-header">
        <h2>{title}</h2>
        {actions && <div>{actions}</div>}
      </div>
      {children}
    </section>
  );
}
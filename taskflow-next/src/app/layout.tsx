import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'TaskFlow',
  description: 'Gestion de projets et de tâches avec Next.js',
};

// Layout racine partagé par toutes les pages
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <header className="navbar">
          <div className="navbar-inner">
            <nav className="nav-links">
              <Link href="/" className="brand">
                TaskFlow
              </Link>
              <Link href="/" className="nav-link">
                Projets
              </Link>
              <Link href="/about" className="nav-link">
                À propos
              </Link>
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
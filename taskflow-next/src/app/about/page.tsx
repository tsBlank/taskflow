import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'À propos — TaskFlow',
};

// Page statique À propos
export default function AboutPage() {
  return (
    <>
      <h1>À propos</h1>
      <section className="card">
        <p>
          TaskFlow version Next.js : le même projet que le TP3, sans routeur à
          configurer ni API à démarrer.
        </p>
        <br />
        <p className="muted">Module React + Next.js — M2 ESIEE-IT</p>
      </section>
    </>
  );
}
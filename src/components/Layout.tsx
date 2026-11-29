import { Link, NavLink, Outlet } from 'react-router';
import { ThemeToggle } from './ThemeToggle';

// Gabarit commun avec barre de navigation et zone de contenu
export function Layout() {
  return (
    <>
      <header className="navbar">
        <div className="navbar-inner">
          <nav className="nav-links">
            <Link to="/" className="brand">
              TaskFlow
            </Link>
            <NavLink to="/" end className="nav-link">
              Projets
            </NavLink>
            <NavLink to="/projects/new" className="nav-link">
              Nouveau projet
            </NavLink>
            <NavLink to="/about" className="nav-link">
              À propos
            </NavLink>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main className="container">
        <Outlet />
      </main>
    </>
  );
}
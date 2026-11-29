import { useTheme } from '../context/ThemeContext';

// Bouton permettant de basculer entre le mode clair et sombre
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button type="button" className="btn" onClick={toggleTheme}>
      {theme === 'light' ? 'Mode sombre' : 'Mode clair'}
    </button>
  );
}
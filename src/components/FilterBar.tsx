import type { Filter } from '../types';

interface FilterBarProps {
  value: Filter;
  onChange: (filter: Filter) => void;
}

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Toutes' },
  { value: 'todo', label: 'À faire' },
  { value: 'doing', label: 'En cours' },
  { value: 'done', label: 'Terminées' },
];

// Barre de boutons permettant de filtrer les tâches
export function FilterBar({ value, onChange }: FilterBarProps) {
  return (
    <div className="filter-bar">
      {FILTERS.map((item) => (
        <button
          key={item.value}
          type="button"
          className="filter-btn"
          aria-pressed={value === item.value}
          onClick={() => onChange(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
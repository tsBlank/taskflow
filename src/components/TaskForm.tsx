import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { Priority } from '../types';

interface TaskFormProps {
  onAdd: (title: string, priority: Priority) => void;
}

// Formulaire d'ajout avec focus automatique et choix de priorité
export function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>(2);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const trimmed = title.trim();
  const isTooLong = title.length > 80;
  const isDisabled = trimmed.length === 0 || isTooLong;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (isDisabled) return;
    onAdd(trimmed, priority);
    setTitle('');
    setPriority(2);
    inputRef.current?.focus();
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="task-form-row">
        <input
          ref={inputRef}
          type="text"
          className={`input ${isTooLong ? 'input-error' : ''}`}
          placeholder="Nouvelle tâche"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <select
          className="select"
          value={priority}
          onChange={(e) => setPriority(Number(e.target.value) as Priority)}
        >
          <option value={1}>Haute</option>
          <option value={2}>Moyenne</option>
          <option value={3}>Basse</option>
        </select>
        <button type="submit" className="btn btn-primary" disabled={isDisabled}>
          Ajouter
        </button>
      </div>
      {isTooLong && <p className="error-text">80 caractères maximum</p>}
    </form>
  );
}
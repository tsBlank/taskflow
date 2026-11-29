import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { api } from '../api';
import { Card } from '../components/Card';

// Page de création d'un nouveau projet avec validation
export function NewProjectPage() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  function validate() {
    const errors: { name?: string; description?: string } = {};
    if (name.trim().length < 3) {
      errors.name = 'Le nom doit contenir au moins 3 caractères.';
    }
    if (description.length > 200) {
      errors.description = '200 caractères maximum.';
    }
    return errors;
  }

  const errors = submitted ? validate() : {};

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) return;

    const slug = name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const created = await api.createProject({
      id: `${slug}-${Date.now().toString(36)}`,
      name: name.trim(),
      description: description.trim(),
    });

    navigate(`/projects/${created.id}`);
  }

  return (
    <>
      <h1>Nouveau projet</h1>
      <Card title="Informations du projet">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="project-name">Nom du projet</label>
            <input
              id="project-name"
              type="text"
              className={`input ${errors.name ? 'input-error' : ''}`}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {errors.name && <p className="error-text">{errors.name}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="project-desc">Description</label>
            <textarea
              id="project-desc"
              rows={3}
              className={`textarea ${errors.description ? 'input-error' : ''}`}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <span className="muted">{description.length} / 200</span>
            {errors.description && (
              <p className="error-text">{errors.description}</p>
            )}
          </div>

          <button type="submit" className="btn btn-primary">
            Créer le projet
          </button>
        </form>
      </Card>
    </>
  );
}
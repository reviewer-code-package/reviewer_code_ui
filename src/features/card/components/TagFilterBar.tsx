import { useState, type FormEvent } from 'react';

export interface TagFilterBarProps {
  activeTags: string[];
  suggestions: string[];
  onAdd: (tag: string) => void;
  onRemove: (tag: string) => void;
  onClear: () => void;
}

export function TagFilterBar({ activeTags, suggestions, onAdd, onRemove, onClear }: TagFilterBarProps) {
  const [input, setInput] = useState('');

  const submit = (event: FormEvent) => {
    event.preventDefault();
    onAdd(input);
    setInput('');
  };

  return (
    <div className="tag-filter">
      <form className="tag-filter__form" onSubmit={submit}>
        <input
          list="tag-suggestions"
          placeholder="Filtrer par tag (ex. back)"
          value={input}
          onChange={(event) => setInput(event.target.value)}
        />
        <datalist id="tag-suggestions">
          {suggestions.map((tag) => (
            <option key={tag} value={tag} />
          ))}
        </datalist>
        <button type="submit" className="button button--secondary">
          Ajouter
        </button>
      </form>
      {activeTags.length > 0 && (
        <div className="tag-filter__active">
          {activeTags.map((tag) => (
            <button key={tag} type="button" className="tag tag--active" onClick={() => onRemove(tag)}>
              #{tag} ×
            </button>
          ))}
          <button type="button" className="button button--link" onClick={onClear}>
            Tout effacer
          </button>
        </div>
      )}
    </div>
  );
}

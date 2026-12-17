export interface TagListProps {
  tags: string[];
  onTagClick?: (tag: string) => void;
}

export function TagList({ tags, onTagClick }: TagListProps) {
  if (tags.length === 0) return <span className="muted">Aucun tag</span>;
  return (
    <ul className="tag-list">
      {tags.map((tag) => (
        <li key={tag}>
          {onTagClick ? (
            <button type="button" className="tag tag--clickable" onClick={() => onTagClick(tag)}>
              #{tag}
            </button>
          ) : (
            <span className="tag">#{tag}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

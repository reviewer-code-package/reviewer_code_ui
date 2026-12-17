import { useCallback, useState } from 'react';

/** Filtre par tags : une fiche est affichée si elle possède au moins l'un des tags choisis. */
export function useTagFilter() {
  const [tags, setTags] = useState<string[]>([]);

  const addTag = useCallback((raw: string) => {
    const tag = raw.trim();
    if (!tag) return;
    setTags((current) => (current.includes(tag) ? current : [...current, tag]));
  }, []);

  const removeTag = useCallback((tag: string) => {
    setTags((current) => current.filter((existing) => existing !== tag));
  }, []);

  const toggleTag = useCallback((tag: string) => {
    setTags((current) => (current.includes(tag) ? current.filter((t) => t !== tag) : [...current, tag]));
  }, []);

  const clear = useCallback(() => setTags([]), []);

  return { tags, addTag, removeTag, toggleTag, clear };
}

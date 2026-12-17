import { useMemo } from 'react';
import { ErrorMessage } from '../../shared/components/ErrorMessage';
import { Loader } from '../../shared/components/Loader';
import { useMetrics } from '../metric';
import { CardForm } from './components/CardForm';
import { CardList } from './components/CardList';
import { TagFilterBar } from './components/TagFilterBar';
import { useCards } from './hooks/useCards';
import { useTagFilter } from './hooks/useTagFilter';
import { allTagsOf } from './models/Card';

export function CardsPage() {
  const { metrics, findMetric, error: metricsError } = useMetrics();
  const { tags, addTag, removeTag, toggleTag, clear } = useTagFilter();
  const { cards, loading, error, reload } = useCards(tags);
  const suggestions = useMemo(() => allTagsOf(cards).filter((tag) => !tags.includes(tag)), [cards, tags]);

  return (
    <section className="page page--split">
      <div>
        <h1>Fiches de revue</h1>
        <TagFilterBar activeTags={tags} suggestions={suggestions} onAdd={addTag} onRemove={removeTag} onClear={clear} />
        <ErrorMessage message={error} />
        {loading ? <Loader /> : <CardList cards={cards} findMetric={findMetric} onTagClick={toggleTag} />}
      </div>
      <aside>
        <ErrorMessage message={metricsError} />
        <CardForm metrics={metrics} onCreated={() => reload()} />
      </aside>
    </section>
  );
}

import { useState, type FormEvent } from 'react';
import { todayIso, type IsoDate } from '../../../shared/utils/date';

export interface StartSessionFormProps {
  starting: boolean;
  onStart: (date?: IsoDate) => void;
}

export function StartSessionForm({ starting, onStart }: StartSessionFormProps) {
  const [date, setDate] = useState<IsoDate>(todayIso());

  const submit = (event: FormEvent) => {
    event.preventDefault();
    onStart(date === todayIso() ? undefined : date);
  };

  return (
    <form className="form form--inline" onSubmit={submit}>
      <label htmlFor="session-date">Date de la session</label>
      <input id="session-date" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
      <button type="submit" className="button" disabled={starting}>
        {starting ? 'Démarrage…' : 'Démarrer la session'}
      </button>
      <p className="muted">Une seule session par jour. Changez la date pour simuler un autre jour.</p>
    </form>
  );
}
